import * as React from 'react';
import { useDispatch } from 'react-redux';
import { defineMessages, useIntl } from 'react-intl';

import AccountTreeOutlinedIcon from '@mui/icons-material/AccountTreeOutlined';
import DeleteOutlineRoundedIcon from '@mui/icons-material/DeleteOutlineRounded';
import HistoryRoundedIcon from '@mui/icons-material/HistoryRounded';
import VisibilityRoundedIcon from '@mui/icons-material/VisibilityRounded';
import { Box, Checkbox, IconButton, Stack, Tooltip, Typography } from '@mui/material';

import ItemTypeIcon from '@craftercms/studio-ui/components/ItemTypeIcon';
import ItemStateIcon from '@craftercms/studio-ui/components/ItemStateIcon';
import ItemPublishingTargetIcon from '@craftercms/studio-ui/components/ItemPublishingTargetIcon';

import useStudioItemPreview from '../hooks/useStudioItemPreview';
import type { AttachedSandboxItem } from '../types/CardDetailsRecord';
import { getSandboxItemStateLabel } from '../utils/sandboxItemStateLabel';
import { isInWorkflow } from '../utils/sandboxItemStateUtils';
import {
  openStudioItemDependencies,
  openStudioItemHistory,
  resolveSandboxItemInternalName
} from '../utils/studioItemActions';

export interface AttachedContentItemRowProps {
  item: AttachedSandboxItem;
  onRemove?: () => void;
  showPath?: boolean;
  /** Show a checkbox for selection (attach clipboard panel). */
  showSelectionCheckbox?: boolean;
  selectionChecked?: boolean;
  onSelectionChange?: (checked: boolean) => void;
}

const iconWrapSx = {
  display: 'inline-flex',
  alignItems: 'center',
  flexShrink: 0,
  '& .MuiSvgIcon-root': { fontSize: '1.1rem' }
};

const messages = defineMessages({
  selectItem: {
    id: 'de.xima.craftercms.plugin.crafterwf.attachedContentItemRow.selectItem',
    defaultMessage: 'Select {itemName}'
  },
  preview: {
    id: 'de.xima.craftercms.plugin.crafterwf.attachedContentItemRow.preview',
    defaultMessage: 'Preview'
  },
  previewItem: {
    id: 'de.xima.craftercms.plugin.crafterwf.attachedContentItemRow.previewItem',
    defaultMessage: 'Preview item'
  },
  history: {
    id: 'de.xima.craftercms.plugin.crafterwf.attachedContentItemRow.history',
    defaultMessage: 'History'
  },
  viewItemHistory: {
    id: 'de.xima.craftercms.plugin.crafterwf.attachedContentItemRow.viewItemHistory',
    defaultMessage: 'View item history'
  },
  dependencies: {
    id: 'de.xima.craftercms.plugin.crafterwf.attachedContentItemRow.dependencies',
    defaultMessage: 'Dependencies'
  },
  viewItemDependencies: {
    id: 'de.xima.craftercms.plugin.crafterwf.attachedContentItemRow.viewItemDependencies',
    defaultMessage: 'View item dependencies'
  },
  remove: {
    id: 'de.xima.craftercms.plugin.crafterwf.attachedContentItemRow.remove',
    defaultMessage: 'Remove'
  },
  removeItem: {
    id: 'de.xima.craftercms.plugin.crafterwf.attachedContentItemRow.removeItem',
    defaultMessage: 'Remove item'
  }
});

/**
 * Row for a content item attached to a package, showing its name, path and state with actions to preview or remove it.
 *
 * @param props see {@link AttachedContentItemRowProps}.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
const AttachedContentItemRow = ({
  item,
  onRemove,
  showPath = true,
  showSelectionCheckbox = false,
  selectionChecked = true,
  onSelectionChange
}: AttachedContentItemRowProps) => {
  const dispatch = useDispatch();
  const { previewItem } = useStudioItemPreview();
  const { formatMessage } = useIntl();
  const internalName = resolveSandboxItemInternalName(item, formatMessage);
  const stateLabel = getSandboxItemStateLabel(item, formatMessage);
  const inWorkflow = isInWorkflow(item.stateMap) || item.systemType === 'folder';

  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'flex-start',
        gap: 1,
        py: 0.75,
        px: 1,
        minWidth: 0
      }}
    >
      {showSelectionCheckbox ? (
        <Checkbox
          size="small"
          checked={selectionChecked}
          onChange={(_, checked) => onSelectionChange?.(checked)}
          inputProps={{ 'aria-label': formatMessage(messages.selectItem, { itemName: internalName }) }}
          sx={{ p: 0.25, flexShrink: 0 }}
        />
      ) : null}
      <Box sx={iconWrapSx}>
        <ItemTypeIcon item={item} fontSize="small" />
      </Box>

      <Stack spacing={0.25} sx={{ flex: 1, minWidth: 0 }}>
        <Typography variant="body2" fontWeight={600} noWrap title={internalName}>
          {internalName}
        </Typography>

        {stateLabel ? (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, minWidth: 0 }}>
            <Box sx={iconWrapSx}>
              {inWorkflow ? (
                <ItemStateIcon item={item} fontSize="small" displayTooltip={false} />
              ) : (
                <ItemPublishingTargetIcon item={item} fontSize="small" displayTooltip={false} />
              )}
            </Box>
            <Typography variant="caption" color="text.secondary" noWrap title={stateLabel}>
              {stateLabel}
            </Typography>
          </Box>
        ) : null}

        {showPath && item.path ? (
          <Typography
            variant="caption"
            color="text.secondary"
            sx={{ wordBreak: 'break-all', overflowWrap: 'anywhere' }}
            title={item.path}
          >
            {item.path}
          </Typography>
        ) : null}
      </Stack>

      <Stack direction="row" spacing={0.25} sx={{ flexShrink: 0, alignItems: 'center' }}>
        <Tooltip title={formatMessage(messages.preview)}>
          <IconButton size="small" aria-label={formatMessage(messages.previewItem)} onClick={() => previewItem(item)}>
            <VisibilityRoundedIcon fontSize="small" />
          </IconButton>
        </Tooltip>
        <Tooltip title={formatMessage(messages.history)}>
          <IconButton
            size="small"
            aria-label={formatMessage(messages.viewItemHistory)}
            onClick={() => openStudioItemHistory(dispatch, item)}
          >
            <HistoryRoundedIcon fontSize="small" />
          </IconButton>
        </Tooltip>
        <Tooltip title={formatMessage(messages.dependencies)}>
          <IconButton
            size="small"
            aria-label={formatMessage(messages.viewItemDependencies)}
            onClick={() => openStudioItemDependencies(dispatch, item)}
          >
            <AccountTreeOutlinedIcon fontSize="small" />
          </IconButton>
        </Tooltip>
        {onRemove ? (
          <Tooltip title={formatMessage(messages.remove)}>
            <IconButton size="small" aria-label={formatMessage(messages.removeItem)} onClick={onRemove}>
              <DeleteOutlineRoundedIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        ) : null}
      </Stack>
    </Box>
  );
};

export default AttachedContentItemRow;
