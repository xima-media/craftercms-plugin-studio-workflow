import { MutableRefObject, useEffect, useRef, useState } from 'react';
import { useIntl } from 'react-intl';

import { fetchItemsByPath } from '@craftercms/studio-ui/services/content';
import useActiveSiteId from '@craftercms/studio-ui/hooks/useActiveSiteId';

import CardRecord from '../types/CardRecord';
import CardDetailsRecord from '../types/CardDetailsRecord';
import {
  archiveComment,
  createPackageComment,
  listPackageComments,
  loadPackageDetails,
  removeAttachment,
  resolveComment,
  updatePackageDescription,
  updatePackageDueOn,
  updatePackageTitle
} from '../api/workflowApi';
import { PluginApiError } from '../api/pluginApi';
import { formatPluginApiError } from '../api/pluginErrorMessages';
import { notifyWorkflowsUpdated } from '../utils/activeWorkflows';
import { notifyCommentsUpdated } from '../utils/commentBadgeUtils';
import {
  extractContentPathFromAttachmentUrl,
  filterValidSandboxPaths,
  isStaticAssetPath,
  isValidContentPath,
  resolveAttachmentDisplayName,
  resolveAttachmentUrl
} from '../utils/attachmentUtils';
import { showStudioErrorSnack } from '../utils/showStudioErrorSnack';
import { toApiDateTime } from '../utils/dateTimeFormatting';

const emptyDetails: CardDetailsRecord = {
  attachedContentItems: null,
  attachedDocuments: null,
  attachments: null,
  comments: null
};

export interface UsePackageDetailsOptions {
  /** Whether the details dialog of the package is open, the details load each time it opens. */
  open: boolean;
  /** Called after a change that the board has to reload for. */
  onPackageChanged?: () => void;
  /** Closes the details dialog, called when the package menu changed the package as a whole. */
  onClose?: () => void;
}

export interface PackageDetails {
  details: CardDetailsRecord;
  title: string;
  description: string;
  dueOn?: string;
  savingDueOn: boolean;
  showArchivedComments: boolean;
  /** Increases after every change, so an open audit trail reloads. */
  auditRefreshKey: number;
  /** Whether a dialog opened from the package menu is open, the details dialog then ignores backdrop clicks. */
  ignoreBackdropCloseRef: MutableRefObject<boolean>;
  load: () => void;
  /** Drops unsaved values, back to the values of the board card. */
  reset: () => void;
  /** Saves a new title, ignoring an empty or unchanged one, and calls `onComplete` once done or failed. */
  saveTitle: (title: string, onComplete?: () => void) => void;
  /** Saves a new description, an empty one removes it, and calls `onComplete` once done or failed. */
  saveDescription: (description: string, onComplete?: () => void) => void;
  changeDueOn: (dueOn: string | null) => void;
  removeAttachment: (attachmentId: string) => void;
  removeContentItem: (contentPath: string) => void;
  addComment: (body: string, mentionedUserIds?: number[]) => void;
  resolveComment: (commentId: string, resolved: boolean) => void;
  archiveComment: (commentId: string, archived: boolean) => void;
  changeShowArchivedComments: (show: boolean) => void;
  /** Reloads the details and the board after the package menu changed attachments. */
  handleDetailsChanged: () => void;
  /** Reloads the board and closes the dialog after the package menu changed the package as a whole. */
  handlePackageChanged: () => void;
  handleNestedDialogChange: (open: boolean) => void;
}

/**
 * Loads the details of a package and saves its changes, held by the board card so that the package menu on the card and
 * in the details dialog work on the same state. A failed call shows the plugin's error message in Studio's snackbar.
 *
 * @param card the package as the board shows it, its values are the start and reset state.
 * @param options see {@link UsePackageDetailsOptions}.
 * @returns the details, the saved values and the actions, see {@link PackageDetails}.
 *
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
export function usePackageDetails(card: CardRecord, options: UsePackageDetailsOptions): PackageDetails {
  const { open, onPackageChanged, onClose } = options;
  const siteId = useActiveSiteId();
  const { formatMessage } = useIntl();
  const [details, setDetails] = useState<CardDetailsRecord>(emptyDetails);
  const [showArchivedComments, setShowArchivedComments] = useState(false);
  const [title, setTitle] = useState(card.name);
  const [description, setDescription] = useState(card.desc);
  const [dueOn, setDueOn] = useState(card.dueOn);
  const [savingTitle, setSavingTitle] = useState(false);
  const [savingDescription, setSavingDescription] = useState(false);
  const [savingDueOn, setSavingDueOn] = useState(false);
  const [auditRefreshKey, setAuditRefreshKey] = useState(0);
  const ignoreBackdropCloseRef = useRef(false);
  const boardRefreshTimerRef = useRef<number | undefined>(undefined);

  const serverAddress =
    typeof window !== 'undefined'
      ? `${window.location.protocol}//${window.location.hostname}:${window.location.port}`
      : '';

  const showApiError = (error: PluginApiError) => {
    showStudioErrorSnack(formatPluginApiError(error, formatMessage));
  };

  const loadComments = (includeArchived = showArchivedComments) => {
    listPackageComments(siteId, card.id, true, includeArchived).subscribe({
      next: (result) => {
        setDetails((prev) => ({ ...prev, comments: result.comments ?? [] }));
      },
      error: showApiError
    });
  };

  const load = () => {
    loadPackageDetails(siteId, card.id, serverAddress).subscribe({
      next: (loaded) => {
        const contentItemPaths: string[] = [];
        const documentItems: Array<{ id: string; name: string; url: string; path: string }> = [];
        const pathsToFetch = new Set<string>();

        loaded.attachments?.forEach((attachment) => {
          const contentPath =
            extractContentPathFromAttachmentUrl(attachment.url || '') ||
            (isStaticAssetPath(attachment.url) ? attachment.url : null);
          const assetUrl = resolveAttachmentUrl(attachment);

          if (contentPath && isStaticAssetPath(contentPath)) {
            documentItems.push({
              id: attachment.id,
              name: resolveAttachmentDisplayName(attachment, formatMessage),
              url: assetUrl,
              path: contentPath
            });
            pathsToFetch.add(contentPath);
          } else if (contentPath && isValidContentPath(contentPath) && attachment.url?.includes('contentId')) {
            contentItemPaths.push(contentPath);
            pathsToFetch.add(contentPath);
          } else if (contentPath && isValidContentPath(contentPath)) {
            documentItems.push({
              id: attachment.id,
              name: resolveAttachmentDisplayName(attachment, formatMessage),
              url: assetUrl,
              path: contentPath
            });
            pathsToFetch.add(contentPath);
          }
        });

        setDetails((prev) => ({
          ...prev,
          attachments: loaded.attachments,
          attachedDocuments: documentItems,
          attachedContentItems: []
        }));

        const sandboxPaths = filterValidSandboxPaths(Array.from(pathsToFetch));
        if (sandboxPaths.length > 0) {
          fetchItemsByPath(siteId, sandboxPaths, { castAsDetailedItem: true }).subscribe({
            next(sandboxItems) {
              const byPath: Record<string, (typeof sandboxItems)[number]> = {};
              sandboxItems.forEach((item) => {
                if (item?.path) {
                  byPath[item.path] = item;
                }
              });
              const attachedContentItems = contentItemPaths
                .map((path) => byPath[path])
                .filter((item): item is NonNullable<typeof item> => !!item);
              const attachedDocuments = documentItems.map((doc) => ({
                ...doc,
                sandboxItem: doc.path ? byPath[doc.path] : undefined
              }));
              setDetails((prev) => ({
                ...prev,
                attachedContentItems,
                attachedDocuments
              }));
            }
          });
        }
      },
      error: showApiError
    });

    loadComments();
  };

  // Debounced, so several quick edits in the dialog reload the board only once.
  const scheduleBoardRefresh = () => {
    if (boardRefreshTimerRef.current) {
      window.clearTimeout(boardRefreshTimerRef.current);
    }
    boardRefreshTimerRef.current = window.setTimeout(() => {
      onPackageChanged?.();
    }, 400);
  };

  const bumpAuditRefresh = () => {
    setAuditRefreshKey((current) => current + 1);
  };

  const reset = () => {
    setTitle(card.name);
    setDescription(card.desc);
    setDueOn(card.dueOn);
  };

  useEffect(() => {
    if (open) {
      load();
    }
  }, [open, card.id]);

  useEffect(() => {
    reset();
  }, [card.id, card.name, card.desc, card.dueOn]);

  useEffect(() => {
    return () => {
      if (boardRefreshTimerRef.current) {
        window.clearTimeout(boardRefreshTimerRef.current);
      }
    };
  }, []);

  const saveTitle = (nextTitle: string, onComplete?: () => void) => {
    const trimmed = nextTitle.trim();
    if (!trimmed || trimmed === title || savingTitle) {
      onComplete?.();
      return;
    }
    setSavingTitle(true);
    updatePackageTitle(siteId, card.id, trimmed).subscribe({
      next: () => {
        setSavingTitle(false);
        setTitle(trimmed);
        scheduleBoardRefresh();
        notifyWorkflowsUpdated();
        bumpAuditRefresh();
        onComplete?.();
      },
      error(e: PluginApiError) {
        showApiError(e);
        setSavingTitle(false);
        onComplete?.();
      }
    });
  };

  const saveDescription = (nextDescription: string, onComplete?: () => void) => {
    const normalized = nextDescription.trim();
    if (normalized === description.trim() || savingDescription) {
      onComplete?.();
      return;
    }
    setSavingDescription(true);
    updatePackageDescription(siteId, card.id, normalized).subscribe({
      next: () => {
        setSavingDescription(false);
        setDescription(normalized);
        scheduleBoardRefresh();
        notifyWorkflowsUpdated();
        bumpAuditRefresh();
        onComplete?.();
      },
      error(e: PluginApiError) {
        showApiError(e);
        setSavingDescription(false);
        onComplete?.();
      }
    });
  };

  const changeDueOn = (nextDueOn: string | null) => {
    const apiValue = toApiDateTime(nextDueOn);
    if (apiValue === toApiDateTime(dueOn ?? null) || savingDueOn) {
      return;
    }
    setSavingDueOn(true);
    updatePackageDueOn(siteId, card.id, apiValue).subscribe({
      next: () => {
        setSavingDueOn(false);
        setDueOn(apiValue ?? undefined);
        scheduleBoardRefresh();
        bumpAuditRefresh();
      },
      error(e: PluginApiError) {
        showApiError(e);
        setSavingDueOn(false);
        setDueOn(card.dueOn);
      }
    });
  };

  const handleDetailsChanged = () => {
    load();
    scheduleBoardRefresh();
    bumpAuditRefresh();
  };

  const handlePackageChanged = () => {
    load();
    onPackageChanged?.();
    if (open) {
      onClose?.();
    }
  };

  const handleNestedDialogChange = (nestedOpen: boolean) => {
    ignoreBackdropCloseRef.current = nestedOpen;
    if (!nestedOpen) {
      // The backdrop click that closes the nested dialog must not also reach the details dialog.
      window.setTimeout(() => {
        ignoreBackdropCloseRef.current = false;
      }, 300);
    }
  };

  const removeAttachmentById = (attachmentId: string) => {
    const attachment = details.attachments?.find((item) => item.id === attachmentId);
    if (!attachment) {
      return;
    }
    removeAttachment(siteId, card.id, attachment.id).subscribe({
      next: () => handleDetailsChanged(),
      error: showApiError
    });
  };

  const removeContentItem = (contentPath: string) => {
    const attachment = details.attachments?.find(
      (item) => extractContentPathFromAttachmentUrl(item.url || '') === contentPath
    );
    if (attachment) {
      removeAttachmentById(attachment.id);
    }
  };

  const afterCommentChange = () => {
    loadComments();
    scheduleBoardRefresh();
    notifyCommentsUpdated();
  };

  const addComment = (body: string, mentionedUserIds?: number[]) => {
    createPackageComment(siteId, card.id, body, mentionedUserIds).subscribe({
      next: afterCommentChange,
      error: showApiError
    });
  };

  const resolveCommentById = (commentId: string, resolved: boolean) => {
    resolveComment(siteId, commentId, resolved).subscribe({
      next: afterCommentChange,
      error: showApiError
    });
  };

  const archiveCommentById = (commentId: string, archived: boolean) => {
    archiveComment(siteId, commentId, archived).subscribe({
      next: afterCommentChange,
      error: showApiError
    });
  };

  const changeShowArchivedComments = (show: boolean) => {
    setShowArchivedComments(show);
    loadComments(show);
  };

  return {
    details,
    title,
    description,
    dueOn,
    savingDueOn,
    showArchivedComments,
    auditRefreshKey,
    ignoreBackdropCloseRef,
    load,
    reset,
    saveTitle,
    saveDescription,
    changeDueOn,
    removeAttachment: removeAttachmentById,
    removeContentItem,
    addComment,
    resolveComment: resolveCommentById,
    archiveComment: archiveCommentById,
    changeShowArchivedComments,
    handleDetailsChanged,
    handlePackageChanged,
    handleNestedDialogChange
  };
}

export default usePackageDetails;
