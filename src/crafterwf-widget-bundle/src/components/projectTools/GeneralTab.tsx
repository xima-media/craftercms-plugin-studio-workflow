import * as React from 'react';
import { useCallback, useEffect, useRef, useState } from 'react';

import { Box, Button, CircularProgress, Stack, Typography } from '@mui/material';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import { defineMessages, useIntl } from 'react-intl';

import { ApiResponse, ApiResponseErrorState } from '@craftercms/studio-ui';
import useActiveSiteId from '@craftercms/studio-ui/hooks/useActiveSiteId';
import { getSchemaStatus, SchemaStatus } from '../../api/adminApi';
import { PluginApiError } from '../../api/pluginApi';
import { formatPluginApiError } from '../../api/pluginErrorMessages';
import SchemaInstallDialog from './SchemaInstallDialog';

const messages = defineMessages({
  workflowDatabase: {
    id: 'de.xima.craftercms.plugin.crafterwf.generalTab.workflowDatabase',
    defaultMessage: 'Workflow Database:'
  },
  notInstalled: {
    id: 'de.xima.craftercms.plugin.crafterwf.generalTab.notInstalled',
    defaultMessage: 'Not installed'
  },
  updateRequired: {
    id: 'de.xima.craftercms.plugin.crafterwf.generalTab.updateRequired',
    defaultMessage: 'Update required (version {version}, expected {latestVersion})'
  },
  upToDate: {
    id: 'de.xima.craftercms.plugin.crafterwf.generalTab.upToDate',
    defaultMessage: 'Up to date (version {version})'
  },
  install: {
    id: 'de.xima.craftercms.plugin.crafterwf.generalTab.install',
    defaultMessage: 'Install'
  },
  update: {
    id: 'de.xima.craftercms.plugin.crafterwf.generalTab.update',
    defaultMessage: 'Update'
  }
});

export interface GeneralTabProps {
  onSchemaReady?: () => void;
}

/**
 * Admin tab showing whether the workflow database is missing, needs an update or is up to date, and offering the
 * installation or update in the first two cases.
 *
 * @param props the callback fired whenever a status read or an installation finds the database up to date, see
 *   {@link GeneralTabProps}.
 * @return the tab, showing the error and no action when the status cannot be read.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
const GeneralTab = ({ onSchemaReady }: GeneralTabProps) => {
  const siteId = useActiveSiteId();
  const { formatMessage } = useIntl();
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState<SchemaStatus | null>(null);
  const [error, setError] = useState<ApiResponse>();
  const [installDialogOpen, setInstallDialogOpen] = useState(false);
  const onSchemaReadyRef = useRef(onSchemaReady);
  onSchemaReadyRef.current = onSchemaReady;

  const refreshStatus = useCallback(() => {
    if (!siteId) {
      return;
    }
    setLoading(true);
    setError(undefined);
    getSchemaStatus(siteId).subscribe({
      next: (result) => {
        setStatus(result);
        setLoading(false);
        if (result.upToDate) {
          onSchemaReadyRef.current?.();
        }
      },
      error(e: PluginApiError) {
        console.error(e);
        setLoading(false);
        setStatus(null);
        setError({ code: e.code, message: formatPluginApiError(e, formatMessage) } as ApiResponse);
      }
    });
  }, [siteId, formatMessage]);

  useEffect(() => {
    refreshStatus();
  }, [refreshStatus]);

  const handleInstalled = (result: SchemaStatus) => {
    setStatus(result);
    onSchemaReadyRef.current?.();
  };

  const handleDialogClose = () => {
    setInstallDialogOpen(false);
    refreshStatus();
  };

  return (
    <Box sx={{ p: 2, maxWidth: 720 }}>
      <Stack direction="row" alignItems="center" spacing={1} flexWrap="wrap">
        <Typography variant="body1" component="span">
          {formatMessage(messages.workflowDatabase)}
        </Typography>

        {loading && <CircularProgress size={18} />}

        {!loading && status?.upToDate && (
          <>
            <CheckCircleRoundedIcon color="success" fontSize="small" aria-hidden />
            <Typography variant="body1" component="span" color="success.main" fontWeight={500}>
              {formatMessage(messages.upToDate, { version: status.version })}
            </Typography>
          </>
        )}

        {!loading && status && !status.upToDate && (
          <>
            <Typography variant="body1" component="span" color="warning.main" fontWeight={500}>
              {status.installed
                ? formatMessage(messages.updateRequired, {
                    version: status.version,
                    latestVersion: status.latestVersion
                  })
                : formatMessage(messages.notInstalled)}
            </Typography>
            <Button variant="contained" size="small" onClick={() => setInstallDialogOpen(true)}>
              {formatMessage(status.installed ? messages.update : messages.install)}
            </Button>
          </>
        )}
      </Stack>

      {error && (
        <Box sx={{ mt: 2 }}>
          <ApiResponseErrorState error={error} />
        </Box>
      )}

      {siteId && (
        <SchemaInstallDialog
          open={installDialogOpen}
          siteId={siteId}
          onClose={handleDialogClose}
          onInstalled={handleInstalled}
        />
      )}
    </Box>
  );
};

export default GeneralTab;
