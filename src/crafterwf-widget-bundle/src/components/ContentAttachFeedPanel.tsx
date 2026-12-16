import * as React from 'react';
import { useEffect, useMemo, useState } from 'react';

import RefreshRoundedIcon from '@mui/icons-material/RefreshRounded';
import { Box, CircularProgress, Divider, IconButton, Stack, Tooltip, Typography } from '@mui/material';
import { defineMessages, useIntl } from 'react-intl';

import useActiveSiteId from '@craftercms/studio-ui/hooks/useActiveSiteId';
import { fetchItemsByPath } from '@craftercms/studio-ui/services/content';

import AttachedContentItemRow from './AttachedContentItemRow';
import type { AttachedSandboxItem } from '../types/CardDetailsRecord';
import { ContentAttachFeedEntry } from '../utils/contentAttachFeeds';
import { filterValidSandboxPaths } from '../utils/attachmentUtils';
import { commonMessages } from '../i18n/commonMessages';

export interface ContentAttachFeedPanelProps {
  title: string;
  description: string;
  entries: ContentAttachFeedEntry[];
  loading: boolean;
  error?: string | null;
  selectedPaths: string[];
  onToggle: (path: string, selected: boolean) => void;
  onRefresh?: () => void;
}

const messages = defineMessages({
  refreshFeed: {
    id: 'de.xima.craftercms.plugin.crafterwf.contentAttachFeedPanel.refreshFeed',
    defaultMessage: 'Refresh feed'
  },
  emptyFeed: {
    id: 'de.xima.craftercms.plugin.crafterwf.contentAttachFeedPanel.emptyFeed',
    defaultMessage: 'Nothing to show in this feed right now.'
  }
});

/**
 * Panel listing the entries of a content feed, such as recent activity or unpublished work, for selection with a
 * checkbox each.
 *
 * @param props see {@link ContentAttachFeedPanelProps}.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
const ContentAttachFeedPanel = ({
  title,
  description,
  entries,
  loading,
  error,
  selectedPaths,
  onToggle,
  onRefresh
}: ContentAttachFeedPanelProps) => {
  const siteId = useActiveSiteId();
  const { formatMessage } = useIntl();
  const [itemsByPath, setItemsByPath] = useState<Record<string, AttachedSandboxItem>>({});

  const pathsKey = useMemo(() => entries.map((entry) => entry.path).join('\0'), [entries]);

  useEffect(() => {
    if (!siteId || entries.length === 0) {
      setItemsByPath({});
      return;
    }

    const paths = filterValidSandboxPaths(entries.map((entry) => entry.path));
    if (paths.length === 0) {
      setItemsByPath({});
      return;
    }
    fetchItemsByPath(siteId, paths, { castAsDetailedItem: true }).subscribe({
      next(items) {
        const nextMap: Record<string, AttachedSandboxItem> = {};
        (items as AttachedSandboxItem[]).forEach((item) => {
          if (item?.path) {
            nextMap[item.path] = item;
          }
        });
        entries.forEach((entry) => {
          if (!nextMap[entry.path]) {
            nextMap[entry.path] = { path: entry.path, label: entry.label ?? undefined } as AttachedSandboxItem;
          }
        });
        setItemsByPath(nextMap);
      },
      error() {
        const fallback: Record<string, AttachedSandboxItem> = {};
        entries.forEach((entry) => {
          fallback[entry.path] = { path: entry.path, label: entry.label ?? undefined } as AttachedSandboxItem;
        });
        setItemsByPath(fallback);
      }
    });
  }, [pathsKey, siteId]);

  return (
    <Box
      sx={{
        flex: 1,
        minHeight: 0,
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden'
      }}
    >
      <Stack
        direction="row"
        alignItems="flex-start"
        justifyContent="space-between"
        sx={{ px: 2, py: 1.25, borderBottom: (theme) => `1px solid ${theme.palette.divider}` }}
      >
        <Box sx={{ minWidth: 0, pr: 1 }}>
          <Typography variant="subtitle2" fontWeight={600}>
            {title}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {description}
          </Typography>
        </Box>
        {onRefresh ? (
          <Tooltip title={formatMessage(commonMessages.refresh)}>
            <span>
              <IconButton
                size="small"
                aria-label={formatMessage(messages.refreshFeed)}
                onClick={onRefresh}
                disabled={loading}
              >
                <RefreshRoundedIcon fontSize="small" />
              </IconButton>
            </span>
          </Tooltip>
        ) : null}
      </Stack>

      <Box sx={{ flex: 1, minHeight: 0, overflowY: 'auto' }}>
        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
            <CircularProgress size={28} />
          </Box>
        ) : error ? (
          <Typography variant="body2" color="error" sx={{ px: 2, py: 2 }}>
            {error}
          </Typography>
        ) : entries.length === 0 ? (
          <Typography variant="body2" color="text.secondary" sx={{ px: 2, py: 2 }}>
            {formatMessage(messages.emptyFeed)}
          </Typography>
        ) : (
          entries.map((entry, index) => {
            const selected = selectedPaths.includes(entry.path);
            return (
              <React.Fragment key={entry.path}>
                {index > 0 ? <Divider /> : null}
                <Box sx={{ px: 0.5 }}>
                  <AttachedContentItemRow
                    item={itemsByPath[entry.path] ?? ({ path: entry.path } as AttachedSandboxItem)}
                    showSelectionCheckbox
                    selectionChecked={selected}
                    onSelectionChange={(checked) => onToggle(entry.path, checked)}
                    showPath={false}
                  />
                  {entry.subtitle ? (
                    <Typography variant="caption" color="text.secondary" sx={{ display: 'block', pl: 5.5, pb: 0.75 }}>
                      {formatMessage(entry.subtitle.message, entry.subtitle.values)}
                    </Typography>
                  ) : null}
                </Box>
              </React.Fragment>
            );
          })
        )}
      </Box>
    </Box>
  );
};

export default ContentAttachFeedPanel;
