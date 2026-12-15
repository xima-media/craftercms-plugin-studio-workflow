import * as React from 'react';
import { useEffect, useState } from 'react';

import { Box, Button, Chip, Stack, Typography } from '@mui/material';
import { defineMessages, useIntl } from 'react-intl';

import useActiveSiteId from '@craftercms/studio-ui/hooks/useActiveSiteId';
import { fetchAll as fetchAllUsers } from '@craftercms/studio-ui/services/users';

import { WorkflowComment } from '../../api/workflowApi';
import { extractMentionedUserIds } from '../../utils/mentionUtils';
import { UserAvatarFromUsername, userDisplayName } from '../users/studioUserDisplay';
import CommentBodyWithMentions from './CommentBodyWithMentions';
import CommentMentionInput, { MentionUserOption } from './CommentMentionInput';
import { commonMessages } from '../../i18n/commonMessages';

export type { MentionUserOption };

const messages = defineMessages({
  noCommentsIncludingArchived: {
    id: 'de.xima.craftercms.plugin.crafterwf.commentsSection.noCommentsIncludingArchived',
    defaultMessage: 'No comments (including archived).'
  },
  noCommentsYet: {
    id: 'de.xima.craftercms.plugin.crafterwf.commentsSection.noCommentsYet',
    defaultMessage: 'No comments yet.'
  },
  userWithId: {
    id: 'de.xima.craftercms.plugin.crafterwf.commentsSection.userWithId',
    defaultMessage: 'User #{userId}'
  },
  unknownAuthor: {
    id: 'de.xima.craftercms.plugin.crafterwf.commentsSection.unknownAuthor',
    defaultMessage: 'Unknown'
  }
});

/**
 * Formats a comment's creation time as date and time in the given language.
 *
 * @param value ISO timestamp, may be empty
 * @param locale the user's Studio language
 * @return the formatted value, an empty string for no value, or the input unchanged when it does not parse
 */
function formatCommentDate(value: string | null | undefined, locale: string): string {
  if (!value) {
    return '';
  }
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return value;
  }
  return date.toLocaleString(locale);
}

export interface CommentsSectionProps {
  comments: WorkflowComment[];
  onAddComment?: (body: string, mentionedUserIds?: number[]) => void;
  onResolveComment?: (commentId: string, resolved: boolean) => void;
  onArchiveComment?: (commentId: string, archived: boolean) => void;
  showArchived?: boolean;
  onShowArchivedChange?: (show: boolean) => void;
  compact?: boolean;
  mentionUsers?: MentionUserOption[];
}

/**
 * Comment thread with resolve and archive actions and, when `onAddComment` is given, an input for new comments whose
 * mention users are loaded from Studio unless the caller passes them.
 *
 * @param props the comments, the optional action callbacks and display options, see {@link CommentsSectionProps}.
 * @return the thread, without the controls of every action whose callback is missing.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
const CommentsSection = ({
  comments,
  onAddComment,
  onResolveComment,
  onArchiveComment,
  showArchived = false,
  onShowArchivedChange,
  compact = false,
  mentionUsers: mentionUsersProp
}: CommentsSectionProps) => {
  const siteId = useActiveSiteId();
  const { formatMessage, locale } = useIntl();
  const [commentDraft, setCommentDraft] = useState('');
  const [mentionUsers, setMentionUsers] = useState<MentionUserOption[]>(mentionUsersProp ?? []);
  const [mentionUsersLoading, setMentionUsersLoading] = useState(false);

  useEffect(() => {
    if (mentionUsersProp) {
      setMentionUsers(mentionUsersProp);
      return;
    }
    if (!onAddComment) {
      return;
    }
    setMentionUsersLoading(true);
    fetchAllUsers({ limit: 500, offset: 0 }).subscribe({
      next(users) {
        const options = (users ?? [])
          .filter((user) => user.enabled !== false)
          .map((user) => ({
            id: user.id,
            username: user.username,
            firstName: user.firstName,
            lastName: user.lastName,
            label: userDisplayName(user)
          }));
        setMentionUsers(options);
        setMentionUsersLoading(false);
      },
      error(e) {
        console.error(e);
        setMentionUsersLoading(false);
      }
    });
  }, [mentionUsersProp, onAddComment]);

  const handleSubmitComment = () => {
    const body = commentDraft.trim();
    if (!body || !onAddComment) {
      return;
    }
    onAddComment(body, extractMentionedUserIds(body, mentionUsers));
    setCommentDraft('');
  };

  const visibleComments = comments;
  const showArchivedToggle = Boolean(onShowArchivedChange);

  return (
    <Stack spacing={compact ? 0.75 : 1}>
      {visibleComments.length === 0 ? (
        <Typography variant="body2" color="text.secondary" sx={{ py: 0.5 }}>
          {showArchived && showArchivedToggle
            ? formatMessage(messages.noCommentsIncludingArchived)
            : formatMessage(messages.noCommentsYet)}
        </Typography>
      ) : (
        <Stack spacing={0.75}>
          {visibleComments.map((comment) => (
            <Box
              key={comment.id}
              sx={{
                p: 1.25,
                borderRadius: 1,
                bgcolor: comment.archived
                  ? 'action.disabledBackground'
                  : comment.resolved
                    ? 'action.selected'
                    : 'action.hover',
                opacity: comment.archived || comment.resolved ? 0.85 : 1,
                minWidth: 0
              }}
            >
              <Stack direction="row" spacing={0.75} alignItems="center" flexWrap="wrap" sx={{ mb: 0.5 }}>
                <UserAvatarFromUsername
                  username={comment.authorUsername || (comment.authorId ? `user-${comment.authorId}` : 'unknown')}
                  label={
                    comment.authorUsername ||
                    (comment.authorId
                      ? formatMessage(messages.userWithId, { userId: String(comment.authorId) })
                      : formatMessage(messages.unknownAuthor))
                  }
                  size={22}
                />
                {comment.resolved && (
                  <Chip
                    label={formatMessage(commonMessages.resolved)}
                    size="small"
                    color="success"
                    variant="outlined"
                    sx={{ height: 20, fontSize: '0.65rem' }}
                  />
                )}
                {comment.archived && (
                  <Chip
                    label={formatMessage(commonMessages.archived)}
                    size="small"
                    color="default"
                    variant="outlined"
                    sx={{ height: 20, fontSize: '0.65rem' }}
                  />
                )}
                <Typography variant="caption" color="text.secondary" sx={{ ml: 'auto' }}>
                  {formatCommentDate(comment.createdOn, locale)}
                </Typography>
              </Stack>
              <CommentBodyWithMentions body={comment.body} mentionUsers={mentionUsers} siteId={siteId} />
              {(onResolveComment || onArchiveComment) && !comment.archived && (
                <Stack direction="row" spacing={1} sx={{ mt: 0.75 }}>
                  {onResolveComment && (
                    <Button
                      size="small"
                      sx={{ px: 0, minWidth: 0 }}
                      onClick={() => onResolveComment(comment.id, !comment.resolved)}
                    >
                      {comment.resolved ? formatMessage(commonMessages.reopen) : formatMessage(commonMessages.resolve)}
                    </Button>
                  )}
                  {onArchiveComment && (
                    <Button size="small" sx={{ px: 0, minWidth: 0 }} onClick={() => onArchiveComment(comment.id, true)}>
                      {formatMessage(commonMessages.archive)}
                    </Button>
                  )}
                </Stack>
              )}
              {onArchiveComment && comment.archived && (
                <Button
                  size="small"
                  sx={{ mt: 0.75, px: 0, minWidth: 0 }}
                  onClick={() => onArchiveComment(comment.id, false)}
                >
                  {formatMessage(commonMessages.restore)}
                </Button>
              )}
            </Box>
          ))}
        </Stack>
      )}

      {showArchivedToggle && (
        <Button
          size="small"
          sx={{ alignSelf: 'flex-start', px: 0, minWidth: 0 }}
          onClick={() => onShowArchivedChange?.(!showArchived)}
        >
          {showArchived ? formatMessage(commonMessages.hideArchived) : formatMessage(commonMessages.showArchived)}
        </Button>
      )}

      {onAddComment && (
        <CommentMentionInput
          value={commentDraft}
          onChange={setCommentDraft}
          onSubmit={handleSubmitComment}
          mentionUsers={mentionUsers}
          mentionUsersLoading={mentionUsersLoading}
          minRows={compact ? 2 : 2}
        />
      )}
    </Stack>
  );
};

export default CommentsSection;
