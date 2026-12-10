import * as React from 'react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Button,
  Checkbox,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  ListItemButton,
  ListItemText,
  Stack,
  TextField,
  Typography
} from '@mui/material';
import RefreshRoundedIcon from '@mui/icons-material/RefreshRounded';
import DashletCard from '@craftercms/studio-ui/components/DashletCard';
import ActionsBar from '@craftercms/studio-ui/components/ActionsBar';
import ItemDisplay from '@craftercms/studio-ui/components/ItemDisplay';
import LoadingIconButton from '@craftercms/studio-ui/components/LoadingIconButton';
import useActiveSiteId from '@craftercms/studio-ui/hooks/useActiveSiteId';
import { createItemStateMap } from '@craftercms/studio-ui/utils/content';
import palette from '@craftercms/studio-ui/styles/palette';
import { defineMessages, useIntl } from 'react-intl';

import {
  CreatePackagesResult,
  UnpublishedWorkItem,
  UnpublishedWorkPage,
  createPackagesFromSelection,
  fetchUnpublishedWork
} from '../../api/packageBuilderApi';
import { commonMessages } from '../../i18n/commonMessages';
import useDashletFilterState from '../../hooks/useDashletFilterState';
import useStudioItemPreview from '../../hooks/useStudioItemPreview';
import { formatDateTime } from '../../utils/dateTimeFormatting';
import { showStudioSuccessSnack } from '../../utils/showStudioErrorSnack';
import {
  buildCreateResultMessage,
  countSelectedOnPage,
  toLocalDateIso,
  toggleSelectedPath,
  toggleSelectedPaths
} from '../../utils/packageBuilderSelection';
import {
  DashletEmptyMessage,
  DashletFilter,
  DashletItemOptions,
  DashletItemsSkeleton,
  DashletList,
  DashletListItemIcon,
  DashletPager
} from './dashletCommons';

const DEFAULT_PAGE_SIZE = 50;

const messages = defineMessages({
  title: {
    id: 'org.rd.plugin.crafterwf.myUnpublishedWorkDashlet.title',
    defaultMessage: 'My unpublished content'
  },
  createPackage: {
    id: 'org.rd.plugin.crafterwf.myUnpublishedWorkDashlet.createPackage',
    defaultMessage: 'Create package'
  },
  clearSelected: {
    id: 'org.rd.plugin.crafterwf.myUnpublishedWorkDashlet.clearSelected',
    defaultMessage: 'Clear {count} selected'
  },
  noMatchingWorkflow: {
    id: 'org.rd.plugin.crafterwf.myUnpublishedWorkDashlet.noMatchingWorkflow',
    defaultMessage: 'None of the selected content matches a configured workflow.'
  },
  createFailed: {
    id: 'org.rd.plugin.crafterwf.myUnpublishedWorkDashlet.createFailed',
    defaultMessage: 'Could not create the package.'
  },
  loadFailed: {
    id: 'org.rd.plugin.crafterwf.myUnpublishedWorkDashlet.loadFailed',
    defaultMessage: 'Unable to load your unpublished content.'
  },
  notConfigured: {
    id: 'org.rd.plugin.crafterwf.myUnpublishedWorkDashlet.notConfigured',
    defaultMessage: 'Package builder is not configured.'
  },
  empty: {
    id: 'org.rd.plugin.crafterwf.myUnpublishedWorkDashlet.empty',
    defaultMessage: 'You have no unpublished content to package.'
  },
  selectItem: {
    id: 'org.rd.plugin.crafterwf.myUnpublishedWorkDashlet.selectItem',
    defaultMessage: 'Select {item}'
  },
  editedOn: {
    id: 'org.rd.plugin.crafterwf.myUnpublishedWorkDashlet.editedOn',
    defaultMessage: 'Edited on {date}'
  },
  newPackage: {
    id: 'org.rd.plugin.crafterwf.myUnpublishedWorkDashlet.newPackage',
    defaultMessage: 'New package'
  },
  creating: {
    id: 'org.rd.plugin.crafterwf.myUnpublishedWorkDashlet.creating',
    defaultMessage: 'Creating…'
  },
  create: {
    id: 'org.rd.plugin.crafterwf.myUnpublishedWorkDashlet.create',
    defaultMessage: 'Create'
  }
});

/** Studio types its item display against its own item models, at runtime it only reads the fields set below. */
type ItemDisplayItem = React.ComponentProps<typeof ItemDisplay>['item'];

/**
 * Casts a listing entry to the shape Studio's item display is typed against.
 *
 * The display reads the publication state through `stateMap` rather than through the raw bitmask, so the map is
 * derived here with Studio's own helper and the entry is passed on otherwise untouched.
 *
 * @param entry the listing entry.
 * @return the entry as an item Studio can display.
 */
function toDisplayItem(entry: UnpublishedWorkItem): ItemDisplayItem {
  return { ...entry, stateMap: createItemStateMap(entry.state ?? 0) } as unknown as ItemDisplayItem;
}

/** The props Studio passes to every dashlet of its dashboard. */
export interface MyUnpublishedWorkDashletProps {
  contentHeight?: number;
  borderLeftColor?: string;
  onMinimize?(): void;
}

/**
 * Dashboard dashlet listing the editor's own unpublished content, with a selection that survives paging and
 * packages it in one step.
 *
 * @param props the props Studio passes to a dashlet, see {@link MyUnpublishedWorkDashletProps}.
 *
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
const MyUnpublishedWorkDashlet = (props: MyUnpublishedWorkDashletProps) => {
  const { borderLeftColor = palette.blue.tint } = props;
  const { formatMessage } = useIntl();
  const siteId = useActiveSiteId();
  const { previewItem } = useStudioItemPreview();
  const filterState = useDashletFilterState('myUnpublishedWorkDashlet');
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);
  const [data, setData] = useState<UnpublishedWorkPage | null>(null);
  const [loading, setLoading] = useState(true);
  const [showSkeleton, setShowSkeleton] = useState(true);
  const [loadFailed, setLoadFailed] = useState(false);
  const [selectedPaths, setSelectedPaths] = useState<string[]>([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [creating, setCreating] = useState(false);
  const [createError, setCreateError] = useState<string | null>(null);

  const loadPage = useCallback(
    (targetPage: number, targetPageSize: number, targetTypes: string[], backgroundRefresh = false) => {
      if (!siteId) {
        return;
      }
      setLoading(true);
      setShowSkeleton(!backgroundRefresh);
      fetchUnpublishedWork(siteId, targetPage + 1, targetPageSize, targetTypes).subscribe({
        next(response) {
          setData(response.response.result as UnpublishedWorkPage);
          setLoadFailed(false);
          setLoading(false);
        },
        error() {
          setData(null);
          setLoadFailed(true);
          setLoading(false);
        }
      });
    },
    [siteId]
  );

  useEffect(() => {
    loadPage(page, pageSize, filterState.selectedTypes);
  }, [loadPage, page, pageSize, filterState.selectedTypes]);

  const entries = data?.entries ?? [];
  const pagePaths = useMemo(() => entries.map((entry) => entry.path), [entries]);
  const selectedOnPage = countSelectedOnPage(selectedPaths, pagePaths);
  const isAllOnPageSelected = entries.length > 0 && selectedOnPage === entries.length;
  const isIndeterminate = selectedOnPage > 0 && !isAllOnPageSelected;
  const totalPages = data?.totalPages ?? 0;

  const toggleEntry = (path: string, checked: boolean) => {
    setSelectedPaths((paths) => toggleSelectedPath(paths, path, checked));
  };

  const onFilterChange = (event: React.MouseEvent, key: string) => {
    // A narrower listing has fewer pages, so the page in view may not exist under the new filter.
    setPage(0);
    filterState.onChange(event, key);
  };

  const toggleAllOnPage = (checked: boolean) => {
    setSelectedPaths((paths) => toggleSelectedPaths(paths, pagePaths, checked));
  };

  // Studio's dashlets carry the selection count in the clear action rather than in a label of their own.
  const actionsBarOptions =
    selectedPaths.length === 0
      ? []
      : [
          { id: 'createPackage', label: formatMessage(messages.createPackage) },
          { id: 'clear', label: formatMessage(messages.clearSelected, { count: selectedPaths.length }) }
        ];

  const onOptionClicked = (option: string) => {
    if (option === 'clear') {
      setSelectedPaths([]);
      return;
    }
    setCreateError(null);
    setDialogOpen(true);
  };

  const handleCreate = () => {
    if (!siteId) {
      return;
    }
    setCreating(true);
    setCreateError(null);
    createPackagesFromSelection(siteId, title, description, selectedPaths, toLocalDateIso(new Date())).subscribe({
      next(response) {
        const result = response.response.result as CreatePackagesResult;
        const skipped = result.skippedPaths ?? [];
        const created = result.packages?.length ?? 0;
        setCreating(false);
        if (created === 0) {
          // The call succeeded but nothing was packaged: no selected path matches a configured workflow.
          setCreateError(formatMessage(messages.noMatchingWorkflow));
          return;
        }
        setDialogOpen(false);
        setTitle('');
        setDescription('');
        // What was packaged drops out of the list, so leaving the skipped paths ticked names them without listing.
        setSelectedPaths(skipped);
        showStudioSuccessSnack(buildCreateResultMessage(created, skipped.length, formatMessage));
        loadPage(page, pageSize, filterState.selectedTypes, true);
      },
      error() {
        setCreating(false);
        setCreateError(formatMessage(messages.createFailed));
      }
    });
  };

  const renderBody = () => {
    if (loading && showSkeleton) {
      return <DashletItemsSkeleton numOfItems={3} showCheckbox />;
    }
    if (loadFailed) {
      return <DashletEmptyMessage>{formatMessage(messages.loadFailed)}</DashletEmptyMessage>;
    }
    if (data && !data.configured) {
      return <DashletEmptyMessage>{formatMessage(messages.notConfigured)}</DashletEmptyMessage>;
    }
    if (!entries.length) {
      return <DashletEmptyMessage>{formatMessage(messages.empty)}</DashletEmptyMessage>;
    }
    return (
      <DashletList sx={{ pb: 0 }}>
        {entries.map((entry) => (
          <ListItemButton
            key={entry.path}
            onClick={() => toggleEntry(entry.path, !selectedPaths.includes(entry.path))}
            sx={{ pt: 0, pb: 0 }}
          >
            <DashletListItemIcon>
              <Checkbox
                edge="start"
                checked={selectedPaths.includes(entry.path)}
                onChange={(event, checked) => toggleEntry(entry.path, checked)}
                inputProps={{ 'aria-label': formatMessage(messages.selectItem, { item: entry.label || entry.path }) }}
              />
            </DashletListItemIcon>
            <ListItemText
              primary={
                <ItemDisplay
                  item={toDisplayItem(entry)}
                  titleDisplayProp="path"
                  showPublishingTarget={false}
                  onClick={(event) => {
                    event.stopPropagation();
                    previewItem(entry);
                  }}
                />
              }
              secondary={
                <Typography color="text.secondary" variant="body2">
                  {formatMessage(messages.editedOn, { date: formatDateTime(entry.lastModifiedOn) })}
                </Typography>
              }
            />
            <DashletItemOptions path={entry.path} />
          </ListItemButton>
        ))}
      </DashletList>
    );
  };

  return (
    <>
      <DashletCard
        {...props}
        borderLeftColor={borderLeftColor}
        title={formatMessage(messages.title)}
        headerAction={
          <LoadingIconButton
            onClick={() => loadPage(page, pageSize, filterState.selectedTypes, true)}
            loading={loading}
          >
            <RefreshRoundedIcon />
          </LoadingIconButton>
        }
        sxs={{ actionsBar: { padding: 0 }, content: { padding: 0 }, footer: { justifyContent: 'space-between' } }}
        actionsBar={
          <ActionsBar
            disabled={loading}
            isChecked={isAllOnPageSelected}
            isIndeterminate={isIndeterminate}
            onCheckboxChange={(event, checked) => toggleAllOnPage(checked)}
            onOptionClicked={onOptionClicked}
            options={actionsBarOptions}
            noSelectionContent={<DashletFilter selectedKeys={filterState.selectedKeys} onChange={onFilterChange} />}
            buttonProps={{ size: 'small' }}
            sxs={{
              root: { flexGrow: 1 },
              container: { bgcolor: selectedOnPage > 0 ? 'action.selected' : undefined },
              checkbox: { padding: '5px', borderRadius: 0 },
              button: { minWidth: 50 }
            }}
          />
        }
        footer={
          entries.length > 0 ? (
            <DashletPager
              totalPages={totalPages}
              totalItems={data?.total ?? 0}
              currentPage={page}
              rowsPerPage={pageSize}
              onPagePickerChange={(nextPage) => setPage(nextPage)}
              onPageChange={(nextPage) => setPage(nextPage)}
              onRowsPerPageChange={(nextPageSize) => {
                setPage(0);
                setPageSize(nextPageSize);
              }}
            />
          ) : null
        }
      >
        {renderBody()}
      </DashletCard>

      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle>{formatMessage(messages.newPackage)}</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1 }}>
            <TextField
              autoFocus
              fullWidth
              label={formatMessage(commonMessages.title)}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <TextField
              fullWidth
              multiline
              minRows={2}
              label={formatMessage(commonMessages.description)}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
            {createError && (
              <Typography variant="body2" color="error">
                {createError}
              </Typography>
            )}
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialogOpen(false)} disabled={creating}>
            {formatMessage(commonMessages.cancel)}
          </Button>
          <Button onClick={handleCreate} disabled={creating}>
            {formatMessage(creating ? messages.creating : messages.create)}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default MyUnpublishedWorkDashlet;
