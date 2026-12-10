/**
 * The dashlet building blocks Studio keeps to itself, rebuilt for this plugin.
 *
 * Studio publishes its components to plugins as `window.craftercms.components`, a map holding the default export
 * of every `components/<Name>` folder. The pieces a dashboard row is made of are named exports of
 * `components/DashletCard/dashletCommons`, so the map does not carry them and no import can reach them. They are
 * thin enough to keep here, which also spares the build the MUI sub-path mappings that bundling Studio's own file
 * would need.
 *
 * Anything that does have a map entry, `DashletCard`, `ActionsBar`, `ItemDisplay`, `Pagination`, stays imported
 * from Studio and is deliberately absent here.
 *
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */

import * as React from 'react';
import {
  Box,
  BoxProps,
  Checkbox,
  IconButton,
  IconButtonProps,
  List as MuiList,
  ListItem as MuiListItem,
  ListItemIcon as MuiListItemIcon,
  ListItemIconProps,
  ListItemText,
  ListProps,
  MenuItem,
  Select,
  Skeleton,
  Tooltip,
  Typography
} from '@mui/material';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import MoreVertRoundedIcon from '@mui/icons-material/MoreVertRounded';
import DropDownMenu from '@craftercms/studio-ui/components/DropDownMenuButton';
import Pagination from '@craftercms/studio-ui/components/Pagination';
import { showItemMegaMenu } from '@craftercms/studio-ui/state/actions/dialogs';
import type { FilterSystemTypeGroups } from '@craftercms/studio-ui/models/SystemType';
import { useDispatch } from 'react-redux';
import { defineMessages, MessageDescriptor, useIntl } from 'react-intl';

const messages = defineMessages({
  currentPage: {
    id: 'org.rd.plugin.crafterwf.dashletCommons.currentPage',
    defaultMessage: 'Page {page}'
  },
  goToPage: {
    id: 'org.rd.plugin.crafterwf.dashletCommons.goToPage',
    defaultMessage: 'Go to page {page}'
  },
  options: {
    id: 'org.rd.plugin.crafterwf.dashletCommons.options',
    defaultMessage: 'Options'
  },
  filterGroupAll: {
    id: 'org.rd.plugin.crafterwf.dashletCommons.filterGroupAll',
    defaultMessage: 'All'
  },
  filterGroupItems: {
    id: 'org.rd.plugin.crafterwf.dashletCommons.filterGroupItems',
    defaultMessage: 'Items'
  },
  filterGroupAssets: {
    id: 'org.rd.plugin.crafterwf.dashletCommons.filterGroupAssets',
    defaultMessage: 'Assets'
  },
  showAll: {
    id: 'org.rd.plugin.crafterwf.dashletCommons.showAll',
    defaultMessage: 'Show all'
  },
  filtersActive: {
    id: 'org.rd.plugin.crafterwf.dashletCommons.filtersActive',
    defaultMessage: 'Filters active: {count}'
  }
});

/**
 * The list wrapping a dashlet's rows, without the leading gap MUI adds.
 *
 * @param props the props of MUI's `List`, whose `sx` is merged over the dashlet defaults.
 */
export function DashletList({ sx, ...rest }: ListProps) {
  return <MuiList {...rest} sx={[{ pt: 0 }, ...(Array.isArray(sx) ? sx : [sx])]} />;
}

/**
 * The icon slot of a dashlet row, holding the checkbox flush against the label.
 *
 * @param props the props of MUI's `ListItemIcon`, whose `sx` is merged over the dashlet defaults.
 */
export function DashletListItemIcon({ sx, ...rest }: ListItemIconProps) {
  return <MuiListItemIcon {...rest} sx={[{ mr: 0 }, ...(Array.isArray(sx) ? sx : [sx])]} />;
}

/** The placeholder rows shown while a dashlet loads, see {@link DashletItemsSkeleton}. */
export interface DashletItemsSkeletonProps {
  /** How many placeholder rows to draw, defaults to one. */
  numOfItems?: number;
  /** Whether to leave room for the selection checkbox, so the rows do not shift once the content arrives. */
  showCheckbox?: boolean;
}

/**
 * Draws placeholder rows in the shape of the real ones while a dashlet loads.
 *
 * @param props see {@link DashletItemsSkeletonProps}.
 */
export function DashletItemsSkeleton({ numOfItems = 1, showCheckbox = false }: DashletItemsSkeletonProps) {
  return (
    <DashletList>
      {new Array(numOfItems).fill(null).map((nothing, index) => (
        <MuiListItem key={index} sx={{ pl: 2, pr: 2 }}>
          {showCheckbox && (
            <DashletListItemIcon>
              <Checkbox edge="start" disabled />
            </DashletListItemIcon>
          )}
          <ListItemText
            primary={<Skeleton variant="text" />}
            secondary={
              <Typography color="text.secondary" variant="body2">
                <Skeleton variant="text" />
              </Typography>
            }
          />
        </MuiListItem>
      ))}
    </DashletList>
  );
}

/** The message a dashlet shows in place of its list when there is nothing to list, see {@link DashletEmptyMessage}. */
export interface DashletEmptyMessageProps {
  children?: React.ReactNode;
  sx?: BoxProps['sx'];
}

/**
 * States that a dashlet has nothing to show, as a settled result rather than as an error.
 *
 * @param props see {@link DashletEmptyMessageProps}.
 */
export function DashletEmptyMessage({ children, sx }: DashletEmptyMessageProps) {
  return (
    <Box display="flex" flexDirection="column" alignItems="center" sx={[{ mt: 2 }, ...(Array.isArray(sx) ? sx : [sx])]}>
      <CheckRoundedIcon sx={{ color: 'success.main', mb: 1 }} />
      <Typography color="text.secondary" variant="body2">
        {children}
      </Typography>
    </Box>
  );
}

/** The footer of a paged dashlet, see {@link DashletPager}. */
export interface DashletPagerProps {
  totalPages: number;
  totalItems: number;
  /** The page on screen, zero-based. */
  currentPage: number;
  rowsPerPage: number;
  /** Called with the zero-based page picked from the dropdown. */
  onPagePickerChange(page: number): void;
  /** Called with the zero-based page reached by stepping through the pagination. */
  onPageChange(page: number): void;
  onRowsPerPageChange(rowsPerPage: number): void;
}

/**
 * The footer of a paged dashlet, a page dropdown next to the pagination controls.
 *
 * @param props see {@link DashletPagerProps}.
 */
export function DashletPager(props: DashletPagerProps) {
  const { totalPages, totalItems, currentPage, rowsPerPage, onPagePickerChange, onPageChange, onRowsPerPageChange } =
    props;
  const { formatMessage } = useIntl();
  return (
    <>
      <Select
        variant="standard"
        disableUnderline
        value={`${currentPage}`}
        onChange={(event) => onPagePickerChange(parseInt(`${event.target.value}`))}
        sx={{ fontSize: (theme) => theme.typography.fontSize }}
      >
        {new Array(totalPages).fill(null).map((nothing, index) => (
          <MenuItem value={index} sx={{ fontSize: (theme) => theme.typography.fontSize }} key={index}>
            {formatMessage(currentPage === index ? messages.currentPage : messages.goToPage, { page: index + 1 })}
          </MenuItem>
        ))}
      </Select>
      <Pagination
        count={totalItems}
        onPageChange={(event, page) => onPageChange(page)}
        page={currentPage}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={(event) => onRowsPerPageChange(parseInt(event.target.value))}
        mode="table"
      />
    </>
  );
}

/** The kebab menu of a dashlet row, see {@link DashletItemOptions}. */
export interface DashletItemOptionsProps {
  /** The content path whose item actions the menu offers. */
  path: string;
  iconButtonProps?: IconButtonProps;
}

/**
 * Opens Studio's item mega menu for one row, giving the row the same actions the content trees offer.
 *
 * @param props see {@link DashletItemOptionsProps}.
 */
export function DashletItemOptions({ path, iconButtonProps }: DashletItemOptionsProps) {
  const dispatch = useDispatch();
  const { formatMessage } = useIntl();
  const onOpenItemMegaMenu = (element: HTMLElement) => {
    const anchorRect = element.getBoundingClientRect();
    dispatch(
      showItemMegaMenu({
        path,
        anchorReference: 'anchorPosition',
        // The menu hangs off the button's top left corner, which is the rect's own origin.
        anchorPosition: { top: anchorRect.top, left: anchorRect.left }
      })
    );
  };
  return (
    <Tooltip title={formatMessage(messages.options)}>
      <IconButton
        size="small"
        onClick={(event) => {
          event.stopPropagation();
          onOpenItemMegaMenu(event.currentTarget);
        }}
        {...iconButtonProps}
      >
        <MoreVertRoundedIcon />
      </IconButton>
    </Tooltip>
  );
}

/** One entry of the dashlet filter menu, see {@link DASHLET_FILTER_GROUPS}. */
export interface DashletFilterGroup {
  /** The key the selection is stored under, one of the keys Studio's own dashlet filter knows. */
  key: FilterSystemTypeGroups;
  label: MessageDescriptor;
  /** The Studio system types the group stands for, empty for the group that lifts the filter. */
  types: string[];
}

/**
 * The groups of the dashlet filter, a subset of Studio's own.
 *
 * The package builder lists content matched by content type rules and uploaded files matched by asset rules, so
 * the groups Studio offers beyond these two can never occur. The keys and their system types are Studio's, so a
 * selection stored here reads the same as one stored by a Studio dashlet.
 */
export const DASHLET_FILTER_GROUPS: DashletFilterGroup[] = [
  { key: 'all', label: messages.filterGroupAll, types: [] },
  { key: 'item', label: messages.filterGroupItems, types: ['page', 'component', 'levelDescriptor', 'taxonomy'] },
  { key: 'asset', label: messages.filterGroupAssets, types: ['asset'] }
];

/** The filter shown in a dashlet's actions bar while nothing is selected, see {@link DashletFilter}. */
export interface DashletFilterProps {
  /** The keys currently ticked, `['all']` while the filter is off. */
  selectedKeys: string[];
  /** Called with the key that was clicked, the caller works out the new selection. */
  onChange(event: React.MouseEvent, key: string): void;
}

/**
 * Lets the viewer narrow a dashlet to groups of content types, as a drop down over {@link DASHLET_FILTER_GROUPS}.
 *
 * @param props see {@link DashletFilterProps}.
 */
export function DashletFilter({ selectedKeys, onChange }: DashletFilterProps) {
  const { formatMessage } = useIntl();
  const options = DASHLET_FILTER_GROUPS.map((group) => ({
    id: group.key,
    primaryText: formatMessage(group.label),
    selected: selectedKeys.includes(group.key)
  }));
  return (
    <DropDownMenu
      size="small"
      variant="text"
      onMenuItemClick={onChange}
      options={options}
      closeOnSelection={false}
      menuProps={{ sx: { minWidth: 180 } }}
    >
      {selectedKeys.includes('all')
        ? formatMessage(messages.showAll)
        : formatMessage(messages.filtersActive, { count: selectedKeys.length })}
    </DropDownMenu>
  );
}
