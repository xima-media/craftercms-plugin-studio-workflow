import * as React from 'react';
import { useCallback, useEffect, useRef, useState } from 'react';

import { Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, Tab, Tabs } from '@mui/material';
import { defineMessages, useIntl } from 'react-intl';

import Search from '@craftercms/studio-ui/components/Search';
import useActiveSiteId from '@craftercms/studio-ui/hooks/useActiveSiteId';

import ContentAttachFeedPanel from './ContentAttachFeedPanel';
import SelectedContentSourcePanel from './SelectedContentSourcePanel';
import {
  ContentAttachFeedEntry,
  ContentAttachFeedId,
  excludeAttachedPaths,
  loadMyRecentActivityFeed,
  loadUnpublishedWorkFeed
} from '../utils/contentAttachFeeds';
import { commonMessages } from '../i18n/commonMessages';

export interface ContentSearchAttachDialogProps {
  open: boolean;
  onClose: () => void;
  onAttach: (paths: string[]) => void;
  /** Paths already on the package — hidden from feeds. */
  attachedPaths?: string[];
}

const EMPTY_ATTACHED_PATHS: string[] = [];

const messages = defineMessages({
  dialogTitle: {
    id: 'de.xima.craftercms.plugin.crafterwf.contentSearchAttachDialog.dialogTitle',
    defaultMessage: 'Add existing content'
  },
  recentActivity: {
    id: 'de.xima.craftercms.plugin.crafterwf.contentSearchAttachDialog.recentActivity',
    defaultMessage: 'My recent activity'
  },
  recentActivityDescription: {
    id: 'de.xima.craftercms.plugin.crafterwf.contentSearchAttachDialog.recentActivityDescription',
    defaultMessage: 'Pages and components you created or edited recently — select items to attach'
  },
  recentActivityError: {
    id: 'de.xima.craftercms.plugin.crafterwf.contentSearchAttachDialog.recentActivityError',
    defaultMessage: 'Unable to load your recent activity.'
  },
  unpublishedWork: {
    id: 'de.xima.craftercms.plugin.crafterwf.contentSearchAttachDialog.unpublishedWork',
    defaultMessage: 'Unpublished work'
  },
  unpublishedWorkDescription: {
    id: 'de.xima.craftercms.plugin.crafterwf.contentSearchAttachDialog.unpublishedWorkDescription',
    defaultMessage: 'Sandbox items not yet published — batch your finished work into this package'
  },
  unpublishedWorkError: {
    id: 'de.xima.craftercms.plugin.crafterwf.contentSearchAttachDialog.unpublishedWorkError',
    defaultMessage: 'Unable to load unpublished work.'
  },
  searchSelectionHint: {
    id: 'de.xima.craftercms.plugin.crafterwf.contentSearchAttachDialog.searchSelectionHint',
    defaultMessage: '{count, plural, one {# item} other {# items}} selected — use Attach to add to package'
  },
  attach: {
    id: 'de.xima.craftercms.plugin.crafterwf.contentSearchAttachDialog.attach',
    defaultMessage: '{count, plural, =0 {Attach} other {Attach (#)}}'
  }
});

function attachedPathsKey(paths: string[]): string {
  return paths.slice().sort().join('\0');
}

/**
 * Dialog for picking existing content to attach to a package, from Studio search, the editor's recent activity or the
 * site's unpublished items, with paths already on the package hidden from the two feeds.
 *
 * @param props dialog state and callbacks, see {@link ContentSearchAttachDialogProps}.
 * @return the dialog, which resets its selection on close and hands the selected paths to `onAttach`.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
const ContentSearchAttachDialog = ({
  open,
  onClose,
  onAttach,
  attachedPaths = EMPTY_ATTACHED_PATHS
}: ContentSearchAttachDialogProps) => {
  const siteId = useActiveSiteId();
  const { formatMessage } = useIntl();
  const attachedPathsRef = useRef(attachedPaths);
  attachedPathsRef.current = attachedPaths;
  const stableAttachedPathsKey = attachedPathsKey(attachedPaths);
  const [selectedPaths, setSelectedPaths] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState<ContentAttachFeedId>('recent');

  const [recentEntries, setRecentEntries] = useState<ContentAttachFeedEntry[]>([]);
  const [recentLoading, setRecentLoading] = useState(false);
  const [recentError, setRecentError] = useState<string | null>(null);

  const [unpublishedEntries, setUnpublishedEntries] = useState<ContentAttachFeedEntry[]>([]);
  const [unpublishedLoading, setUnpublishedLoading] = useState(false);
  const [unpublishedError, setUnpublishedError] = useState<string | null>(null);

  const handleClose = useCallback(() => {
    setSelectedPaths([]);
    setActiveTab('recent');
    onClose();
  }, [onClose]);

  const handleSelect = useCallback((path: string, isSelected: boolean) => {
    setSelectedPaths((current) => {
      if (isSelected) {
        return current.includes(path) ? current : [...current, path];
      }
      return current.filter((entry) => entry !== path);
    });
  }, []);

  const handleToggleFeed = useCallback(
    (path: string, selected: boolean) => {
      handleSelect(path, selected);
    },
    [handleSelect]
  );

  const handleRemove = useCallback((path: string) => {
    setSelectedPaths((current) => current.filter((entry) => entry !== path));
  }, []);

  const handleAttach = useCallback(() => {
    if (selectedPaths.length === 0) {
      return;
    }
    onAttach(selectedPaths);
    setSelectedPaths([]);
  }, [onAttach, selectedPaths]);

  const loadRecentFeed = useCallback(() => {
    if (!siteId) {
      setRecentEntries([]);
      return undefined;
    }
    setRecentLoading(true);
    setRecentError(null);
    return loadMyRecentActivityFeed(siteId).subscribe({
      next(entries) {
        setRecentEntries(excludeAttachedPaths(entries, attachedPathsRef.current));
        setRecentLoading(false);
      },
      error() {
        setRecentError(formatMessage(messages.recentActivityError));
        setRecentEntries([]);
        setRecentLoading(false);
      }
    });
  }, [formatMessage, siteId]);

  const loadUnpublishedFeed = useCallback(() => {
    if (!siteId) {
      setUnpublishedEntries([]);
      return undefined;
    }
    setUnpublishedLoading(true);
    setUnpublishedError(null);
    return loadUnpublishedWorkFeed(siteId).subscribe({
      next(entries) {
        setUnpublishedEntries(excludeAttachedPaths(entries, attachedPathsRef.current));
        setUnpublishedLoading(false);
      },
      error() {
        setUnpublishedError(formatMessage(messages.unpublishedWorkError));
        setUnpublishedEntries([]);
        setUnpublishedLoading(false);
      }
    });
  }, [formatMessage, siteId]);

  useEffect(() => {
    if (!open) {
      return;
    }
    if (activeTab === 'recent') {
      const subscription = loadRecentFeed();
      return () => subscription?.unsubscribe();
    }
    if (activeTab === 'unpublished') {
      const subscription = loadUnpublishedFeed();
      return () => subscription?.unsubscribe();
    }
  }, [activeTab, loadRecentFeed, loadUnpublishedFeed, open]);

  useEffect(() => {
    if (!open) {
      return;
    }
    setRecentEntries((current) => excludeAttachedPaths(current, attachedPathsRef.current));
    setUnpublishedEntries((current) => excludeAttachedPaths(current, attachedPathsRef.current));
  }, [stableAttachedPathsKey, open]);

  const isSearchTab = activeTab === 'search';

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      fullWidth
      maxWidth={false}
      scroll="paper"
      disableRestoreFocus
      aria-labelledby="crafterwf-content-search-title"
      PaperProps={{
        sx: (theme) => ({
          width: 'min(96vw, 1280px)',
          maxWidth: `min(${theme.breakpoints.values.lg}px, calc(100vw - ${theme.spacing(4)}))`,
          height: 'min(92vh, 960px)',
          maxHeight: '92vh',
          display: 'flex',
          flexDirection: 'column'
        })
      }}
    >
      <DialogTitle id="crafterwf-content-search-title" sx={{ pb: 0 }}>
        {formatMessage(messages.dialogTitle)}
      </DialogTitle>
      <DialogContent
        sx={{
          p: 0,
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
          minHeight: 0,
          flex: 1,
          overflow: 'hidden'
        }}
      >
        <Box
          sx={{
            flex: 1,
            minWidth: 0,
            minHeight: 0,
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden'
          }}
        >
          <Tabs
            value={activeTab}
            onChange={(_, value: ContentAttachFeedId) => setActiveTab(value)}
            variant="scrollable"
            scrollButtons="auto"
            sx={{ px: 2, borderBottom: (theme) => `1px solid ${theme.palette.divider}`, flexShrink: 0 }}
          >
            <Tab value="recent" label={formatMessage(messages.recentActivity)} />
            <Tab value="unpublished" label={formatMessage(messages.unpublishedWork)} />
            <Tab value="search" label={formatMessage(commonMessages.search)} />
          </Tabs>

          <Box sx={{ flex: 1, minHeight: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
            {open ? (
              <Box
                hidden={activeTab !== 'search'}
                sx={{
                  flex: 1,
                  minHeight: 0,
                  minWidth: 0,
                  width: '100%',
                  display: activeTab === 'search' ? 'block' : 'none',
                  overflow: 'hidden',
                  '& > section': {
                    width: '100%',
                    height: '100%',
                    minHeight: 0,
                    minWidth: 0
                  },
                  // Hide Studio select-mode Cancel/Accept footer; this dialog's Actions bar handles attach.
                  '& > section > section:last-of-type': {
                    display: 'none'
                  }
                }}
              >
                <Search embedded mode="select" onClose={handleClose} onSelect={handleSelect} />
              </Box>
            ) : null}

            {activeTab === 'recent' ? (
              <ContentAttachFeedPanel
                title={formatMessage(messages.recentActivity)}
                description={formatMessage(messages.recentActivityDescription)}
                entries={recentEntries}
                loading={recentLoading}
                error={recentError}
                selectedPaths={selectedPaths}
                onToggle={handleToggleFeed}
                onRefresh={loadRecentFeed}
              />
            ) : null}

            {activeTab === 'unpublished' ? (
              <ContentAttachFeedPanel
                title={formatMessage(messages.unpublishedWork)}
                description={formatMessage(messages.unpublishedWorkDescription)}
                entries={unpublishedEntries}
                loading={unpublishedLoading}
                error={unpublishedError}
                selectedPaths={selectedPaths}
                onToggle={handleToggleFeed}
                onRefresh={loadUnpublishedFeed}
              />
            ) : null}
          </Box>
        </Box>
        {!isSearchTab ? <SelectedContentSourcePanel selectedPaths={selectedPaths} onRemove={handleRemove} /> : null}
      </DialogContent>
      <DialogActions sx={{ px: 2, py: 1.5, flexWrap: 'wrap', gap: 1 }}>
        {isSearchTab && selectedPaths.length > 0 ? (
          <Box sx={{ flex: 1, minWidth: 200, typography: 'body2', color: 'text.secondary' }}>
            {formatMessage(messages.searchSelectionHint, { count: selectedPaths.length })}
          </Box>
        ) : (
          <Box sx={{ flex: 1 }} />
        )}
        <Button onClick={handleClose}>{formatMessage(commonMessages.cancel)}</Button>
        <Button variant="contained" disabled={selectedPaths.length === 0} onClick={handleAttach}>
          {formatMessage(messages.attach, { count: selectedPaths.length })}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ContentSearchAttachDialog;
