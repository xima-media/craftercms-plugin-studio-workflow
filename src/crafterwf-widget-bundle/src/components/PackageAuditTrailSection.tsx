import * as React from 'react';
import { useCallback, useEffect, useState } from 'react';

import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  CircularProgress,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TableSortLabel,
  Typography
} from '@mui/material';
import ExpandMoreRoundedIcon from '@mui/icons-material/ExpandMoreRounded';
import { defineMessages, IntlShape, useIntl } from 'react-intl';

import useActiveSiteId from '@craftercms/studio-ui/hooks/useActiveSiteId';
import { AuditLogEntry, AuditLogSearchParams, listPackageAuditLog } from '../api/auditApi';
import { UserAvatarFromUsername } from './users/studioUserDisplay';
import { commonMessages } from '../i18n/commonMessages';

type SortableColumn = NonNullable<AuditLogSearchParams['sortBy']>;

const DEFAULT_PAGE_SIZE = 10;

const messages = defineMessages({
  rowsPerPage: {
    id: 'de.xima.craftercms.plugin.crafterwf.packageAuditTrailSection.rowsPerPage',
    defaultMessage: 'Rows:'
  },
  loadFailed: {
    id: 'de.xima.craftercms.plugin.crafterwf.packageAuditTrailSection.loadFailed',
    defaultMessage: 'Unable to load audit trail.'
  },
  auditTrail: {
    id: 'de.xima.craftercms.plugin.crafterwf.packageAuditTrailSection.auditTrail',
    defaultMessage: 'Audit trail'
  },
  packageAuditTrail: {
    id: 'de.xima.craftercms.plugin.crafterwf.packageAuditTrailSection.packageAuditTrail',
    defaultMessage: 'Package audit trail'
  },
  date: {
    id: 'de.xima.craftercms.plugin.crafterwf.packageAuditTrailSection.date',
    defaultMessage: 'Date'
  },
  operation: {
    id: 'de.xima.craftercms.plugin.crafterwf.packageAuditTrailSection.operation',
    defaultMessage: 'Operation'
  },
  note: {
    id: 'de.xima.craftercms.plugin.crafterwf.packageAuditTrailSection.note',
    defaultMessage: 'Note'
  },
  noEntries: {
    id: 'de.xima.craftercms.plugin.crafterwf.packageAuditTrailSection.noEntries',
    defaultMessage: 'No audit entries for this package.'
  },
  unknownUser: {
    id: 'de.xima.craftercms.plugin.crafterwf.packageAuditTrailSection.unknownUser',
    defaultMessage: 'unknown'
  }
});

/**
 * Formats an audit entry timestamp as date and time in the user's Studio language.
 *
 * @param value ISO timestamp, may be empty
 * @param formatDate the date formatter of the current intl instance
 * @return the formatted value, a dash for no value, or the input unchanged when it does not parse
 */
function formatEntryDate(value: string | undefined, formatDate: IntlShape['formatDate']) {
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

function formatOperation(operation: string) {
  return operation.replace(/_/g, ' ');
}

export interface PackageAuditTrailSectionProps {
  packageId: string;
  refreshKey?: number;
}

/**
 * Collapsible, sortable and paginated audit trail of one package, loaded only while expanded.
 *
 * @param props the package and a reload trigger, see {@link PackageAuditTrailSectionProps}.
 * @return the section, showing an error state instead of the table when loading fails.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
const PackageAuditTrailSection = ({ packageId, refreshKey = 0 }: PackageAuditTrailSectionProps) => {
  const siteId = useActiveSiteId();
  const { formatMessage, formatDate } = useIntl();
  const [expanded, setExpanded] = useState(false);
  const [loading, setLoading] = useState(false);
  const [entries, setEntries] = useState<AuditLogEntry[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);
  const [sortBy, setSortBy] = useState<SortableColumn>('createdOn');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [error, setError] = useState<string>();

  const loadEntries = useCallback(() => {
    if (!siteId || !packageId) {
      return;
    }
    setLoading(true);
    setError(undefined);
    listPackageAuditLog(siteId, packageId, page + 1, pageSize, sortBy, sortOrder).subscribe({
      next: (response) => {
        const result = response.response?.result;
        setEntries(result?.entries ?? []);
        setTotal(result?.total ?? 0);
        setLoading(false);
      },
      error(e) {
        console.error(e);
        setEntries([]);
        setTotal(0);
        setLoading(false);
        setError(e.response?.response?.message || formatMessage(messages.loadFailed));
      }
    });
  }, [siteId, packageId, page, pageSize, sortBy, sortOrder, refreshKey, formatMessage]);

  useEffect(() => {
    setExpanded(false);
    setPage(0);
    setPageSize(DEFAULT_PAGE_SIZE);
    setSortBy('createdOn');
    setSortOrder('desc');
    setEntries([]);
    setTotal(0);
    setError(undefined);
  }, [packageId]);

  useEffect(() => {
    if (!expanded) {
      return;
    }
    loadEntries();
  }, [expanded, loadEntries]);

  const handleAccordionChange = (_event: React.SyntheticEvent, isExpanded: boolean) => {
    setExpanded(isExpanded);
    if (isExpanded) {
      setPage(0);
    }
  };

  const handleSort = (column: SortableColumn) => {
    setPage(0);
    if (sortBy === column) {
      setSortOrder((current) => (current === 'asc' ? 'desc' : 'asc'));
      return;
    }
    setSortBy(column);
    setSortOrder(column === 'createdOn' ? 'desc' : 'asc');
  };

  const sortDirection = (column: SortableColumn): 'asc' | 'desc' => (sortBy === column ? sortOrder : 'asc');

  const renderSortLabel = (column: SortableColumn, label: string, alignRight = false) => (
    <TableSortLabel
      active={sortBy === column}
      direction={sortDirection(column)}
      onClick={() => handleSort(column)}
      sx={alignRight ? { ml: 'auto' } : undefined}
    >
      {label}
    </TableSortLabel>
  );

  return (
    <Accordion
      expanded={expanded}
      onChange={handleAccordionChange}
      disableGutters
      sx={{
        border: 1,
        borderColor: 'divider',
        borderRadius: '8px !important',
        '&:before': { display: 'none' },
        overflow: 'hidden',
        bgcolor: 'background.paper'
      }}
    >
      <AccordionSummary
        expandIcon={<ExpandMoreRoundedIcon />}
        sx={{ minHeight: 44, '& .MuiAccordionSummary-content': { my: 0.5 } }}
      >
        <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
          {formatMessage(messages.auditTrail)}
        </Typography>
      </AccordionSummary>
      <AccordionDetails sx={{ pt: 0, px: 1.5, pb: 1.5 }}>
        {error ? (
          <Typography variant="body2" color="error" sx={{ py: 0.5 }}>
            {error}
          </Typography>
        ) : (
          <Paper variant="outlined" sx={{ overflow: 'hidden' }}>
            <TableContainer>
              <Table size="small" aria-label={formatMessage(messages.packageAuditTrail)}>
                <TableHead>
                  <TableRow sx={{ bgcolor: 'action.hover' }}>
                    <TableCell sx={{ fontWeight: 600, whiteSpace: 'nowrap' }}>
                      {renderSortLabel('createdOn', formatMessage(messages.date))}
                    </TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>
                      {renderSortLabel('username', formatMessage(commonMessages.user))}
                    </TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>
                      {renderSortLabel('operation', formatMessage(messages.operation))}
                    </TableCell>
                    <TableCell sx={{ fontWeight: 600, width: '50%' }}>
                      {renderSortLabel('note', formatMessage(messages.note))}
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {loading && entries.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={4} align="center" sx={{ py: 3 }}>
                        <CircularProgress size={22} />
                      </TableCell>
                    </TableRow>
                  ) : entries.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={4} align="center" sx={{ py: 3 }}>
                        <Typography variant="body2" color="text.secondary">
                          {formatMessage(messages.noEntries)}
                        </Typography>
                      </TableCell>
                    </TableRow>
                  ) : (
                    entries.map((entry) => (
                      <TableRow key={entry.id} hover>
                        <TableCell sx={{ whiteSpace: 'nowrap', verticalAlign: 'top' }}>
                          {formatEntryDate(entry.createdOn, formatDate)}
                        </TableCell>
                        <TableCell sx={{ verticalAlign: 'top' }}>
                          {entry.username ? (
                            <UserAvatarFromUsername username={entry.username} size={22} />
                          ) : (
                            formatMessage(messages.unknownUser)
                          )}
                        </TableCell>
                        <TableCell sx={{ textTransform: 'capitalize', verticalAlign: 'top' }}>
                          {formatOperation(entry.operation)}
                        </TableCell>
                        <TableCell
                          sx={{
                            verticalAlign: 'top',
                            whiteSpace: 'pre-wrap',
                            wordBreak: 'break-word'
                          }}
                        >
                          {entry.note || '—'}
                        </TableCell>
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
              onRowsPerPageChange={(event) => {
                setPageSize(parseInt(event.target.value, 10));
                setPage(0);
              }}
              rowsPerPageOptions={[5, 10, 25]}
              labelRowsPerPage={formatMessage(messages.rowsPerPage)}
              labelDisplayedRows={({ from, to, count }) =>
                formatMessage(commonMessages.displayedRows, { from, to, count })
              }
              sx={{
                borderTop: 1,
                borderColor: 'divider',
                '.MuiTablePagination-toolbar': { minHeight: 44, px: 1 }
              }}
            />
            {loading && entries.length > 0 && (
              <Box sx={{ display: 'flex', justifyContent: 'center', py: 0.75, borderTop: 1, borderColor: 'divider' }}>
                <CircularProgress size={18} />
              </Box>
            )}
          </Paper>
        )}
      </AccordionDetails>
    </Accordion>
  );
};

export default PackageAuditTrailSection;
