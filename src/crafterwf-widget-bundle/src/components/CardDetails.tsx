import * as React from 'react';
import { useEffect, useMemo, useState } from 'react';

import {
  Box,
  Card,
  CardContent,
  CardHeader,
  Divider,
  IconButton,
  Stack,
  Tab,
  Tabs,
  TextField,
  Tooltip,
  Typography
} from '@mui/material';

import ClearRoundedIcon from '@mui/icons-material/ClearRounded';
import { defineMessages, useIntl } from 'react-intl';

import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';

import CardRecord from '../types/CardRecord';
import CardDetailsRecord, { AttachedSandboxItem } from '../types/CardDetailsRecord';
import AttachedSandboxItemDisplay from './AttachedSandboxItemDisplay';
import AttachedContentItemRow from './AttachedContentItemRow';
import CommentsSection from './comments/CommentsSection';
import PackageAuditTrailSection from './PackageAuditTrailSection';
import InlineEditableText from './InlineEditableText';
import { UserAvatarLabel, userDisplayName } from './users/studioUserDisplay';
import { resolveAttachmentDisplayName } from '../utils/attachmentUtils';
import { formatDateTime, toDateTimeInputValue } from '../utils/dateTimeFormatting';
import useStudioItemPreview from '../hooks/useStudioItemPreview';
import { PACKAGE_DESCRIPTION_MAX_LENGTH, PACKAGE_TITLE_MAX_LENGTH } from '../consts';
import { commonMessages } from '../i18n/commonMessages';

export interface CardDetailsProps {
  card: CardRecord;
  cardDetails: CardDetailsRecord;
  onRemoveAttachment: (id: string) => void;
  onRemoveContentItem?: (path: string) => void;
  onAddComment?: (body: string, mentionedUserIds?: number[]) => void;
  onResolveComment?: (commentId: string, resolved: boolean) => void;
  onArchiveComment?: (commentId: string, archived: boolean) => void;
  showArchivedComments?: boolean;
  onShowArchivedCommentsChange?: (show: boolean) => void;
  title: string;
  /** Saves a new title and calls `onComplete` once saved or failed. */
  onSaveTitle: (title: string, onComplete: () => void) => void;
  /** Told whether the title is being edited with a changed value. */
  onTitleDirtyChange?: (dirty: boolean) => void;
  description: string;
  /** Saves a new description, an empty one removes it, and calls `onComplete` once saved or failed. */
  onSaveDescription: (description: string, onComplete: () => void) => void;
  /** Told whether the description is being edited with a changed value. */
  onDescriptionDirtyChange?: (dirty: boolean) => void;
  dueOn?: string;
  onDueOnChange?: (dueOn: string | null) => void;
  savingDueOn?: boolean;
  auditRefreshKey?: number;
}

const dense = true;

/** Long paths/URLs in list rows need this so flex layout does not overflow the dialog. */
const listItemRowSx = { alignItems: 'flex-start' as const, py: 0.5, minWidth: 0 };
const listItemTextSx = { minWidth: 0, pr: 1 };
const longTextSx = { wordBreak: 'break-all' as const, overflowWrap: 'anywhere' as const };
const UNTYPED_CONTENT_GROUP = '';

const messages = defineMessages({
  packageTitle: {
    id: 'de.xima.craftercms.plugin.crafterwf.cardDetails.packageTitle',
    defaultMessage: 'Package title'
  },
  packageDescription: {
    id: 'de.xima.craftercms.plugin.crafterwf.cardDetails.packageDescription',
    defaultMessage: 'Package description'
  },
  addDescription: {
    id: 'de.xima.craftercms.plugin.crafterwf.cardDetails.addDescription',
    defaultMessage: 'Add a description…'
  },
  dueDate: {
    id: 'de.xima.craftercms.plugin.crafterwf.cardDetails.dueDate',
    defaultMessage: 'Due date'
  },
  dueOn: {
    id: 'de.xima.craftercms.plugin.crafterwf.cardDetails.dueOn',
    defaultMessage: 'Due {dueOn}'
  },
  relatedContent: {
    id: 'de.xima.craftercms.plugin.crafterwf.cardDetails.relatedContent',
    defaultMessage: 'Related content'
  },
  noLinkedContentItems: {
    id: 'de.xima.craftercms.plugin.crafterwf.cardDetails.noLinkedContentItems',
    defaultMessage: 'No linked content items.'
  },
  otherContentType: {
    id: 'de.xima.craftercms.plugin.crafterwf.cardDetails.otherContentType',
    defaultMessage: 'Other'
  },
  documentsAndAssets: {
    id: 'de.xima.craftercms.plugin.crafterwf.cardDetails.documentsAndAssets',
    defaultMessage: 'Documents & assets'
  },
  noFileAttachments: {
    id: 'de.xima.craftercms.plugin.crafterwf.cardDetails.noFileAttachments',
    defaultMessage: 'No file attachments.'
  },
  removeAttachment: {
    id: 'de.xima.craftercms.plugin.crafterwf.cardDetails.removeAttachment',
    defaultMessage: 'remove attachment'
  },
  packageMetadata: {
    id: 'de.xima.craftercms.plugin.crafterwf.cardDetails.packageMetadata',
    defaultMessage: 'Details'
  },
  creator: {
    id: 'de.xima.craftercms.plugin.crafterwf.cardDetails.creator',
    defaultMessage: 'Creator'
  },
  commentsTab: {
    id: 'de.xima.craftercms.plugin.crafterwf.cardDetails.commentsTab',
    defaultMessage: 'Comments ({count})'
  },
  historyTab: {
    id: 'de.xima.craftercms.plugin.crafterwf.cardDetails.historyTab',
    defaultMessage: 'History'
  }
});

type DetailsTab = 'comments' | 'history';

const sectionLabelSx = { fontWeight: 600, letterSpacing: 0.06, textTransform: 'uppercase' as const };

/** On wide screens the main column scrolls on its own, so the dialog keeps its height. */
const mainColumnSx = { minWidth: 0, minHeight: 0, overflowY: { md: 'auto' as const }, scrollbarWidth: 'thin' as const };

function formatContentTypeLabel(contentTypeId: string): string {
  const parts = contentTypeId.split('/').filter(Boolean);
  if (parts.length === 0) {
    return contentTypeId;
  }
  const namePart = parts[parts.length - 1].replace(/[-_]/g, ' ');
  const label = namePart.charAt(0).toUpperCase() + namePart.slice(1);
  if (parts.length > 1) {
    const category = parts[0].charAt(0).toUpperCase() + parts[0].slice(1);
    return `${label} (${category})`;
  }
  return label;
}

/**
 * Groups attached content items by content type, ordered by type id with untyped items last.
 *
 * @param items the attached content items
 * @return pairs of content type id and its items, the id is {@link UNTYPED_CONTENT_GROUP} for items without a type
 */
function groupContentByType(items: AttachedSandboxItem[]): Array<[string, AttachedSandboxItem[]]> {
  const groups = new Map<string, AttachedSandboxItem[]>();
  items.forEach((item) => {
    const type = item.contentTypeId || UNTYPED_CONTENT_GROUP;
    if (!groups.has(type)) {
      groups.set(type, []);
    }
    groups.get(type)!.push(item);
  });
  return Array.from(groups.entries()).sort(([a], [b]) => {
    if (a === UNTYPED_CONTENT_GROUP || b === UNTYPED_CONTENT_GROUP) {
      return a === b ? 0 : a === UNTYPED_CONTENT_GROUP ? 1 : -1;
    }
    return a.localeCompare(b);
  });
}

/**
 * Body of the package details dialog: a main column with title and description edited in place, due date, related
 * content grouped by type, file attachments and comments and audit trail as tabs, beside it a card with the creator.
 * On narrow screens the card moves below the main column.
 *
 * @param props see {@link CardDetailsProps}.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
const CardDetails = ({
  card,
  cardDetails,
  onRemoveAttachment,
  onRemoveContentItem,
  onAddComment,
  onResolveComment,
  onArchiveComment,
  showArchivedComments = false,
  onShowArchivedCommentsChange,
  title,
  onSaveTitle,
  onTitleDirtyChange,
  description,
  onSaveDescription,
  onDescriptionDirtyChange,
  dueOn,
  onDueOnChange,
  savingDueOn = false,
  auditRefreshKey = 0
}: CardDetailsProps) => {
  const { previewPath } = useStudioItemPreview();
  const { formatMessage } = useIntl();
  const [editingDueOn, setEditingDueOn] = useState(false);
  const [activeTab, setActiveTab] = useState<DetailsTab>('comments');
  const creator = card.createdBy;

  useEffect(() => {
    setEditingDueOn(false);
  }, [dueOn, card.id]);

  const handleRemoveAttachment = (id: string) => {
    onRemoveAttachment(id);
  };

  const handleRemoveContentItem = (path: string) => {
    if (onRemoveContentItem) {
      onRemoveContentItem(path);
    }
  };

  const contentItems = cardDetails.attachedContentItems ?? [];
  const documents = cardDetails.attachedDocuments ?? [];
  const comments = cardDetails.comments ?? [];

  const contentGroups = useMemo(() => groupContentByType(contentItems), [contentItems]);
  const activeCommentCount = comments.filter((comment) => !comment.archived).length;

  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'minmax(0, 2fr) minmax(0, 1fr)' },
        gridTemplateRows: { md: 'minmax(0, 1fr)' },
        gap: 3,
        flex: 1,
        minWidth: 0,
        minHeight: 0
      }}
    >
      <Stack spacing={1.25} sx={{ ...mainColumnSx, pr: { md: 1 }, '& > *': { flexShrink: 0 } }}>
        <InlineEditableText
          value={title}
          onSave={onSaveTitle}
          onDirtyChange={onTitleDirtyChange}
          label={formatMessage(messages.packageTitle)}
          maxLength={PACKAGE_TITLE_MAX_LENGTH}
          variant="h6"
          fontWeight={600}
        />

        <Stack spacing={0.35} sx={{ minWidth: 0 }}>
          <Typography variant="caption" color="text.secondary" sx={sectionLabelSx}>
            {formatMessage(commonMessages.description)}
          </Typography>
          <InlineEditableText
            value={description}
            onSave={onSaveDescription}
            onDirtyChange={onDescriptionDirtyChange}
            label={formatMessage(messages.packageDescription)}
            placeholder={formatMessage(messages.addDescription)}
            maxLength={PACKAGE_DESCRIPTION_MAX_LENGTH}
            multiline
            allowEmpty
          />
        </Stack>

        {onDueOnChange && (
          <>
            <Divider flexItem sx={{ my: 0.25 }} />
            <Stack spacing={0.35} sx={{ minWidth: 0 }}>
              <Typography variant="caption" color="text.secondary" sx={sectionLabelSx}>
                {formatMessage(messages.dueDate)}
              </Typography>
              {editingDueOn ? (
                <TextField
                  size="small"
                  type="datetime-local"
                  autoFocus
                  disabled={savingDueOn}
                  value={toDateTimeInputValue(dueOn)}
                  onChange={(event) => {
                    onDueOnChange(event.target.value || null);
                    setEditingDueOn(false);
                  }}
                  onBlur={() => setEditingDueOn(false)}
                  InputLabelProps={{ shrink: true }}
                  sx={{ maxWidth: 280, '& .MuiInputBase-input': { fontWeight: 600, py: 0.75 } }}
                />
              ) : (
                <Typography
                  variant="body2"
                  component="button"
                  type="button"
                  disabled={savingDueOn}
                  onClick={() => !savingDueOn && setEditingDueOn(true)}
                  sx={{
                    fontWeight: 600,
                    border: 0,
                    bgcolor: 'transparent',
                    p: 0,
                    m: 0,
                    cursor: savingDueOn ? 'default' : 'pointer',
                    color: dueOn ? 'text.primary' : 'primary.main',
                    textAlign: 'left',
                    textDecoration: savingDueOn ? 'none' : 'underline',
                    textUnderlineOffset: 2,
                    '&:hover': savingDueOn ? undefined : { color: 'primary.main' }
                  }}
                >
                  {dueOn
                    ? formatMessage(messages.dueOn, { dueOn: formatDateTime(dueOn) })
                    : formatMessage(commonMessages.addDueDate)}
                </Typography>
              )}
            </Stack>
          </>
        )}

        <Divider flexItem sx={{ my: 0.25 }} />

        <Stack spacing={0.75}>
          <Typography variant="caption" color="text.secondary" sx={sectionLabelSx}>
            {formatMessage(messages.relatedContent)}
          </Typography>
          {contentItems.length === 0 ? (
            <Typography variant="body2" color="text.secondary" sx={{ py: 0.5 }}>
              {formatMessage(messages.noLinkedContentItems)}
            </Typography>
          ) : (
            <Stack spacing={1}>
              {contentGroups.map(([contentTypeId, items]) => (
                <Stack key={contentTypeId} spacing={0.35}>
                  <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600, pl: 0.25 }}>
                    {contentTypeId === UNTYPED_CONTENT_GROUP
                      ? formatMessage(messages.otherContentType)
                      : formatContentTypeLabel(contentTypeId)}
                  </Typography>
                  <List
                    dense={dense}
                    disablePadding
                    sx={{ bgcolor: 'action.hover', borderRadius: 1, minWidth: 0, overflowX: 'hidden' }}
                  >
                    {items.map((contentItem, contentIndex) => {
                      const path = contentItem.path || '';
                      return (
                        <ListItem
                          key={path || `${contentTypeId}-${contentIndex}`}
                          sx={{ ...listItemRowSx, display: 'block', px: 0.5 }}
                        >
                          <AttachedContentItemRow
                            item={contentItem}
                            onRemove={path ? () => handleRemoveContentItem(path) : undefined}
                          />
                        </ListItem>
                      );
                    })}
                  </List>
                </Stack>
              ))}
            </Stack>
          )}
        </Stack>

        <Divider flexItem sx={{ my: 0.25 }} />

        <Stack spacing={0.5}>
          <Typography variant="caption" color="text.secondary" sx={sectionLabelSx}>
            {formatMessage(messages.documentsAndAssets)}
          </Typography>
          {documents.length === 0 ? (
            <Typography variant="body2" color="text.secondary" sx={{ py: 0.5 }}>
              {formatMessage(messages.noFileAttachments)}
            </Typography>
          ) : (
            <List
              dense={dense}
              disablePadding
              sx={{ bgcolor: 'action.hover', borderRadius: 1, minWidth: 0, overflowX: 'hidden' }}
            >
              {documents.map((document, docIndex) => {
                const displayPath = document.path || document.url || '';
                const fileName = resolveAttachmentDisplayName(document, formatMessage);
                return (
                  <ListItem
                    key={document.id ?? document.url ?? docIndex}
                    secondaryAction={
                      <IconButton
                        edge="end"
                        aria-label={formatMessage(messages.removeAttachment)}
                        size="small"
                        onClick={() => handleRemoveAttachment(document.id)}
                      >
                        <ClearRoundedIcon fontSize="small" />
                      </IconButton>
                    }
                    sx={listItemRowSx}
                  >
                    <ListItemText
                      sx={listItemTextSx}
                      primary={
                        <Tooltip title={displayPath} placement="top-start" enterDelay={400}>
                          <span>
                            {document.sandboxItem ? (
                              <AttachedSandboxItemDisplay
                                item={document.sandboxItem}
                                label={fileName}
                                onClick={() => previewPath(displayPath, fileName)}
                              />
                            ) : (
                              <Typography
                                variant="body2"
                                component="span"
                                onClick={() => previewPath(displayPath, fileName)}
                                sx={(theme) => ({
                                  ...longTextSx,
                                  display: 'block',
                                  maxWidth: '100%',
                                  minWidth: 0,
                                  cursor: 'pointer',
                                  color:
                                    theme.palette.mode === 'dark'
                                      ? theme.palette.primary.light
                                      : theme.palette.primary.main,
                                  '&:hover': { textDecoration: 'underline' }
                                })}
                              >
                                {fileName}
                              </Typography>
                            )}
                          </span>
                        </Tooltip>
                      }
                      primaryTypographyProps={{ variant: 'body2', component: 'div' }}
                    />
                  </ListItem>
                );
              })}
            </List>
          )}
        </Stack>

        <Box>
          <Tabs
            value={activeTab}
            onChange={(_event, value: DetailsTab) => setActiveTab(value)}
            sx={{ borderBottom: 1, borderColor: 'divider', minHeight: 40 }}
          >
            <Tab
              value="comments"
              label={formatMessage(messages.commentsTab, { count: activeCommentCount })}
              sx={{ minHeight: 40 }}
            />
            <Tab value="history" label={formatMessage(messages.historyTab)} sx={{ minHeight: 40 }} />
          </Tabs>
          <Box sx={{ pt: 1.5 }}>
            {/* Stays mounted while hidden, so a comment draft survives a look at the history. */}
            <Box hidden={activeTab !== 'comments'}>
              <CommentsSection
                comments={comments}
                onAddComment={onAddComment}
                onResolveComment={onResolveComment}
                onArchiveComment={onArchiveComment}
                showArchived={showArchivedComments}
                onShowArchivedChange={onShowArchivedCommentsChange}
              />
            </Box>
            {activeTab === 'history' && <PackageAuditTrailSection packageId={card.id} refreshKey={auditRefreshKey} />}
          </Box>
        </Box>
      </Stack>

      <Box sx={{ minWidth: 0 }}>
        <Card variant="outlined">
          <CardHeader
            title={formatMessage(messages.packageMetadata)}
            titleTypographyProps={{ variant: 'subtitle2', fontWeight: 600 }}
            sx={{ py: 1.25, borderBottom: 1, borderColor: 'divider' }}
          />
          <CardContent>
            <Box
              component="dl"
              sx={{
                display: 'grid',
                gridTemplateColumns: 'auto minmax(0, 1fr)',
                columnGap: 2,
                rowGap: 1.25,
                alignItems: 'center',
                m: 0
              }}
            >
              <Typography component="dt" variant="body2" color="text.secondary">
                {formatMessage(messages.creator)}
              </Typography>
              <Box component="dd" sx={{ m: 0, minWidth: 0 }}>
                {creator ? (
                  <UserAvatarLabel user={creator} label={userDisplayName(creator)} />
                ) : (
                  <Typography variant="body2" color="text.secondary">
                    {formatMessage(commonMessages.unknownUser)}
                  </Typography>
                )}
              </Box>
            </Box>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
};

export default CardDetails;
