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

import { commonMessages } from '../../i18n/commonMessages';

type InstallPhase = 'installing' | 'success' | 'error';

const messages = defineMessages({
  installIncomplete: {
    id: 'de.xima.craftercms.plugin.crafterwf.schemaInstallDialog.installIncomplete',
    defaultMessage: 'Schema installation did not complete.'
  },
  installRequestFailed: {
    id: 'de.xima.craftercms.plugin.crafterwf.schemaInstallDialog.installRequestFailed',
    defaultMessage: 'Schema installation failed. Check Studio logs and database grants.'
  },
  title: {
    id: 'de.xima.craftercms.plugin.crafterwf.schemaInstallDialog.title',
    defaultMessage: 'Install workflow database'
  },
  installing: {
    id: 'de.xima.craftercms.plugin.crafterwf.schemaInstallDialog.installing',
    defaultMessage: 'Creating schema and tables…'
  },
  installComplete: {
    id: 'de.xima.craftercms.plugin.crafterwf.schemaInstallDialog.installComplete',
    defaultMessage: 'Installation complete'
  },
  schemaReady: {
    id: 'de.xima.craftercms.plugin.crafterwf.schemaInstallDialog.schemaReady',
    defaultMessage: 'Schema <strong>{schemaName}</strong> is ready (version {version}).'
  },
  installFailed: {
    id: 'de.xima.craftercms.plugin.crafterwf.schemaInstallDialog.installFailed',
    defaultMessage: 'Installation failed'
  }
});

export interface SchemaInstallDialogProps {
  open: boolean;
  siteId: string;
  onClose: () => void;
  onInstalled: (status: SchemaStatus) => void;
}

/**
 * Dialog that installs the workflow database as soon as it opens and shows the progress, the result or the error.
 *
 * @param props dialog state, target site and callbacks, see {@link SchemaInstallDialogProps}.
 * @return the dialog, which calls `onInstalled` only when the returned status reports the database installed.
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
      next: (response) => {
        const result = response.response.result as SchemaStatus;
        setStatus(result);
        if (result.installed) {
          setPhase('success');
          onInstalledRef.current(result);
        } else {
          setPhase('error');
          setError({
            code: '?',
            message:
              [result.error, result.detail].filter(Boolean).join(' — ') || formatMessage(messages.installIncomplete)
          } as ApiResponse);
        }
      },
      error(e) {
        console.error(e);
        setPhase('error');
        setError(
          e.response?.response ??
            ({
              code: '?',
              message: formatMessage(messages.installRequestFailed)
            } as ApiResponse)
        );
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
            {status?.remedialAction && (
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                {status.remedialAction}
              </Typography>
            )}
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
