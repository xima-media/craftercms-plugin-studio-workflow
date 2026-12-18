import * as React from 'react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useIntl } from 'react-intl';
import { useDispatch } from 'react-redux';
import type { Subscription } from 'rxjs';

import {
  closePublishDialog,
  closeRejectDialog,
  showPublishDialog,
  showRejectDialog
} from '@craftercms/studio-ui/state/actions/dialogs';

import { checkWorkflowBypass, WorkflowBypassStudioAction, WorkflowBypassViolation } from '../../api/bypassApi';
import { isPluginApiError } from '../../api/pluginApi';
import { formatPluginApiError } from '../../api/pluginErrorMessages';
import { filterValidSandboxPaths, isSandboxContentPath } from '../../utils/attachmentUtils';
import { getActiveSiteFromStore, getStudioStore } from '../../utils/studioReduxStore';
import WorkflowBypassDialog from './WorkflowBypassDialog';

type SandboxItem = {
  path?: string;
  id?: string | number;
  localId?: string;
  url?: string;
  availableActionsMap?: { publish?: boolean };
};

type PublishDialogState = {
  open?: boolean;
  items?: SandboxItem[];
  [key: string]: unknown;
};

type StudioRootState = {
  dialogs?: {
    publish?: PublishDialogState;
    reject?: PublishDialogState;
  };
  preview?: {
    guest?: {
      path?: string;
    };
  };
  sites?: {
    active?: string;
  };
};

type PendingStudioDialog = {
  kind: 'publish' | 'reject';
  payload: Record<string, unknown>;
};

function pickSandboxPath(value: unknown): string | null {
  if (typeof value !== 'string' || !isSandboxContentPath(value)) {
    return null;
  }
  return value.trim();
}

function extractContentPaths(payload: Record<string, unknown>, state?: StudioRootState): string[] {
  const items = payload.items as SandboxItem[] | undefined;
  const fromItems = (items ?? [])
    .map((item) => pickSandboxPath(item.path) ?? pickSandboxPath(item.localId))
    .filter((path): path is string => !!path);
  if (fromItems.length) {
    return filterValidSandboxPaths(fromItems);
  }
  const paths = payload.paths;
  if (Array.isArray(paths)) {
    return filterValidSandboxPaths(paths.map((path) => pickSandboxPath(path)).filter((path): path is string => !!path));
  }
  if (typeof paths === 'string') {
    const path = pickSandboxPath(paths);
    return path ? [path] : [];
  }
  const singlePath = pickSandboxPath(payload.path) ?? pickSandboxPath(payload.contentPath);
  if (singlePath) {
    return [singlePath];
  }
  const previewPath = pickSandboxPath(state?.preview?.guest?.path);
  return previewPath ? [previewPath] : [];
}

/**
 * Classifies a Studio publish dialog as publishing or submitting, using the same item permissions Studio decides on.
 *
 * @param payload the publish dialog payload from Studio's Redux store.
 * @returns `request_publish` when the user may not publish at least one item, else `publish`.
 */
function resolvePublishAction(payload: Record<string, unknown>): WorkflowBypassStudioAction {
  const items = payload.items as SandboxItem[] | undefined;
  if (items?.some((item) => !item.availableActionsMap?.publish)) {
    return 'request_publish';
  }
  return 'publish';
}

/**
 * Identifies an open Studio dialog by kind, items and scheduling, so the guard checks each opening only once.
 *
 * @param kind which of Studio's dialogs the payload belongs to.
 * @param payload the dialog payload from Studio's Redux store.
 * @returns a key that changes whenever the dialog is reopened with other items or scheduling.
 */
function dialogFingerprint(kind: 'publish' | 'reject', payload: Record<string, unknown>): string {
  const items = payload.items as SandboxItem[] | undefined;
  const itemPaths = (items ?? []).map((item) => item.path || item.localId || item.id || '').join(',');
  return `${kind}:${itemPaths}:${JSON.stringify(payload.scheduling ?? null)}`;
}

/**
 * Headless guard that intercepts Studio's publish, submit and reject dialogs for content in a workflow package, lets the
 * server decide whether the action bypasses the workflow and blocks it if so, and also while the workflow database is not
 * up to date. Any other failure of the check lets Studio's dialog through.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
const WorkflowBypassGuard = () => {
  const dispatch = useDispatch();
  const { formatMessage } = useIntl();

  const [dialogOpen, setDialogOpen] = useState(false);
  const [checking, setChecking] = useState(false);
  const [violations, setViolations] = useState<WorkflowBypassViolation[]>([]);
  const [notice, setNotice] = useState<string | null>(null);
  const [studioAction, setStudioAction] = useState<WorkflowBypassStudioAction>('publish');

  const pendingStudioDialog = useRef<PendingStudioDialog | null>(null);
  const interceptingRef = useRef(false);
  const clearedWithoutViolationKeys = useRef<Set<string>>(new Set());
  const handledPublishFingerprint = useRef<string | null>(null);
  const handledRejectFingerprint = useRef<string | null>(null);
  const subscriptionsRef = useRef<Subscription[]>([]);

  const trackSubscription = useCallback((subscription: Subscription) => {
    subscriptionsRef.current.push(subscription);
    return subscription;
  }, []);

  useEffect(() => {
    return () => {
      subscriptionsRef.current.forEach((sub) => sub.unsubscribe());
      subscriptionsRef.current = [];
    };
  }, []);

  const restoreStudioDialog = useCallback(
    (pending: PendingStudioDialog) => {
      if (pending.kind === 'publish') {
        dispatch(showPublishDialog(pending.payload));
      } else {
        dispatch(showRejectDialog(pending.payload));
      }
    },
    [dispatch]
  );

  const closeBypassDialog = useCallback(() => {
    setDialogOpen(false);
    setChecking(false);
    setViolations([]);
    setNotice(null);
    pendingStudioDialog.current = null;
    clearedWithoutViolationKeys.current.clear();
  }, []);

  const interceptDialog = useCallback(
    (
      kind: 'publish' | 'reject',
      payload: Record<string, unknown>,
      action: WorkflowBypassStudioAction,
      state: StudioRootState
    ) => {
      const siteId = getActiveSiteFromStore(state.sites?.active);
      if (!siteId || interceptingRef.current) {
        return;
      }
      const paths = extractContentPaths(payload, state);
      if (!paths.length) {
        return;
      }
      const interceptKey = `${kind}:${paths.join('|')}:${action}`;
      if (clearedWithoutViolationKeys.current.has(interceptKey)) {
        return;
      }

      interceptingRef.current = true;
      pendingStudioDialog.current = { kind, payload };
      if (kind === 'publish') {
        dispatch(closePublishDialog());
      } else {
        dispatch(closeRejectDialog());
      }

      setChecking(true);
      setDialogOpen(true);
      setViolations([]);
      setNotice(null);

      trackSubscription(
        checkWorkflowBypass(siteId, paths, action).subscribe({
          next(result) {
            interceptingRef.current = false;
            setChecking(false);
            const pending = pendingStudioDialog.current;
            if (!result.blocked || !result.violations?.length) {
              setDialogOpen(false);
              clearedWithoutViolationKeys.current.add(interceptKey);
              pendingStudioDialog.current = null;
              if (pending) {
                restoreStudioDialog(pending);
              }
              return;
            }
            setStudioAction(action);
            setViolations(result.violations);
          },
          error(e) {
            interceptingRef.current = false;
            setChecking(false);
            // Without an up-to-date schema no package can be checked, so letting Studio's dialog through would bypass it.
            if (isPluginApiError(e) && e.code === 'SCHEMA_NOT_READY') {
              pendingStudioDialog.current = null;
              setStudioAction(action);
              setNotice(formatPluginApiError(e, formatMessage));
              return;
            }
            setDialogOpen(false);
            console.error('[crafterwf] Workflow bypass check failed', e);
            const pending = pendingStudioDialog.current;
            pendingStudioDialog.current = null;
            if (pending) {
              restoreStudioDialog(pending);
            }
          }
        })
      );
    },
    [dispatch, formatMessage, restoreStudioDialog, trackSubscription]
  );

  useEffect(() => {
    const store = getStudioStore();
    if (!store) {
      return undefined;
    }

    const evaluateDialogs = () => {
      const state = store.getState() as StudioRootState;
      const publishDialog = state.dialogs?.publish;
      const rejectDialog = state.dialogs?.reject;

      if (!publishDialog?.open) {
        handledPublishFingerprint.current = null;
        if (!rejectDialog?.open) {
          clearedWithoutViolationKeys.current.clear();
        }
      } else {
        const fingerprint = dialogFingerprint('publish', publishDialog);
        if (handledPublishFingerprint.current !== fingerprint) {
          handledPublishFingerprint.current = fingerprint;
          interceptDialog('publish', publishDialog, resolvePublishAction(publishDialog), state);
        }
      }

      if (!rejectDialog?.open) {
        handledRejectFingerprint.current = null;
        if (!publishDialog?.open) {
          clearedWithoutViolationKeys.current.clear();
        }
      } else {
        const fingerprint = dialogFingerprint('reject', rejectDialog);
        if (handledRejectFingerprint.current !== fingerprint) {
          handledRejectFingerprint.current = fingerprint;
          interceptDialog('reject', rejectDialog, 'reject', state);
        }
      }
    };

    evaluateDialogs();
    return store.subscribe(evaluateDialogs);
  }, [interceptDialog]);

  return (
    <WorkflowBypassDialog
      open={dialogOpen}
      checking={checking}
      action={studioAction}
      violations={violations}
      notice={notice}
      onClose={closeBypassDialog}
    />
  );
};

export default WorkflowBypassGuard;
