import * as React from 'react';
import { useCallback, useEffect, useState } from 'react';

import {
  Box,
  Button,
  CircularProgress,
  IconButton,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
  Typography
} from '@mui/material';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import DeleteOutlineRoundedIcon from '@mui/icons-material/DeleteOutlineRounded';
import EditRoundedIcon from '@mui/icons-material/EditRounded';
import RefreshRoundedIcon from '@mui/icons-material/RefreshRounded';
import { defineMessages, useIntl } from 'react-intl';

import { ApiResponse, ApiResponseErrorState } from '@craftercms/studio-ui';
import useActiveSiteId from '@craftercms/studio-ui/hooks/useActiveSiteId';
import ConfirmDialog from '@craftercms/studio-ui/components/ConfirmDialog';
import {
  createWorkflow,
  deleteWorkflow,
  getWorkflow,
  listWorkflows,
  WorkflowDetail,
  WorkflowSummary
} from '../../api/adminApi';
import WorkflowEditorDialog from './WorkflowEditorDialog';
import { showStudioSuccessSnack } from '../../utils/showStudioErrorSnack';
import { commonMessages } from '../../i18n/commonMessages';
import { PluginApiError } from '../../api/pluginApi';
import { formatPluginApiError } from '../../api/pluginErrorMessages';

const messages = defineMessages({
  loadFailedList: {
    id: 'de.xima.craftercms.plugin.crafterwf.workflowsTab.loadFailedList',
    defaultMessage: 'Unable to load workflows.'
  },
  newWorkflowName: {
    id: 'de.xima.craftercms.plugin.crafterwf.workflowsTab.newWorkflowName',
    defaultMessage: 'New Workflow'
  },
  createFailed: {
    id: 'de.xima.craftercms.plugin.crafterwf.workflowsTab.createFailed',
    defaultMessage: 'Unable to create workflow.'
  },
  loadFailed: {
    id: 'de.xima.craftercms.plugin.crafterwf.workflowsTab.loadFailed',
    defaultMessage: 'Unable to load workflow.'
  },
  deleteBlocked: {
    id: 'de.xima.craftercms.plugin.crafterwf.workflowsTab.deleteBlocked',
    defaultMessage:
      'This workflow still holds {packageCount, plural, one {# package} other {# packages}}. ' +
      'Remove or move the packages before deleting the workflow.'
  },
  deleteFailedTitle: {
    id: 'de.xima.craftercms.plugin.crafterwf.workflowsTab.deleteFailedTitle',
    defaultMessage: 'Workflow cannot be deleted'
  },
  confirmDelete: {
    id: 'de.xima.craftercms.plugin.crafterwf.workflowsTab.confirmDelete',
    defaultMessage: 'Delete workflow "{name}"?'
  },
  confirmDeleteBody: {
    id: 'de.xima.craftercms.plugin.crafterwf.workflowsTab.confirmDeleteBody',
    defaultMessage: 'The workflow definition is deleted for good.'
  },
  schemaMissing: {
    id: 'de.xima.craftercms.plugin.crafterwf.workflowsTab.schemaMissing',
    defaultMessage: 'Install the database schema on the Admin tab before managing workflows.'
  },
  heading: {
    id: 'de.xima.craftercms.plugin.crafterwf.workflowsTab.heading',
    defaultMessage: 'Workflows'
  },
  refreshWorkflows: {
    id: 'de.xima.craftercms.plugin.crafterwf.workflowsTab.refreshWorkflows',
    defaultMessage: 'Refresh workflows'
  },
  addWorkflow: {
    id: 'de.xima.craftercms.plugin.crafterwf.workflowsTab.addWorkflow',
    defaultMessage: 'Add workflow'
  },
  loading: {
    id: 'de.xima.craftercms.plugin.crafterwf.workflowsTab.loading',
    defaultMessage: 'Loading workflows…'
  },
  name: {
    id: 'de.xima.craftercms.plugin.crafterwf.workflowsTab.name',
    defaultMessage: 'Name'
  },
  steps: {
    id: 'de.xima.craftercms.plugin.crafterwf.workflowsTab.steps',
    defaultMessage: 'Steps'
  },
  packages: {
    id: 'de.xima.craftercms.plugin.crafterwf.workflowsTab.packages',
    defaultMessage: 'Packages'
  },
  actions: {
    id: 'de.xima.craftercms.plugin.crafterwf.workflowsTab.actions',
    defaultMessage: 'Actions'
  },
  empty: {
    id: 'de.xima.craftercms.plugin.crafterwf.workflowsTab.empty',
    defaultMessage: 'No workflows yet. Click Add workflow to create one.'
  },
  editWorkflow: {
    id: 'de.xima.craftercms.plugin.crafterwf.workflowsTab.editWorkflow',
    defaultMessage: 'Edit workflow'
  },
  edit: {
    id: 'de.xima.craftercms.plugin.crafterwf.workflowsTab.edit',
    defaultMessage: 'Edit'
  },
  deleteWorkflow: {
    id: 'de.xima.craftercms.plugin.crafterwf.workflowsTab.deleteWorkflow',
    defaultMessage: 'Delete workflow'
  },
  saved: {
    id: 'de.xima.craftercms.plugin.crafterwf.workflowsTab.saved',
    defaultMessage: 'Workflow saved.'
  }
});

export interface WorkflowsTabProps {
  schemaReady: boolean;
}

/**
 * Admin tab listing the site's workflow definitions, with creating, editing in the workflow editor and deleting, which
 * is refused while a workflow still has packages.
 *
 * @param props whether the workflow database is installed, see {@link WorkflowsTabProps}.
 * @return the tab, showing a hint instead of the list while the database is not installed.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
const WorkflowsTab = ({ schemaReady }: WorkflowsTabProps) => {
  const siteId = useActiveSiteId();
  const { formatMessage } = useIntl();
  const [loading, setLoading] = useState(false);
  const [workflows, setWorkflows] = useState<WorkflowSummary[]>([]);
  const [error, setError] = useState<ApiResponse>();
  const [editorOpen, setEditorOpen] = useState(false);
  const [editorLoading, setEditorLoading] = useState(false);
  const [editorDetail, setEditorDetail] = useState<WorkflowDetail | null>(null);
  const [deleteCandidate, setDeleteCandidate] = useState<WorkflowSummary | null>(null);
  const [deleteFailure, setDeleteFailure] = useState<string | null>(null);

  const loadWorkflows = useCallback(() => {
    if (!schemaReady || !siteId) {
      return;
    }
    setLoading(true);
    setError(undefined);
    listWorkflows(siteId).subscribe({
      next: (response) => {
        setWorkflows(response.response.result.workflows || []);
        setLoading(false);
      },
      error(e) {
        console.error(e);
        setError(
          e.response?.response ?? ({ code: '?', message: formatMessage(messages.loadFailedList) } as ApiResponse)
        );
        setLoading(false);
      }
    });
  }, [schemaReady, siteId, formatMessage]);

  useEffect(() => {
    loadWorkflows();
  }, [loadWorkflows]);

  const openEditor = (detail: WorkflowDetail) => {
    setEditorDetail(detail);
    setEditorOpen(true);
  };

  const handleAdd = () => {
    setEditorLoading(true);
    createWorkflow(siteId, formatMessage(messages.newWorkflowName)).subscribe({
      next: (response) => {
        setEditorLoading(false);
        openEditor(response.response.result as WorkflowDetail);
        loadWorkflows();
      },
      error(e) {
        console.error(e);
        setEditorLoading(false);
        setError(e.response?.response ?? ({ code: '?', message: formatMessage(messages.createFailed) } as ApiResponse));
      }
    });
  };

  const handleEdit = (workflowId: string) => {
    setEditorLoading(true);
    getWorkflow(siteId, workflowId).subscribe({
      next: (response) => {
        setEditorLoading(false);
        openEditor(response.response.result as WorkflowDetail);
      },
      error(e) {
        console.error(e);
        setEditorLoading(false);
        setError(e.response?.response ?? ({ code: '?', message: formatMessage(messages.loadFailed) } as ApiResponse));
      }
    });
  };

  const handleDelete = (workflow: WorkflowSummary) => {
    if (workflow.packageCount > 0) {
      setDeleteFailure(formatMessage(messages.deleteBlocked, { packageCount: workflow.packageCount }));
      return;
    }
    setDeleteCandidate(workflow);
  };

  const handleDeleteConfirmed = () => {
    const workflow = deleteCandidate;
    setDeleteCandidate(null);
    if (!workflow) {
      return;
    }
    deleteWorkflow(siteId, workflow.id).subscribe({
      next: () => loadWorkflows(),
      error(e: PluginApiError) {
        setDeleteFailure(formatPluginApiError(e, formatMessage));
        loadWorkflows();
      }
    });
  };

  if (!schemaReady) {
    return (
      <Box sx={{ p: 2 }}>
        <Typography variant="body2" color="text.secondary">
          {formatMessage(messages.schemaMissing)}
        </Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ p: 2, display: 'flex', flexDirection: 'column', minHeight: 0, flex: 1 }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
        <Typography variant="h6">{formatMessage(messages.heading)}</Typography>
        <Stack direction="row" spacing={1}>
          <Tooltip title={formatMessage(commonMessages.refresh)}>
            <IconButton onClick={loadWorkflows} aria-label={formatMessage(messages.refreshWorkflows)}>
              <RefreshRoundedIcon />
            </IconButton>
          </Tooltip>
          <Button variant="contained" startIcon={<AddRoundedIcon />} onClick={handleAdd} disabled={editorLoading}>
            {formatMessage(messages.addWorkflow)}
          </Button>
        </Stack>
      </Stack>

      {error && <ApiResponseErrorState error={error} />}

      {loading ? (
        <Stack direction="row" spacing={1} alignItems="center">
          <CircularProgress size={20} />
          <Typography variant="body2">{formatMessage(messages.loading)}</Typography>
        </Stack>
      ) : (
        <TableContainer component={Paper} variant="outlined" sx={{ flex: 1, minHeight: 0 }}>
          <Table size="small" stickyHeader>
            <TableHead>
              <TableRow>
                <TableCell>{formatMessage(messages.name)}</TableCell>
                <TableCell align="right">{formatMessage(messages.steps)}</TableCell>
                <TableCell align="right">{formatMessage(messages.packages)}</TableCell>
                <TableCell align="right">{formatMessage(messages.actions)}</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {workflows.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={4}>
                    <Typography variant="body2" color="text.secondary">
                      {formatMessage(messages.empty)}
                    </Typography>
                  </TableCell>
                </TableRow>
              ) : (
                workflows.map((workflow) => (
                  <TableRow key={workflow.id} hover>
                    <TableCell>
                      <Typography variant="body2" fontWeight={600}>
                        {workflow.name}
                      </Typography>
                    </TableCell>
                    <TableCell align="right">{workflow.stepCount}</TableCell>
                    <TableCell align="right">{workflow.packageCount}</TableCell>
                    <TableCell align="right">
                      <Tooltip title={formatMessage(messages.editWorkflow)}>
                        <IconButton
                          size="small"
                          onClick={() => handleEdit(workflow.id)}
                          aria-label={formatMessage(messages.edit)}
                        >
                          <EditRoundedIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title={formatMessage(messages.deleteWorkflow)}>
                        <IconButton
                          size="small"
                          onClick={() => handleDelete(workflow)}
                          aria-label={formatMessage(commonMessages.delete)}
                        >
                          <DeleteOutlineRoundedIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      <ConfirmDialog
        open={deleteCandidate !== null}
        title={formatMessage(messages.confirmDelete, { name: deleteCandidate?.name ?? '' })}
        body={formatMessage(messages.confirmDeleteBody)}
        okButtonText={formatMessage(commonMessages.delete)}
        onOk={handleDeleteConfirmed}
        onCancel={() => setDeleteCandidate(null)}
      />

      <ConfirmDialog
        open={deleteFailure !== null}
        title={formatMessage(messages.deleteFailedTitle)}
        body={deleteFailure}
        okButtonText={formatMessage(commonMessages.close)}
        onOk={() => setDeleteFailure(null)}
      />

      {editorDetail && (
        <WorkflowEditorDialog
          open={editorOpen}
          detail={editorDetail}
          onClose={() => {
            setEditorOpen(false);
            setEditorDetail(null);
          }}
          onSaved={() => {
            // A saved workflow is finished work, so the editor closes and the list behind it shows the new state.
            setEditorOpen(false);
            setEditorDetail(null);
            loadWorkflows();
            showStudioSuccessSnack(formatMessage(messages.saved));
          }}
        />
      )}
    </Box>
  );
};

export default WorkflowsTab;
