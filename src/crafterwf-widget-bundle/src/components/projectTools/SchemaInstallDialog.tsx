import * as React from 'react';
import { useEffect, useRef, useState } from 'react';

import {
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Stack,
  Typography
} from '@mui/material';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import ErrorOutlineRoundedIcon from '@mui/icons-material/ErrorOutlineRounded';
import { defineMessages, useIntl } from 'react-intl';

import { ApiResponse, ApiResponseErrorState } from '@craftercms/studio-ui';
import { installSchema, SchemaStatus } from '../../api/adminApi';
import { PluginApiError } from '../../api/pluginApi';
import { formatPluginApiError } from '../../api/pluginErrorMessages';
import { commonMessages } from '../../i18n/commonMessages';

type InstallPhase = 'installing' | 'success' | 'error';

const messages = defineMessages({
  installIncomplete: {
    id: 'de.xima.craftercms.plugin.crafterwf.schemaInstallDialog.installIncomplete',
    defaultMessage: 'The workflow database is still not up to date.'
  },
  title: {
    id: 'de.xima.craftercms.plugin.crafterwf.schemaInstallDialog.title',
    defaultMessage: 'Install or update workflow database'
  },
  installing: {
    id: 'de.xima.craftercms.plugin.crafterwf.schemaInstallDialog.installing',
    defaultMessage: 'Creating or updating schema and tables…'
  },
  installComplete: {
    id: 'de.xima.craftercms.plugin.crafterwf.schemaInstallDialog.installComplete',
    defaultMessage: 'Workflow database is up to date'
  },
  schemaReady: {
    id: 'de.xima.craftercms.plugin.crafterwf.schemaInstallDialog.schemaReady',
    defaultMessage: 'Schema <strong>{schemaName}</strong> is ready (version {version}).'
  },
  installFailed: {
    id: 'de.xima.craftercms.plugin.crafterwf.schemaInstallDialog.installFailed',
    defaultMessage: 'Installation or update failed'
  }
});

export interface SchemaInstallDialogProps {
  open: boolean;
  siteId: string;
  onClose: () => void;
  onInstalled: (status: SchemaStatus) => void;
}

/**
 * Dialog that installs or updates the workflow database as soon as it opens and shows the progress, the result or the
 * error.
 *
 * @param props dialog state, target site and callbacks, see {@link SchemaInstallDialogProps}.
 * @return the dialog, which calls `onInstalled` only when the returned status reports the database up to date.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
const SchemaInstallDialog = ({ open, siteId, onClose, onInstalled }: SchemaInstallDialogProps) => {
  const { formatMessage } = useIntl();
  const [phase, setPhase] = useState<InstallPhase>('installing');
  const [status, setStatus] = useState<SchemaStatus | null>(null);
  const [error, setError] = useState<ApiResponse>();
  const onInstalledRef = useRef(onInstalled);
  onInstalledRef.current = onInstalled;

  useEffect(() => {
    if (!open || !siteId) {
      return;
    }
    setPhase('installing');
    setStatus(null);
    setError(undefined);

    const sub = installSchema(siteId).subscribe({
      next: (result) => {
        setStatus(result);
        if (result.upToDate) {
          setPhase('success');
          onInstalledRef.current(result);
        } else {
          setPhase('error');
          setError({ code: '?', message: formatMessage(messages.installIncomplete) } as ApiResponse);
        }
      },
      error(e: PluginApiError) {
        console.error(e);
        setPhase('error');
        setError({ code: e.code, message: formatPluginApiError(e, formatMessage) } as ApiResponse);
      }
    });

    return () => sub.unsubscribe();
  }, [open, siteId]);

  const canClose = phase !== 'installing';

  return (
    <Dialog open={open} onClose={canClose ? onClose : undefined} maxWidth="sm" fullWidth>
      <DialogTitle>{formatMessage(messages.title)}</DialogTitle>
      <DialogContent>
        {phase === 'installing' && (
          <Stack direction="row" spacing={2} alignItems="center" sx={{ py: 2 }}>
            <CircularProgress size={28} />
            <Typography variant="body2">{formatMessage(messages.installing)}</Typography>
          </Stack>
        )}

        {phase === 'success' && status && (
          <Stack spacing={1.5} sx={{ py: 1 }}>
            <Stack direction="row" spacing={1} alignItems="center">
              <CheckCircleRoundedIcon color="success" />
              <Typography variant="body1" fontWeight={600}>
                {formatMessage(messages.installComplete)}
              </Typography>
            </Stack>
            <Typography variant="body2" color="text.secondary">
              {formatMessage(messages.schemaReady, {
                schemaName: status.schemaName,
                version: status.version,
                strong: (chunks) => <strong>{chunks}</strong>
              })}
            </Typography>
          </Stack>
        )}

        {phase === 'error' && (
          <Box sx={{ py: 1 }}>
            <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
              <ErrorOutlineRoundedIcon color="error" />
              <Typography variant="body1" fontWeight={600}>
                {formatMessage(messages.installFailed)}
              </Typography>
            </Stack>
            {error && <ApiResponseErrorState error={error} />}
          </Box>
        )}
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} disabled={!canClose} variant="contained">
          {formatMessage(commonMessages.close)}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default SchemaInstallDialog;
