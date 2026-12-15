import * as React from 'react';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { Subscription } from 'rxjs';

import DeleteOutlineRoundedIcon from '@mui/icons-material/DeleteOutlineRounded';
import {
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  IconButton,
  ListItemText,
  Menu,
  MenuItem,
  Tooltip
} from '@mui/material';
import { useDispatch } from 'react-redux';
import { defineMessages, useIntl } from 'react-intl';

import useActiveSiteId from '@craftercms/studio-ui/hooks/useActiveSiteId';

import { binContentPaths, canAccessRecycleBin, notifyRecycleBinUpdated, RecycleBinItem } from '../../api/recycleBinApi';
import { commonMessages } from '../../i18n/commonMessages';
import { useWidgetTitle } from '../../i18n/useWidgetTitle';
import { openRecycleBinDialog } from '../../utils/openRecycleBinDialog';
import { usePreviewContentPath } from '../../utils/studioPreview';
import { emitStudioMoveContentEvent } from '../../utils/studioContentEvents';
import { showStudioErrorSnack } from '../../utils/showStudioErrorSnack';
import RecycleBinSelectDialog from './RecycleBinSelectDialog';

const messages = defineMessages({
  title: {
    id: 'de.xima.craftercms.plugin.crafterwf.recycleBinToolbarButton.title',
    defaultMessage: 'Recycle bin'
  },
  binFailed: {
    id: 'de.xima.craftercms.plugin.crafterwf.recycleBinToolbarButton.binFailed',
    defaultMessage: 'Unable to move {count, plural, one {item} other {items}} to recycle bin.'
  },
  noPreviewPage: {
    id: 'de.xima.craftercms.plugin.crafterwf.recycleBinToolbarButton.noPreviewPage',
    defaultMessage: 'Open a page in preview to recycle it.'
  },
  binCurrentPage: {
    id: 'de.xima.craftercms.plugin.crafterwf.recycleBinToolbarButton.binCurrentPage',
    defaultMessage: 'Put current page in recycle bin'
  },
  noPreviewContent: {
    id: 'de.xima.craftercms.plugin.crafterwf.recycleBinToolbarButton.noPreviewContent',
    defaultMessage: 'Open preview content first'
  },
  selectItems: {
    id: 'de.xima.craftercms.plugin.crafterwf.recycleBinToolbarButton.selectItems',
    defaultMessage: 'Select items to put in recycle bin'
  },
  openRecycleBin: {
    id: 'de.xima.craftercms.plugin.crafterwf.recycleBinToolbarButton.openRecycleBin',
    defaultMessage: 'Open recycle bin'
  },
  confirmCurrentTitle: {
    id: 'de.xima.craftercms.plugin.crafterwf.recycleBinToolbarButton.confirmCurrentTitle',
    defaultMessage: 'Move to recycle bin?'
  },
  confirmCurrentText: {
    id: 'de.xima.craftercms.plugin.crafterwf.recycleBinToolbarButton.confirmCurrentText',
    defaultMessage:
      'Move <strong>{path}</strong> to the recycle bin? You can restore it later from the recycle bin dialog.'
  },
  moveToRecycleBin: {
    id: 'de.xima.craftercms.plugin.crafterwf.recycleBinToolbarButton.moveToRecycleBin',
    defaultMessage: 'Move to recycle bin'
  },
  confirmSelectedTitle: {
    id: 'de.xima.craftercms.plugin.crafterwf.recycleBinToolbarButton.confirmSelectedTitle',
    defaultMessage: 'Move {count, plural, one {# item} other {# items}} to recycle bin?'
  },
  confirmSelectedText: {
    id: 'de.xima.craftercms.plugin.crafterwf.recycleBinToolbarButton.confirmSelectedText',
    defaultMessage: 'Selected items will be moved to the recycle bin and can be restored later.'
  }
});

/**
 * Preview toolbar button with a menu to move the previewed page or selected items to the recycle bin and to open the
 * recycle bin, rendering nothing for users without recycle bin access.
 *
 * @param props the widget configuration from `ui.xml`, of which only an optional `title` is read.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
export function RecycleBinToolbarButton(props: Record<string, unknown>) {
  const dispatch = useDispatch();
  const siteId = useActiveSiteId();
  const contentPath = usePreviewContentPath();
  const { formatMessage } = useIntl();
  const title = useWidgetTitle(props.title, messages.title);

  const [allowed, setAllowed] = useState(false);
  const [checkingAccess, setCheckingAccess] = useState(true);
  const [menuAnchor, setMenuAnchor] = useState<null | HTMLElement>(null);
  const [confirmCurrentOpen, setConfirmCurrentOpen] = useState(false);
  const [selectOpen, setSelectOpen] = useState(false);
  const [binning, setBinning] = useState(false);
  const [confirmSelectPaths, setConfirmSelectPaths] = useState<string[] | null>(null);

  const accessSubscriptionRef = useRef<Subscription | null>(null);

  const refreshAccess = useCallback(() => {
    accessSubscriptionRef.current?.unsubscribe();
    if (!siteId) {
      setAllowed(false);
      setCheckingAccess(false);
      return;
    }
    setCheckingAccess(true);
    accessSubscriptionRef.current = canAccessRecycleBin(siteId).subscribe({
      next(response) {
        setAllowed(Boolean(response.response?.result?.allowed));
        setCheckingAccess(false);
      },
      error(e) {
        console.error('[crafterwf] recycle-bin/can-access failed', e);
        setAllowed(false);
        setCheckingAccess(false);
      }
    });
  }, [siteId]);

  useEffect(() => {
    refreshAccess();
    return () => accessSubscriptionRef.current?.unsubscribe();
  }, [refreshAccess]);

  const notifyContentTreeMoves = (items: RecycleBinItem[]) => {
    if (!siteId) {
      return;
    }
    items.forEach((item) => {
      if (item.originalPath && item.binPath) {
        emitStudioMoveContentEvent(dispatch, siteId, item.originalPath, item.binPath);
      }
    });
  };

  const runBinPaths = async (paths: string[]) => {
    if (!siteId || paths.length === 0) {
      return;
    }
    setBinning(true);
    try {
      const binnedItems = await new Promise<RecycleBinItem[]>((resolve, reject) => {
        binContentPaths(siteId, paths).subscribe({
          next(response) {
            const result = response.response?.result;
            const errors = result?.errors as Array<{ path: string; message: string }> | undefined;
            if (errors?.length) {
              showStudioErrorSnack(errors.map((entry) => entry.message).join(' '));
            }
            resolve((result?.items as RecycleBinItem[] | undefined) ?? []);
          },
          error(err) {
            reject(err);
          }
        });
      });
      notifyContentTreeMoves(binnedItems);
      notifyRecycleBinUpdated();
    } catch (e) {
      console.error(e);
      showStudioErrorSnack(formatMessage(messages.binFailed, { count: paths.length }));
    } finally {
      setBinning(false);
      setConfirmCurrentOpen(false);
      setSelectOpen(false);
      setConfirmSelectPaths(null);
    }
  };

  const handleBinCurrentPage = () => {
    setMenuAnchor(null);
    if (!contentPath) {
      showStudioErrorSnack(formatMessage(messages.noPreviewPage));
      return;
    }
    setConfirmCurrentOpen(true);
  };

  const handleSelectItems = () => {
    setMenuAnchor(null);
    setSelectOpen(true);
  };

  const handleOpenRecycleBin = () => {
    setMenuAnchor(null);
    openRecycleBinDialog(dispatch, title, siteId ?? undefined);
  };

  if (checkingAccess || !allowed) {
    return null;
  }

  return (
    <>
      <Tooltip title={title}>
        <span>
          <IconButton
            aria-label={title}
            size="large"
            disabled={binning}
            {...props}
            onClick={(event) => setMenuAnchor(event.currentTarget)}
          >
            {binning ? <CircularProgress size={22} color="inherit" /> : <DeleteOutlineRoundedIcon />}
          </IconButton>
        </span>
      </Tooltip>

      <Menu
        anchorEl={menuAnchor}
        open={Boolean(menuAnchor)}
        onClose={() => setMenuAnchor(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <MenuItem onClick={handleBinCurrentPage} disabled={!contentPath || binning}>
          <ListItemText
            primary={formatMessage(messages.binCurrentPage)}
            secondary={contentPath ? contentPath : formatMessage(messages.noPreviewContent)}
          />
        </MenuItem>
        <MenuItem onClick={handleSelectItems} disabled={binning}>
          <ListItemText primary={formatMessage(messages.selectItems)} />
        </MenuItem>
        <MenuItem onClick={handleOpenRecycleBin} disabled={binning}>
          <ListItemText primary={formatMessage(messages.openRecycleBin)} />
        </MenuItem>
      </Menu>

      <Dialog open={confirmCurrentOpen} onClose={() => setConfirmCurrentOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>{formatMessage(messages.confirmCurrentTitle)}</DialogTitle>
        <DialogContent>
          <DialogContentText>
            {formatMessage(messages.confirmCurrentText, {
              path: contentPath ?? '',
              strong: (chunks) => <strong>{chunks}</strong>
            })}
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setConfirmCurrentOpen(false)} disabled={binning}>
            {formatMessage(commonMessages.cancel)}
          </Button>
          <Button
            variant="contained"
            color="error"
            onClick={() => contentPath && void runBinPaths([contentPath])}
            disabled={binning || !contentPath}
          >
            {formatMessage(messages.moveToRecycleBin)}
          </Button>
        </DialogActions>
      </Dialog>

      <RecycleBinSelectDialog
        open={selectOpen}
        onClose={() => setSelectOpen(false)}
        onConfirm={(paths) => setConfirmSelectPaths(paths)}
      />

      <Dialog
        open={Boolean(confirmSelectPaths?.length)}
        onClose={() => setConfirmSelectPaths(null)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>
          {formatMessage(messages.confirmSelectedTitle, { count: confirmSelectPaths?.length ?? 0 })}
        </DialogTitle>
        <DialogContent>
          <DialogContentText>{formatMessage(messages.confirmSelectedText)}</DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setConfirmSelectPaths(null)} disabled={binning}>
            {formatMessage(commonMessages.cancel)}
          </Button>
          <Button
            variant="contained"
            color="error"
            onClick={() => confirmSelectPaths && void runBinPaths(confirmSelectPaths)}
            disabled={binning}
          >
            {formatMessage(messages.moveToRecycleBin)}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}

export default RecycleBinToolbarButton;
