import * as React from 'react';
import { useCallback, useEffect, useMemo, useState } from 'react';

import AccountTreeOutlinedIcon from '@mui/icons-material/AccountTreeOutlined';
import {
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  List,
  ListItemButton,
  ListItemText,
  Menu,
  MenuItem,
  Tooltip,
  Typography
} from '@mui/material';
import { useDispatch } from 'react-redux';
import { defineMessages, useIntl } from 'react-intl';

import useActiveSiteId from '@craftercms/studio-ui/hooks/useActiveSiteId';

import { listWorkflows, WorkflowSummary } from '../../api/adminApi';
import { findPackagesByContentPath, ContentPackageWithComments } from '../../api/workflowApi';
import { commonMessages } from '../../i18n/commonMessages';
import { useWidgetTitle } from '../../i18n/useWidgetTitle';
import {
  groupPackagesByWorkflow,
  openWorkflowBoardForGroup,
  startWorkflowPackageForContent,
  WORKFLOWS_UPDATED_EVENT,
  WorkflowPackageGroup
} from '../../utils/activeWorkflows';
import { usePreviewContentPath } from '../../utils/studioPreview';
import { showStudioErrorSnack } from '../../utils/showStudioErrorSnack';
import { isPluginApiError } from '../../api/pluginApi';
import { formatPluginApiError } from '../../api/pluginErrorMessages';
import { parseDate } from '../../utils/dateTimeFormatting';
import { ToolbarIconBadge } from '../../utils/toolbarBadge';

const messages = defineMessages({
  title: {
    id: 'de.xima.craftercms.plugin.crafterwf.activeWorkflowsToolbarButton.title',
    defaultMessage: 'Page packages'
  },
  startWorkflowFailed: {
    id: 'de.xima.craftercms.plugin.crafterwf.activeWorkflowsToolbarButton.startWorkflowFailed',
    defaultMessage: 'Unable to start workflow. Check Project Tools → Workflows and try again.'
  },
  noWorkflowsConfigured: {
    id: 'de.xima.craftercms.plugin.crafterwf.activeWorkflowsToolbarButton.noWorkflowsConfigured',
    defaultMessage: 'No workflows are configured for this site. Create one in Project Tools → Crafter Workflow.'
  },
  noPreviewPage: {
    id: 'de.xima.craftercms.plugin.crafterwf.activeWorkflowsToolbarButton.noPreviewPage',
    defaultMessage: 'Open a page in preview to see active workflows'
  },
  tooltipWithPackages: {
    id: 'de.xima.craftercms.plugin.crafterwf.activeWorkflowsToolbarButton.tooltipWithPackages',
    defaultMessage:
      '{title} — {count, plural, =0 {start a workflow for this page} one {# active package on this page} other {# active packages on this page}}'
  },
  packageCount: {
    id: 'de.xima.craftercms.plugin.crafterwf.activeWorkflowsToolbarButton.packageCount',
    defaultMessage: '{count, plural, one {# package} other {# packages}}'
  },
  startDialogTitle: {
    id: 'de.xima.craftercms.plugin.crafterwf.activeWorkflowsToolbarButton.startDialogTitle',
    defaultMessage: 'Start a workflow'
  },
  startDialogText: {
    id: 'de.xima.craftercms.plugin.crafterwf.activeWorkflowsToolbarButton.startDialogText',
    defaultMessage:
      'Choose a workflow for this page. A new package will be created on the first step with this content attached.'
  }
});

/**
 * Preview toolbar button listing the active packages that hold the previewed page, grouped by workflow, and starting a
 * new package for it, directly when the site has one workflow and through a choice dialog when it has several.
 *
 * The package list refreshes every 30 seconds and whenever the plugin announces a workflow change. Without an up-to-date
 * workflow database the button shows no count and stops refreshing until Studio is reloaded.
 *
 * @param props widget configuration from `ui.xml`, whose `title` labels the button, everything is passed on to the icon button.
 * @return the button with its package menu and the workflow choice dialog.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
export function ActiveWorkflowsToolbarButton(props: Record<string, unknown>) {
  const dispatch = useDispatch();
  const siteId = useActiveSiteId();
  const contentPath = usePreviewContentPath();
  const { formatMessage } = useIntl();
  const title = useWidgetTitle(props.title, messages.title);
  const fallbackWorkflowName = formatMessage(commonMessages.workflow);

  const [packages, setPackages] = useState<ContentPackageWithComments[]>([]);
  const [loading, setLoading] = useState(false);
  const [starting, setStarting] = useState(false);
  const [menuAnchor, setMenuAnchor] = useState<null | HTMLElement>(null);
  const [startDialogOpen, setStartDialogOpen] = useState(false);
  const [workflows, setWorkflows] = useState<WorkflowSummary[]>([]);
  const [schemaNotReady, setSchemaNotReady] = useState(false);

  const workflowGroups = useMemo(
    () => groupPackagesByWorkflow(packages, fallbackWorkflowName),
    [packages, fallbackWorkflowName]
  );
  const packageCount = packages.length;
  const overduePackageCount = useMemo(
    () =>
      packages.filter((pkg) => {
        const due = parseDate(pkg.dueOn);
        return !!(due && due.getTime() < Date.now());
      }).length,
    [packages]
  );

  const refreshPackages = useCallback(() => {
    if (!siteId || !contentPath) {
      setPackages([]);
      return;
    }
    setLoading(true);
    findPackagesByContentPath(siteId, contentPath, true, false).subscribe({
      next(result) {
        setPackages(result.packages ?? []);
        setLoading(false);
      },
      error(e) {
        // Every further call would fail the same way until an administrator updates the schema.
        if (isPluginApiError(e) && e.code === 'SCHEMA_NOT_READY') {
          setSchemaNotReady(true);
        } else {
          console.error(e);
        }
        setPackages([]);
        setLoading(false);
      }
    });
  }, [contentPath, siteId]);

  useEffect(() => {
    if (schemaNotReady) {
      return undefined;
    }
    refreshPackages();
    const intervalId = window.setInterval(refreshPackages, 30000);
    const handleUpdated = () => refreshPackages();
    window.addEventListener(WORKFLOWS_UPDATED_EVENT, handleUpdated);
    return () => {
      window.clearInterval(intervalId);
      window.removeEventListener(WORKFLOWS_UPDATED_EVENT, handleUpdated);
    };
  }, [refreshPackages, schemaNotReady]);

  const loadWorkflows = (): Promise<WorkflowSummary[]> =>
    new Promise((resolve, reject) => {
      if (!siteId) {
        resolve([]);
        return;
      }
      listWorkflows(siteId).subscribe({
        next(result) {
          setWorkflows(result.workflows);
          resolve(result.workflows);
        },
        error(err) {
          console.error(err);
          reject(err);
        }
      });
    });

  const handleStartOnWorkflow = async (workflow: WorkflowSummary) => {
    if (!siteId || !contentPath) {
      return;
    }
    setStartDialogOpen(false);
    setStarting(true);
    try {
      await startWorkflowPackageForContent(dispatch, siteId, contentPath, workflow, formatMessage);
    } catch (e) {
      console.error(e);
      showStudioErrorSnack(
        isPluginApiError(e) ? formatPluginApiError(e, formatMessage) : formatMessage(messages.startWorkflowFailed)
      );
    } finally {
      setStarting(false);
    }
  };

  const handleStartWorkflow = async () => {
    if (!contentPath) {
      return;
    }
    try {
      const available = workflows.length ? workflows : await loadWorkflows();
      if (!available.length) {
        showStudioErrorSnack(formatMessage(messages.noWorkflowsConfigured));
        return;
      }
      if (available.length === 1) {
        await handleStartOnWorkflow(available[0]);
        return;
      }
      setStartDialogOpen(true);
    } catch (e) {
      console.error(e);
      showStudioErrorSnack(
        isPluginApiError(e) ? formatPluginApiError(e, formatMessage) : formatMessage(messages.startWorkflowFailed)
      );
    }
  };

  const handleOpenWorkflowGroup = (group: WorkflowPackageGroup) => {
    setMenuAnchor(null);
    openWorkflowBoardForGroup(dispatch, group);
  };

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    if (!contentPath) {
      return;
    }
    if (packageCount === 0) {
      // Handles its own errors, so nothing is left to catch here.
      void handleStartWorkflow();
      return;
    }
    if (workflowGroups.length === 1) {
      openWorkflowBoardForGroup(dispatch, workflowGroups[0]);
      return;
    }
    setMenuAnchor(event.currentTarget);
  };

  const tooltipTitle = !contentPath
    ? formatMessage(messages.noPreviewPage)
    : formatMessage(messages.tooltipWithPackages, { title, count: packageCount });

  return (
    <>
      <Tooltip title={tooltipTitle}>
        <span>
          <IconButton
            aria-label={title}
            onClick={handleClick}
            size="large"
            disabled={!contentPath || loading || starting}
            {...props}
          >
            <ToolbarIconBadge
              count={packageCount}
              overdueCount={overduePackageCount}
              color={overduePackageCount > 0 ? 'error' : 'secondary'}
              sx={overduePackageCount === 0 ? { '& .MuiBadge-badge': { backgroundColor: '#9c27b0' } } : undefined}
            >
              {starting ? <CircularProgress size={22} color="inherit" /> : <AccountTreeOutlinedIcon />}
            </ToolbarIconBadge>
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
        {workflowGroups.map((group) => (
          <MenuItem key={group.workflowId} onClick={() => handleOpenWorkflowGroup(group)}>
            <ListItemText
              primary={group.workflowName}
              secondary={formatMessage(messages.packageCount, { count: group.packages.length })}
            />
          </MenuItem>
        ))}
      </Menu>

      <Dialog open={startDialogOpen} onClose={() => setStartDialogOpen(false)} fullWidth maxWidth="xs">
        <DialogTitle>{formatMessage(messages.startDialogTitle)}</DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
            {formatMessage(messages.startDialogText)}
          </Typography>
          <List disablePadding dense>
            {workflows.map((workflow) => (
              <ListItemButton key={workflow.id} onClick={() => handleStartOnWorkflow(workflow)} disabled={starting}>
                <ListItemText primary={workflow.name} />
              </ListItemButton>
            ))}
          </List>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setStartDialogOpen(false)} disabled={starting}>
            {formatMessage(commonMessages.cancel)}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}

export default ActiveWorkflowsToolbarButton;
