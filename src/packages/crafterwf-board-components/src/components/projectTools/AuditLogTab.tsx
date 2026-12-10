import * as React from 'react';
import { useCallback, useEffect, useState } from 'react';

import {
  Box,
  Button,
  CircularProgress,
  FormControl,
  IconButton,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TextField,
  Tooltip,
  Typography
} from '@mui/material';
import RefreshRoundedIcon from '@mui/icons-material/RefreshRounded';
import { defineMessages, IntlShape, MessageDescriptor, useIntl } from 'react-intl';

import { ApiResponse } from '@craftercms/studio-ui';
import useActiveSiteId from '@craftercms/studio-ui/hooks/useActiveSiteId';
import {
  AuditLogEntry,
  AuditLogSearchParams,
  searchAuditLog
} from '../../api/auditApi';
import { commonMessages } from '../../i18n/commonMessages';

export interface AuditLogTabProps {
  schemaReady: boolean;
}

const messages = defineMessages({
  allTargetTypes: {
    id: 'org.rd.plugin.crafterwf.auditLogTab.allTargetTypes',
    defaultMessage: 'All target types'
  },
  targetTypeTask: {
    id: 'org.rd.plugin.crafterwf.auditLogTab.targetTypeTask',
    defaultMessage: 'Task'
  },
  targetTypePackage: {
    id: 'org.rd.plugin.crafterwf.auditLogTab.targetTypePackage',
    defaultMessage: 'Package'
  },
  allOperations: {
    id: 'org.rd.plugin.crafterwf.auditLogTab.allOperations',
    defaultMessage: 'All operations'
  },
  operationTaskCreated: {
    id: 'org.rd.plugin.crafterwf.auditLogTab.operationTaskCreated',
    defaultMessage: 'Task created'
  },
  operationTaskModified: {
    id: 'org.rd.plugin.crafterwf.auditLogTab.operationTaskModified',
    defaultMessage: 'Task modified'
  },
  operationPackageCreated: {
    id: 'org.rd.plugin.crafterwf.auditLogTab.operationPackageCreated',
    defaultMessage: 'Package created'
  },
  operationPackageStepChanged: {
    id: 'org.rd.plugin.crafterwf.auditLogTab.operationPackageStepChanged',
    defaultMessage: 'Package step changed'
  },
  operationPackageStepAction: {
    id: 'org.rd.plugin.crafterwf.auditLogTab.operationPackageStepAction',
    defaultMessage: 'Automatic step action'
  },
  operationBypassAcknowledged: {
    id: 'org.rd.plugin.crafterwf.auditLogTab.operationBypassAcknowledged',
    defaultMessage: 'Workflow bypass acknowledged'
  },
  operationBypassAction: {
    id: 'org.rd.plugin.crafterwf.auditLogTab.operationBypassAction',
    defaultMessage: 'Workflow bypass action'
  },
  operationPackageModified: {
    id: 'org.rd.plugin.crafterwf.auditLogTab.operationPackageModified',
    defaultMessage: 'Package modified'
  },
  loadFailed: {
    id: 'org.rd.plugin.crafterwf.auditLogTab.loadFailed',
    defaultMessage: 'Unable to load audit log.'
  },
  heading: {
    id: 'org.rd.plugin.crafterwf.auditLogTab.heading',
    defaultMessage: 'Audit Log'
  },
  schemaMissing: {
    id: 'org.rd.plugin.crafterwf.auditLogTab.schemaMissing',
    defaultMessage: 'Install the workflow schema on the Admin tab first.'
  },
  operation: {
    id: 'org.rd.plugin.crafterwf.auditLogTab.operation',
    defaultMessage: 'Operation'
  },
  targetType: {
    id: 'org.rd.plugin.crafterwf.auditLogTab.targetType',
    defaultMessage: 'Target type'
  },
  targetId: {
    id: 'org.rd.plugin.crafterwf.auditLogTab.targetId',
    defaultMessage: 'Target ID'
  },
  searchNote: {
    id: 'org.rd.plugin.crafterwf.auditLogTab.searchNote',
    defaultMessage: 'Search note'
  },
  apply: {
    id: 'org.rd.plugin.crafterwf.auditLogTab.apply',
    defaultMessage: 'Apply'
  },
  date: {
    id: 'org.rd.plugin.crafterwf.auditLogTab.date',
    defaultMessage: 'Date'
  },
  note: {
    id: 'org.rd.plugin.crafterwf.auditLogTab.note',
    defaultMessage: 'Note'
  },
  empty: {
    id: 'org.rd.plugin.crafterwf.auditLogTab.empty',
    defaultMessage: 'No audit entries found.'
  }
});

interface FilterOption {
  value: string;
  label: MessageDescriptor;
}

const TARGET_TYPE_OPTIONS: FilterOption[] = [
  { value: '', label: messages.allTargetTypes },
  { value: 'task', label: messages.targetTypeTask },
  { value: 'package', label: messages.targetTypePackage },
  { value: 'workflow', label: commonMessages.workflow }
];

const OPERATION_OPTIONS: FilterOption[] = [
  { value: '', label: messages.allOperations },
  { value: 'task_created', label: messages.operationTaskCreated },
  { value: 'task_modified', label: messages.operationTaskModified },
  { value: 'package_created', label: messages.operationPackageCreated },
  { value: 'package_step_changed', label: messages.operationPackageStepChanged },
  { value: 'package_step_action', label: messages.operationPackageStepAction },
  { value: 'workflow_bypass_acknowledged', label: messages.operationBypassAcknowledged },
  { value: 'workflow_bypass_action', label: messages.operationBypassAction },
  { value: 'package_modified', label: messages.operationPackageModified }
];

/**
 * Formats the timestamp of an audit entry as date and time in the user's Studio language.
 *
 * @param formatDate the `formatDate` of the caller's intl.
 * @param value ISO timestamp, may be empty.
 * @return the formatted value, a dash for no value, or the input unchanged when it does not parse.
 */
function formatTimestamp(formatDate: IntlShape['formatDate'], value?: string) {
  if (!value) {
    return '—';
  }
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return value;
  }
  return formatDate(date, {
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
    second: 'numeric'
  });
}

/**
 * Names a backend value, an operation or a target type, by the label its filter option carries.
 *
 * @param options the filter options to look the value up in.
 * @param value the value as stored in the audit entry.
 * @param formatMessage the caller's `formatMessage`.
 * @return the translated label, or for a value without an option the value itself with blanks for underscores.
 */
function formatAuditValue(options: FilterOption[], value: string, formatMessage: IntlShape['formatMessage']) {
  const option = options.find((candidate) => candidate.value && candidate.value === value);
  return option ? formatMessage(option.label) : value.replace(/_/g, ' ');
}

/**
 * Admin tab for searching the plugin's audit log by user, operation, target and free text, paginated on the server.
 *
 * @param props whether the workflow database is installed, see {@link AuditLogTabProps}.
 * @return the tab, showing a hint instead of the log while the database is not installed.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
const AuditLogTab = ({ schemaReady }: AuditLogTabProps) => {
  const siteId = useActiveSiteId();
  const { formatMessage, formatDate } = useIntl();
  const [loading, setLoading] = useState(false);
  const [entries, setEntries] = useState<AuditLogEntry[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(25);
  const [error, setError] = useState<ApiResponse>();
  const [filters, setFilters] = useState<AuditLogSearchParams>({
    username: '',
    operation: '',
    targetType: '',
    targetId: '',
    q: ''
  });

  const loadEntries = useCallback(() => {
    if (!schemaReady || !siteId) {
      return;
    }
    setLoading(true);
    setError(undefined);
    searchAuditLog(siteId, {
      ...filters,
      username: filters.username || undefined,
      operation: filters.operation || undefined,
      targetType: filters.targetType || undefined,
      targetId: filters.targetId || undefined,
      q: filters.q || undefined,
      page: page + 1,
      pageSize
    }).subscribe({
      next: (response) => {
        const result = response.response.result;
        setEntries(result.entries || []);
        setTotal(result.total || 0);
        setLoading(false);
      },
      error(e) {
        console.error(e);
        setError(
          e.response?.response ?? ({ code: '?', message: formatMessage(messages.loadFailed) } as ApiResponse)
        );
        setLoading(false);
      }
    });
  }, [schemaReady, siteId, filters, page, pageSize, formatMessage]);

  useEffect(() => {
    loadEntries();
  }, [loadEntries]);

  const handleFilterChange = (field: keyof AuditLogSearchParams, value: string) => {
    setPage(0);
    setFilters((current) => ({ ...current, [field]: value }));
  };

  return (
    <Box sx={{ p: 2 }}>
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 2 }}>
        <Typography variant="subtitle1">{formatMessage(messages.heading)}</Typography>
        <Tooltip title={formatMessage(commonMessages.refresh)}>
          <span>
            <IconButton onClick={loadEntries} disabled={loading || !schemaReady} size="small">
              <RefreshRoundedIcon />
            </IconButton>
          </span>
        </Tooltip>
      </Stack>

      {!schemaReady ? (
        <Typography color="text.secondary">{formatMessage(messages.schemaMissing)}</Typography>
      ) : (
        <>
          <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} sx={{ mb: 2 }}>
            <TextField
              label={formatMessage(commonMessages.user)}
              size="small"
              value={filters.username || ''}
              onChange={(e) => handleFilterChange('username', e.target.value)}
              sx={{ minWidth: 160 }}
            />
            <FormControl size="small" sx={{ minWidth: 180 }}>
              <InputLabel>{formatMessage(messages.operation)}</InputLabel>
              <Select
                label={formatMessage(messages.operation)}
                value={filters.operation || ''}
                onChange={(e) => handleFilterChange('operation', e.target.value)}
              >
                {OPERATION_OPTIONS.map((option) => (
                  <MenuItem key={option.value || 'all'} value={option.value}>
                    {formatMessage(option.label)}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <FormControl size="small" sx={{ minWidth: 160 }}>
              <InputLabel>{formatMessage(messages.targetType)}</InputLabel>
              <Select
                label={formatMessage(messages.targetType)}
                value={filters.targetType || ''}
                onChange={(e) => handleFilterChange('targetType', e.target.value)}
              >
                {TARGET_TYPE_OPTIONS.map((option) => (
                  <MenuItem key={option.value || 'all'} value={option.value}>
                    {formatMessage(option.label)}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <TextField
              label={formatMessage(messages.targetId)}
              size="small"
              value={filters.targetId || ''}
              onChange={(e) => handleFilterChange('targetId', e.target.value)}
              sx={{ minWidth: 220 }}
            />
            <TextField
              label={formatMessage(messages.searchNote)}
              size="small"
              value={filters.q || ''}
              onChange={(e) => handleFilterChange('q', e.target.value)}
              sx={{ flex: 1, minWidth: 200 }}
            />
            <Button variant="outlined" onClick={loadEntries} disabled={loading}>
              {formatMessage(messages.apply)}
            </Button>
          </Stack>

          {error && (
            <Typography color="error" sx={{ mb: 2 }}>
              {error.message}
            </Typography>
          )}

          <Paper variant="outlined">
            <TableContainer>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>{formatMessage(messages.date)}</TableCell>
                    <TableCell>{formatMessage(commonMessages.user)}</TableCell>
                    <TableCell>{formatMessage(messages.operation)}</TableCell>
                    <TableCell>{formatMessage(messages.targetType)}</TableCell>
                    <TableCell>{formatMessage(messages.targetId)}</TableCell>
                    <TableCell>{formatMessage(messages.note)}</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {loading ? (
                    <TableRow>
                      <TableCell colSpan={6} align="center" sx={{ py: 4 }}>
                        <CircularProgress size={24} />
                      </TableCell>
                    </TableRow>
                  ) : entries.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={6} align="center" sx={{ py: 4 }}>
                        <Typography color="text.secondary">{formatMessage(messages.empty)}</Typography>
                      </TableCell>
                    </TableRow>
                  ) : (
                    entries.map((entry) => (
                      <TableRow key={entry.id} hover>
                        <TableCell sx={{ whiteSpace: 'nowrap' }}>{formatTimestamp(formatDate, entry.createdOn)}</TableCell>
                        <TableCell>{entry.username}</TableCell>
                        <TableCell>{formatAuditValue(OPERATION_OPTIONS, entry.operation, formatMessage)}</TableCell>
                        <TableCell>{formatAuditValue(TARGET_TYPE_OPTIONS, entry.targetType, formatMessage)}</TableCell>
                        <TableCell
                          sx={{
                            fontFamily: 'monospace',
                            fontSize: '0.75rem',
                            maxWidth: 220,
                            overflow: 'hidden',
                            textOverflow: 'ellipsis'
                          }}
                        >
                          {entry.targetId}
                        </TableCell>
                        <TableCell>{entry.note || '—'}</TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </TableContainer>
            <TablePagination
              component="div"
              count={total}
              page={page}
              onPageChange={(_, nextPage) => setPage(nextPage)}
              rowsPerPage={pageSize}
              onRowsPerPageChange={(e) => {
                setPageSize(parseInt(e.target.value, 10));
                setPage(0);
              }}
              rowsPerPageOptions={[10, 25, 50, 100]}
              labelRowsPerPage={formatMessage(commonMessages.rowsPerPage)}
              labelDisplayedRows={({ from, to, count }) => formatMessage(commonMessages.displayedRows, { from, to, count })}
            />
          </Paper>
        </>
      )}
    </Box>
  );
};

export default AuditLogTab;
