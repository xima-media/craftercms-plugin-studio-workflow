import * as React from 'react';
import { useState } from 'react';

import {
  Alert,
  Button,
  Checkbox,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControlLabel,
  Stack,
  Typography
} from '@mui/material';
import BlockRoundedIcon from '@mui/icons-material/BlockRounded';
import WarningAmberRoundedIcon from '@mui/icons-material/WarningAmberRounded';
import { defineMessages, useIntl } from 'react-intl';

import { WorkflowBypassStudioAction, WorkflowBypassViolation } from '../../api/bypassApi';
import { commonMessages } from '../../i18n/commonMessages';

export interface WorkflowBypassDialogProps {
  open: boolean;
  checking?: boolean;
  action: WorkflowBypassStudioAction;
  allowUiBypass: boolean;
  violations: WorkflowBypassViolation[];
  acknowledging?: boolean;
  onCancel(): void;
  onConfirm(): void;
}

const messages = defineMessages({
  checkingTitle: {
    id: 'org.rd.plugin.crafterwf.workflowBypassDialog.checkingTitle',
    defaultMessage: 'Checking workflow…'
  },
  bypassWarningTitle: {
    id: 'org.rd.plugin.crafterwf.workflowBypassDialog.bypassWarningTitle',
    defaultMessage: 'Workflow bypass warning'
  },
  blockedTitle: {
    id: 'org.rd.plugin.crafterwf.workflowBypassDialog.blockedTitle',
    defaultMessage: '{action, select, request_publish {Submitting} reject {Rejecting} other {Publishing}} not possible'
  },
  checkingText: {
    id: 'org.rd.plugin.crafterwf.workflowBypassDialog.checkingText',
    defaultMessage: 'Checking whether this content is in an active workflow package…'
  },
  bypassWarningText: {
    id: 'org.rd.plugin.crafterwf.workflowBypassDialog.bypassWarningText',
    defaultMessage:
      'This content belongs to a workflow and should not be {action, select, reject {rejected} other {published}} outside of it. Review the details below. You may continue after acknowledging this warning.'
  },
  blockedText: {
    id: 'org.rd.plugin.crafterwf.workflowBypassDialog.blockedText',
    defaultMessage:
      'This content belongs to a workflow and cannot be {action, select, reject {rejected} other {published}} outside of it.'
  },
  violationWorkflow: {
    id: 'org.rd.plugin.crafterwf.workflowBypassDialog.violationWorkflow',
    defaultMessage: '<strong>Workflow:</strong> {name}'
  },
  violationCurrentStep: {
    id: 'org.rd.plugin.crafterwf.workflowBypassDialog.violationCurrentStep',
    defaultMessage: '<strong>Current step:</strong> {name}'
  },
  acknowledgeLabel: {
    id: 'org.rd.plugin.crafterwf.workflowBypassDialog.acknowledgeLabel',
    defaultMessage:
      'I understand that I am {action, select, request_publish {submitting} reject {rejecting} other {publishing}} this content outside the workflow.'
  },
  continue: {
    id: 'org.rd.plugin.crafterwf.workflowBypassDialog.continue',
    defaultMessage: 'Continue'
  }
});

/**
 * Dialog shown when a Studio submission, which the guard intercepts on every step, or a publish or rejection outside a
 * publish step hits content in a package, blocking the action or, if the workflow allows it, letting the user continue.
 *
 * @param props the dialog state, the violations found and the callbacks, see {@link WorkflowBypassDialogProps}.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
const WorkflowBypassDialog = ({
  open,
  checking = false,
  action,
  allowUiBypass,
  violations,
  acknowledging = false,
  onCancel,
  onConfirm
}: WorkflowBypassDialogProps) => {
  const { formatMessage } = useIntl();
  const [acknowledged, setAcknowledged] = useState(false);

  React.useEffect(() => {
    if (open) {
      setAcknowledged(false);
    }
  }, [open, violations, allowUiBypass]);

  const primaryMessage = violations[0]?.warningMessage;

  return (
    <Dialog
      open={open}
      onClose={acknowledging || checking ? undefined : onCancel}
      maxWidth="sm"
      fullWidth
      sx={{ zIndex: (theme) => theme.zIndex.modal + 20 }}
    >
      <DialogTitle sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        {checking ? (
          <CircularProgress size={22} />
        ) : allowUiBypass ? (
          <WarningAmberRoundedIcon color="warning" />
        ) : (
          <BlockRoundedIcon color="error" />
        )}
        {formatMessage(
          checking ? messages.checkingTitle : allowUiBypass ? messages.bypassWarningTitle : messages.blockedTitle,
          { action }
        )}
      </DialogTitle>
      <DialogContent dividers>
        {checking ? (
          <Typography variant="body2" color="text.secondary">
            {formatMessage(messages.checkingText)}
          </Typography>
        ) : (
        <Stack spacing={2}>
          <Typography variant="body2" color="text.secondary">
            {formatMessage(allowUiBypass ? messages.bypassWarningText : messages.blockedText, { action })}
          </Typography>
          {primaryMessage && (
            <Alert severity={allowUiBypass ? 'warning' : 'error'} sx={{ alignItems: 'flex-start' }}>
              {primaryMessage}
            </Alert>
          )}
          {violations.map((violation) => (
            <Stack
              key={`${violation.packageId}-${violation.contentPath}`}
              spacing={0.5}
              sx={(theme) => ({
                p: 1.5,
                borderRadius: 1,
                border: `1px solid ${theme.palette.divider}`
              })}
            >
              <Typography variant="subtitle2">{violation.packageTitle}</Typography>
              <Typography variant="body2">
                {formatMessage(messages.violationWorkflow, {
                  name: violation.workflowName,
                  strong: (chunks) => <strong>{chunks}</strong>
                })}
              </Typography>
              <Typography variant="body2">
                {formatMessage(messages.violationCurrentStep, {
                  name: violation.currentStepName,
                  strong: (chunks) => <strong>{chunks}</strong>
                })}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {violation.contentPath}
              </Typography>
            </Stack>
          ))}
          {allowUiBypass && (
            <FormControlLabel
              control={
                <Checkbox
                  checked={acknowledged}
                  onChange={(e) => setAcknowledged(e.target.checked)}
                  disabled={acknowledging}
                />
              }
              label={formatMessage(messages.acknowledgeLabel, { action })}
            />
          )}
        </Stack>
        )}
      </DialogContent>
      <DialogActions>
        {checking ? (
          <Button onClick={onCancel} disabled={acknowledging}>
            {formatMessage(commonMessages.cancel)}
          </Button>
        ) : allowUiBypass ? (
          <>
            <Button onClick={onCancel} disabled={acknowledging}>
              {formatMessage(commonMessages.cancel)}
            </Button>
            <Button
              variant="contained"
              color="warning"
              disabled={!acknowledged || acknowledging}
              onClick={onConfirm}
            >
              {formatMessage(messages.continue)}
            </Button>
          </>
        ) : (
          <Button variant="contained" onClick={onCancel}>
            {formatMessage(commonMessages.close)}
          </Button>
        )}
      </DialogActions>
    </Dialog>
  );
};

export default WorkflowBypassDialog;
