import * as React from 'react';
import { useCallback, useEffect, useState } from 'react';

import ClearRoundedIcon from '@mui/icons-material/ClearRounded';
import DeleteForeverRoundedIcon from '@mui/icons-material/DeleteForeverRounded';
import DeleteOutlineRoundedIcon from '@mui/icons-material/DeleteOutlineRounded';
import PreviewRoundedIcon from '@mui/icons-material/PreviewRounded';
import RestoreFromTrashRoundedIcon from '@mui/icons-material/RestoreFromTrashRounded';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import {
  Box,
  Button,
  Chip,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Divider,
  FormControl,
  IconButton,
  InputAdornment,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TableSortLabel,
  Tooltip,
  Typography
} from '@mui/material';
import useActiveSiteId from '@craftercms/studio-ui/hooks/useActiveSiteId';
import { useDispatch } from 'react-redux';
import { defineMessages, MessageDescriptor, useIntl } from 'react-intl';

import useStudioItemPreview from '../../hooks/useStudioItemPreview';
import { commonMessages } from '../../i18n/commonMessages';
import {
  checkRecycleBinRestore,
  listRecycleBinItems,
  notifyRecycleBinUpdated,
  purgeRecycleBinItem,
  RECYCLE_BIN_UPDATED_EVENT,
  RecycleBinItem,
  RecycleBinListResult,
  RecycleBinSortField,
  RecycleBinSortOrder,
  restoreRecycleBinItem
} from '../../api/recycleBinApi';
import {
  displayRecycleBinName,
  formatRecycleBinUserDate,
  formatSandboxStateLabel
} from '../../utils/recycleBinDisplay';
import { emitStudioDeleteContentEvent, emitStudioMoveContentEvent } from '../../utils/studioContentEvents';
import { showStudioErrorSnack } from '../../utils/showStudioErrorSnack';

const PAGE_SIZE_OPTIONS = [5, 10, 25, 50];
const FILTER_DEBOUNCE_MS = 300;

const messages = defineMessages({
  columnName: {
    id: 'de.xima.craftercms.plugin.crafterwf.recycleBinDialog.columnName',
    defaultMessage: 'Name'
  },
  columnCreated: {
    id: 'de.xima.craftercms.plugin.crafterwf.recycleBinDialog.columnCreated',
    defaultMessage: 'Created'
  },
  columnLastModified: {
    id: 'de.xima.craftercms.plugin.crafterwf.recycleBinDialog.columnLastModified',
    defaultMessage: 'Last modified'
  },
  columnBinned: {
    id: 'de.xima.craftercms.plugin.crafterwf.recycleBinDialog.columnBinned',
    defaultMessage: 'Binned'
  },
  columnLastState: {
    id: 'de.xima.craftercms.plugin.crafterwf.recycleBinDialog.columnLastState',
    defaultMessage: 'Last state'
  },
  columnActions: {
    id: 'de.xima.craftercms.plugin.crafterwf.recycleBinDialog.columnActions',
    defaultMessage: 'Actions'
  },
  loadFailed: {
    id: 'de.xima.craftercms.plugin.crafterwf.recycleBinDialog.loadFailed',
    defaultMessage: 'Unable to load recycle bin.'
  },
  restoreFailed: {
    id: 'de.xima.craftercms.plugin.crafterwf.recycleBinDialog.restoreFailed',
    defaultMessage: 'Unable to restore item. Check permissions and try again.'
  },
  purgeFailed: {
    id: 'de.xima.craftercms.plugin.crafterwf.recycleBinDialog.purgeFailed',
    defaultMessage: 'Unable to permanently delete item. Check permissions and try again.'
  },
  checkRestoreFailed: {
    id: 'de.xima.craftercms.plugin.crafterwf.recycleBinDialog.checkRestoreFailed',
    defaultMessage: 'Unable to check restore path.'
  },
  heading: {
    id: 'de.xima.craftercms.plugin.crafterwf.recycleBinDialog.heading',
    defaultMessage: 'Recycle bin'
  },
  subheading: {
    id: 'de.xima.craftercms.plugin.crafterwf.recycleBinDialog.subheading',
    defaultMessage: 'Review metadata, preview binned content, restore, or permanently delete.'
  },
  itemCount: {
    id: 'de.xima.craftercms.plugin.crafterwf.recycleBinDialog.itemCount',
    defaultMessage: '{count, plural, one {# item} other {# items}}'
  },
  filterPlaceholder: {
    id: 'de.xima.craftercms.plugin.crafterwf.recycleBinDialog.filterPlaceholder',
    defaultMessage: 'Filter by name, path, user, state, or date…'
  },
  clearFilter: {
    id: 'de.xima.craftercms.plugin.crafterwf.recycleBinDialog.clearFilter',
    defaultMessage: 'Clear filter'
  },
  sortBy: {
    id: 'de.xima.craftercms.plugin.crafterwf.recycleBinDialog.sortBy',
    defaultMessage: 'Sort by'
  },
  order: {
    id: 'de.xima.craftercms.plugin.crafterwf.recycleBinDialog.order',
    defaultMessage: 'Order'
  },
  newestFirst: {
    id: 'de.xima.craftercms.plugin.crafterwf.recycleBinDialog.newestFirst',
    defaultMessage: 'Newest first'
  },
  oldestFirst: {
    id: 'de.xima.craftercms.plugin.crafterwf.recycleBinDialog.oldestFirst',
    defaultMessage: 'Oldest first'
  },
  noMatches: {
    id: 'de.xima.craftercms.plugin.crafterwf.recycleBinDialog.noMatches',
    defaultMessage: 'No items match your filter'
  },
  empty: {
    id: 'de.xima.craftercms.plugin.crafterwf.recycleBinDialog.empty',
    defaultMessage: 'The recycle bin is empty'
  },
  previewTooltip: {
    id: 'de.xima.craftercms.plugin.crafterwf.recycleBinDialog.previewTooltip',
    defaultMessage: 'Preview in Studio'
  },
  previewAriaLabel: {
    id: 'de.xima.craftercms.plugin.crafterwf.recycleBinDialog.previewAriaLabel',
    defaultMessage: 'Preview {name}'
  },
  restoreTooltip: {
    id: 'de.xima.craftercms.plugin.crafterwf.recycleBinDialog.restoreTooltip',
    defaultMessage: 'Restore to original path'
  },
  restoreAriaLabel: {
    id: 'de.xima.craftercms.plugin.crafterwf.recycleBinDialog.restoreAriaLabel',
    defaultMessage: 'Restore {name}'
  },
  purgeTooltip: {
    id: 'de.xima.craftercms.plugin.crafterwf.recycleBinDialog.purgeTooltip',
    defaultMessage: 'Delete permanently'
  },
  purgeAriaLabel: {
    id: 'de.xima.craftercms.plugin.crafterwf.recycleBinDialog.purgeAriaLabel',
    defaultMessage: 'Delete permanently {name}'
  },
  collisionTitle: {
    id: 'de.xima.craftercms.plugin.crafterwf.recycleBinDialog.collisionTitle',
    defaultMessage: 'Path already exists'
  },
  collisionText: {
    id: 'de.xima.craftercms.plugin.crafterwf.recycleBinDialog.collisionText',
    defaultMessage: 'Restoring <strong>{name}</strong> will move content back to:'
  },
  collisionWarning: {
    id: 'de.xima.craftercms.plugin.crafterwf.recycleBinDialog.collisionWarning',
    defaultMessage:
      'That path already exists in the sandbox. Confirm only if you intend to overwrite or merge with the existing item.'
  },
  restoreAnyway: {
    id: 'de.xima.craftercms.plugin.crafterwf.recycleBinDialog.restoreAnyway',
    defaultMessage: 'Restore anyway'
  },
  purgeTitle: {
    id: 'de.xima.craftercms.plugin.crafterwf.recycleBinDialog.purgeTitle',
    defaultMessage: 'Delete permanently?'
  },
  purgeQuestion: {
    id: 'de.xima.craftercms.plugin.crafterwf.recycleBinDialog.purgeQuestion',
    defaultMessage: 'Permanently delete <strong>{name}</strong>?'
  },
  purgeWarning: {
    id: 'de.xima.craftercms.plugin.crafterwf.recycleBinDialog.purgeWarning',
    defaultMessage:
      'This cannot be undone. The sandbox content will be removed and the recycle bin record will be marked purged.'
  },
  purgeConfirm: {
    id: 'de.xima.craftercms.plugin.crafterwf.recycleBinDialog.purgeConfirm',
    defaultMessage: 'Delete permanently'
  }
});

const SORT_COLUMNS: Array<{ id: RecycleBinSortField; label: MessageDescriptor }> = [
  { id: 'internalName', label: messages.columnName },
  { id: 'originalCreatedOn', label: messages.columnCreated },
  { id: 'originalModifiedOn', label: messages.columnLastModified },
  { id: 'binnedOn', label: messages.columnBinned }
];

function MetadataCell({ username, date }: { username?: string | null; date?: string | null }) {
  return (
    <Typography variant="caption" component="div" sx={{ whiteSpace: 'nowrap' }}>
      {formatRecycleBinUserDate(username, date)}
    </Typography>
  );
}

/**
 * Content widget for Studio's SHOW_WIDGET_DIALOG shell.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
const RecycleBinDialog = () => {
  const dispatch = useDispatch();
  const siteId = useActiveSiteId();
  const { previewPath } = useStudioItemPreview();
  const { formatMessage } = useIntl();

  const [items, setItems] = useState<RecycleBinItem[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const [sortBy, setSortBy] = useState<RecycleBinSortField>('binnedOn');
  const [sortOrder, setSortOrder] = useState<RecycleBinSortOrder>('desc');
  const [filterInput, setFilterInput] = useState('');
  const [filterQuery, setFilterQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [busyAction, setBusyAction] = useState<'restore' | 'purge' | null>(null);
  const [collisionDialog, setCollisionDialog] = useState<{
    item: RecycleBinItem;
    originalPath: string;
  } | null>(null);
  const [purgeDialog, setPurgeDialog] = useState<RecycleBinItem | null>(null);

  const refresh = useCallback(() => {
    if (!siteId) {
      setItems([]);
      setTotal(0);
      return;
    }
    setLoading(true);
    setError(null);
    listRecycleBinItems(siteId, {
      page: page + 1,
      pageSize,
      sortBy,
      sortOrder,
      q: filterQuery
    }).subscribe({
      next(response) {
        const result = response.response?.result as RecycleBinListResult | undefined;
        setItems(result?.items ?? []);
        setTotal(result?.total ?? 0);
        setLoading(false);
      },
      error(e) {
        console.error(e);
        setError(formatMessage(messages.loadFailed));
        setItems([]);
        setTotal(0);
        setLoading(false);
      }
    });
  }, [filterQuery, formatMessage, page, pageSize, siteId, sortBy, sortOrder]);

  useEffect(() => {
    const handle = window.setTimeout(() => setFilterQuery(filterInput.trim()), FILTER_DEBOUNCE_MS);
    return () => window.clearTimeout(handle);
  }, [filterInput]);

  useEffect(() => {
    refresh();
    const handleUpdated = () => refresh();
    window.addEventListener(RECYCLE_BIN_UPDATED_EVENT, handleUpdated);
    return () => window.removeEventListener(RECYCLE_BIN_UPDATED_EVENT, handleUpdated);
  }, [refresh]);

  const handleSort = (field: RecycleBinSortField) => {
    if (sortBy === field) {
      setSortOrder((current) => (current === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortBy(field);
      setSortOrder('desc');
    }
    setPage(0);
  };

  const performRestore = async (item: RecycleBinItem, confirmCollision: boolean) => {
    if (!siteId) {
      return;
    }
    setBusyId(item.id);
    setBusyAction('restore');
    try {
      await new Promise<void>((resolve, reject) => {
        restoreRecycleBinItem(siteId, item.id, confirmCollision).subscribe({
          next(response) {
            const restored = response.response?.result?.item as RecycleBinItem | undefined;
            if (restored?.binPath && restored?.originalPath) {
              emitStudioMoveContentEvent(dispatch, siteId, restored.binPath, restored.originalPath);
            } else if (item.binPath && item.originalPath) {
              emitStudioMoveContentEvent(dispatch, siteId, item.binPath, item.originalPath);
            }
            resolve();
          },
          error(err) {
            reject(err);
          }
        });
      });
      notifyRecycleBinUpdated();
    } catch (e) {
      console.error(e);
      showStudioErrorSnack(formatMessage(messages.restoreFailed));
    } finally {
      setBusyId(null);
      setBusyAction(null);
      setCollisionDialog(null);
    }
  };

  const performPurge = async (item: RecycleBinItem) => {
    if (!siteId) {
      return;
    }
    setBusyId(item.id);
    setBusyAction('purge');
    try {
      await new Promise<void>((resolve, reject) => {
        purgeRecycleBinItem(siteId, item.id).subscribe({
          next() {
            emitStudioDeleteContentEvent(dispatch, siteId, item.binPath);
            resolve();
          },
          error(err) {
            reject(err);
          }
        });
      });
      notifyRecycleBinUpdated();
    } catch (e) {
      console.error(e);
      showStudioErrorSnack(formatMessage(messages.purgeFailed));
    } finally {
      setBusyId(null);
      setBusyAction(null);
      setPurgeDialog(null);
    }
  };

  const handleRestoreClick = (item: RecycleBinItem) => {
    if (!siteId) {
      return;
    }
    checkRecycleBinRestore(siteId, item.id).subscribe({
      next(response) {
        const result = response.response?.result;
        if (result?.collision) {
          setCollisionDialog({
            item,
            originalPath: result.originalPath ?? item.originalPath
          });
          return;
        }
        void performRestore(item, false);
      },
      error(e) {
        console.error(e);
        showStudioErrorSnack(formatMessage(messages.checkRestoreFailed));
      }
    });
  };

  const handlePreview = (item: RecycleBinItem) => {
    previewPath(item.binPath, displayRecycleBinName(item));
  };

  return (
    <Box
      sx={(theme) => ({
        width: '100%',
        minWidth: 0,
        minHeight: 0,
        flex: 1,
        boxSizing: 'border-box',
        px: theme.spacing(2.5),
        py: theme.spacing(2),
        height: '100%',
        display: 'flex',
        flexDirection: 'column'
      })}
    >
      <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 2, flexShrink: 0 }}>
        <Box
          sx={(theme) => ({
            width: 40,
            height: 40,
            borderRadius: 2,
            display: 'grid',
            placeItems: 'center',
            bgcolor: theme.palette.error.main,
            color: theme.palette.error.contrastText
          })}
        >
          <DeleteOutlineRoundedIcon fontSize="small" />
        </Box>
        <Box sx={{ minWidth: 0, flex: 1 }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 600, lineHeight: 1.3 }}>
            {formatMessage(messages.heading)}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {formatMessage(messages.subheading)}
          </Typography>
        </Box>
        {!loading ? <Chip size="small" label={formatMessage(messages.itemCount, { count: total })} /> : null}
      </Stack>

      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={1.5}
        sx={{ mb: 1.5, flexShrink: 0 }}
        alignItems={{ sm: 'center' }}
      >
        <TextField
          size="small"
          placeholder={formatMessage(messages.filterPlaceholder)}
          value={filterInput}
          onChange={(event) => {
            setFilterInput(event.target.value);
            setPage(0);
          }}
          sx={{ flex: 1, minWidth: 220 }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchRoundedIcon fontSize="small" color="action" />
              </InputAdornment>
            ),
            endAdornment: filterInput ? (
              <InputAdornment position="end">
                <IconButton
                  size="small"
                  aria-label={formatMessage(messages.clearFilter)}
                  onClick={() => setFilterInput('')}
                  edge="end"
                >
                  <ClearRoundedIcon fontSize="small" />
                </IconButton>
              </InputAdornment>
            ) : null
          }}
        />
        <FormControl size="small" sx={{ minWidth: 180 }}>
          <InputLabel id="crafterwf-recycle-bin-sort-label">{formatMessage(messages.sortBy)}</InputLabel>
          <Select
            labelId="crafterwf-recycle-bin-sort-label"
            label={formatMessage(messages.sortBy)}
            value={sortBy}
            onChange={(event) => {
              setSortBy(event.target.value as RecycleBinSortField);
              setPage(0);
            }}
          >
            {SORT_COLUMNS.map((column) => (
              <MenuItem key={column.id} value={column.id}>
                {formatMessage(column.label)}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <FormControl size="small" sx={{ minWidth: 140 }}>
          <InputLabel id="crafterwf-recycle-bin-order-label">{formatMessage(messages.order)}</InputLabel>
          <Select
            labelId="crafterwf-recycle-bin-order-label"
            label={formatMessage(messages.order)}
            value={sortOrder}
            onChange={(event) => {
              setSortOrder(event.target.value as RecycleBinSortOrder);
              setPage(0);
            }}
          >
            <MenuItem value="desc">{formatMessage(messages.newestFirst)}</MenuItem>
            <MenuItem value="asc">{formatMessage(messages.oldestFirst)}</MenuItem>
          </Select>
        </FormControl>
      </Stack>

      <Divider sx={{ mb: 1.5, flexShrink: 0 }} />

      <TableContainer sx={{ flex: 1, minHeight: 0 }}>
        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', py: 6 }}>
            <CircularProgress size={32} />
          </Box>
        ) : null}

        {error ? (
          <Typography color="error" variant="body2" sx={{ py: 2 }}>
            {error}
          </Typography>
        ) : null}

        {!loading && !error && items.length === 0 ? (
          <Stack spacing={1} alignItems="center" sx={{ py: 6, px: 2, textAlign: 'center' }}>
            <DeleteOutlineRoundedIcon sx={{ fontSize: 48, color: 'text.disabled', opacity: 0.5 }} />
            <Typography variant="subtitle1" color="text.secondary">
              {formatMessage(filterQuery ? messages.noMatches : messages.empty)}
            </Typography>
            {filterQuery ? (
              <Button size="small" onClick={() => setFilterInput('')}>
                {formatMessage(messages.clearFilter)}
              </Button>
            ) : null}
          </Stack>
        ) : null}

        {!loading && items.length > 0 ? (
          <Table size="small" stickyHeader>
            <TableHead>
              <TableRow>
                {SORT_COLUMNS.map((column) => (
                  <TableCell key={column.id} sortDirection={sortBy === column.id ? sortOrder : false}>
                    <TableSortLabel
                      active={sortBy === column.id}
                      direction={sortBy === column.id ? sortOrder : 'asc'}
                      onClick={() => handleSort(column.id)}
                    >
                      {formatMessage(column.label)}
                    </TableSortLabel>
                  </TableCell>
                ))}
                <TableCell>{formatMessage(messages.columnLastState)}</TableCell>
                <TableCell align="right">{formatMessage(messages.columnActions)}</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {items.map((item) => {
                const isBusy = busyId === item.id;
                return (
                  <TableRow key={item.id} hover>
                    <TableCell sx={{ minWidth: 160 }}>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {displayRecycleBinName(item)}
                      </Typography>
                      <Typography
                        variant="caption"
                        component="div"
                        sx={{ fontFamily: 'monospace', wordBreak: 'break-all', color: 'text.secondary' }}
                      >
                        {item.originalPath}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <MetadataCell username={item.originalCreatedBy} date={item.originalCreatedOn} />
                    </TableCell>
                    <TableCell>
                      <MetadataCell username={item.originalLastModifier} date={item.originalModifiedOn} />
                    </TableCell>
                    <TableCell>
                      <MetadataCell username={item.binnedByUsername} date={item.binnedOn} />
                    </TableCell>
                    <TableCell>
                      <Chip
                        size="small"
                        variant="outlined"
                        label={formatSandboxStateLabel(item.originalSandboxState, formatMessage)}
                      />
                    </TableCell>
                    <TableCell align="right" sx={{ whiteSpace: 'nowrap' }}>
                      <Tooltip title={formatMessage(messages.previewTooltip)}>
                        <span>
                          <IconButton
                            size="small"
                            aria-label={formatMessage(messages.previewAriaLabel, { name: displayRecycleBinName(item) })}
                            onClick={() => handlePreview(item)}
                            disabled={isBusy}
                          >
                            <PreviewRoundedIcon fontSize="small" />
                          </IconButton>
                        </span>
                      </Tooltip>
                      <Tooltip title={formatMessage(messages.restoreTooltip)}>
                        <span>
                          <IconButton
                            size="small"
                            color="primary"
                            aria-label={formatMessage(messages.restoreAriaLabel, { name: displayRecycleBinName(item) })}
                            onClick={() => handleRestoreClick(item)}
                            disabled={isBusy}
                          >
                            {isBusy && busyAction === 'restore' ? (
                              <CircularProgress size={18} color="inherit" />
                            ) : (
                              <RestoreFromTrashRoundedIcon fontSize="small" />
                            )}
                          </IconButton>
                        </span>
                      </Tooltip>
                      <Tooltip title={formatMessage(messages.purgeTooltip)}>
                        <span>
                          <IconButton
                            size="small"
                            color="error"
                            aria-label={formatMessage(messages.purgeAriaLabel, { name: displayRecycleBinName(item) })}
                            onClick={() => setPurgeDialog(item)}
                            disabled={isBusy}
                          >
                            {isBusy && busyAction === 'purge' ? (
                              <CircularProgress size={18} color="inherit" />
                            ) : (
                              <DeleteForeverRoundedIcon fontSize="small" />
                            )}
                          </IconButton>
                        </span>
                      </Tooltip>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        ) : null}
      </TableContainer>

      {!loading && total > 0 ? (
        <TablePagination
          component="div"
          count={total}
          page={page}
          onPageChange={(_, nextPage) => setPage(nextPage)}
          rowsPerPage={pageSize}
          onRowsPerPageChange={(event) => {
            setPageSize(parseInt(event.target.value, 10));
            setPage(0);
          }}
          rowsPerPageOptions={PAGE_SIZE_OPTIONS}
          labelRowsPerPage={formatMessage(commonMessages.rowsPerPage)}
          labelDisplayedRows={({ from, to, count }) => formatMessage(commonMessages.displayedRows, { from, to, count })}
          sx={{ flexShrink: 0, borderTop: 1, borderColor: 'divider' }}
        />
      ) : null}

      <Dialog open={Boolean(collisionDialog)} onClose={() => setCollisionDialog(null)} maxWidth="sm" fullWidth>
        <DialogTitle>{formatMessage(messages.collisionTitle)}</DialogTitle>
        <DialogContent>
          <DialogContentText component="div">
            <Stack spacing={1.5}>
              <Typography variant="body2">
                {formatMessage(messages.collisionText, {
                  name: collisionDialog ? displayRecycleBinName(collisionDialog.item) : '',
                  strong: (chunks) => <strong>{chunks}</strong>
                })}
              </Typography>
              <Typography variant="body2" sx={{ fontFamily: 'monospace' }}>
                {collisionDialog?.originalPath}
              </Typography>
              <Typography variant="body2" color="warning.main">
                {formatMessage(messages.collisionWarning)}
              </Typography>
            </Stack>
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setCollisionDialog(null)}>{formatMessage(commonMessages.cancel)}</Button>
          <Button
            variant="contained"
            color="warning"
            onClick={() => collisionDialog && void performRestore(collisionDialog.item, true)}
            disabled={busyId === collisionDialog?.item.id}
          >
            {formatMessage(messages.restoreAnyway)}
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog open={Boolean(purgeDialog)} onClose={() => setPurgeDialog(null)} maxWidth="sm" fullWidth>
        <DialogTitle>{formatMessage(messages.purgeTitle)}</DialogTitle>
        <DialogContent>
          <DialogContentText component="div">
            <Stack spacing={1.5}>
              <Typography variant="body2">
                {formatMessage(messages.purgeQuestion, {
                  name: purgeDialog ? displayRecycleBinName(purgeDialog) : '',
                  strong: (chunks) => <strong>{chunks}</strong>
                })}
              </Typography>
              <Typography variant="body2" sx={{ fontFamily: 'monospace' }}>
                {purgeDialog?.binPath}
              </Typography>
              <Typography variant="body2" color="error">
                {formatMessage(messages.purgeWarning)}
              </Typography>
            </Stack>
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setPurgeDialog(null)}>{formatMessage(commonMessages.cancel)}</Button>
          <Button
            variant="contained"
            color="error"
            onClick={() => purgeDialog && void performPurge(purgeDialog)}
            disabled={busyId === purgeDialog?.id}
          >
            {formatMessage(messages.purgeConfirm)}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default RecycleBinDialog;
