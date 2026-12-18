import * as React from 'react';

import {
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Stack,
  Typography
} from '@mui/material';
import BlockRoundedIcon from '@mui/icons-material/BlockRounded';
import { defineMessages, useIntl } from 'react-intl';

import { WorkflowBypassStudioAction, WorkflowBypassViolation } from '../../api/bypassApi';
import { commonMessages } from '../../i18n/commonMessages';

export interface WorkflowBypassDialogProps {
  open: boolean;
  checking?: boolean;
  action: WorkflowBypassStudioAction;
  violations: WorkflowBypassViolation[];
  /** Message shown instead of the violations when the action is blocked for another reason, null for none. */
  notice?: string | null;
  onClose: () => void;
}

const messages = defineMessages({
  checkingTitle: {
    id: 'de.xima.craftercms.plugin.crafterwf.workflowBypassDialog.checkingTitle',
    defaultMessage: 'Checking workflow…'
  },
  blockedTitle: {
    id: 'de.xima.craftercms.plugin.crafterwf.workflowBypassDialog.blockedTitle',
    defaultMessage: '{action, select, request_publish {Submitting} reject {Rejecting} other {Publishing}} not possible'
  },
  checkingText: {
    id: 'de.xima.craftercms.plugin.crafterwf.workflowBypassDialog.checkingText',
    defaultMessage: 'Checking whether this content is in an active workflow package…'
  },
  blockedText: {
    id: 'de.xima.craftercms.plugin.crafterwf.workflowBypassDialog.blockedText',
    defaultMessage:
      'This content belongs to a workflow and cannot be {action, select, reject {rejected} other {published}} outside of it.'
  },
  violationWorkflow: {
    id: 'de.xima.craftercms.plugin.crafterwf.workflowBypassDialog.violationWorkflow',
    defaultMessage: '<strong>Workflow:</strong> {name}'
  },
  violationCurrentStep: {
    id: 'de.xima.craftercms.plugin.crafterwf.workflowBypassDialog.violationCurrentStep',
    defaultMessage: '<strong>Current step:</strong> {name}'
  }
});

/**
 * Dialog shown while the guard checks an intercepted Studio action and, if the action bypasses a workflow, telling the
 * user that it is blocked and which packages hold the content, or why it is blocked without a check.
 *
 * @param props the dialog state, the violations or notice and the close callback, see {@link WorkflowBypassDialogProps}.
 * @returns the dialog, which offers only cancelling while checking and closing once the action is blocked.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
const WorkflowBypassDialog = ({
  open,
  checking = false,
  action,
  violations,
  notice = null,
  onClose
}: WorkflowBypassDialogProps) => {
  const { formatMessage } = useIntl();

  return (
    <Dialog
      open={open}
      onClose={checking ? undefined : onClose}
      maxWidth="sm"
      fullWidth
      sx={{ zIndex: (theme) => theme.zIndex.modal + 20 }}
    >
      <DialogTitle sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        {checking ? <CircularProgress size={22} /> : <BlockRoundedIcon color="error" />}
        {formatMessage(checking ? messages.checkingTitle : messages.blockedTitle, { action })}
      </DialogTitle>
      <DialogContent dividers>
        {checking ? (
          <Typography variant="body2" color="text.secondary">
            {formatMessage(messages.checkingText)}
          </Typography>
        ) : notice ? (
          <Typography variant="body2" color="text.secondary">
            {notice}
          </Typography>
        ) : (
          <Stack spacing={2}>
            <Typography variant="body2" color="text.secondary">
              {formatMessage(messages.blockedText, { action })}
            </Typography>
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
          </Stack>
        )}
      </DialogContent>
      <DialogActions>
        {checking ? (
          <Button onClick={onClose}>{formatMessage(commonMessages.cancel)}</Button>
        ) : (
          <Button variant="contained" onClick={onClose}>
            {formatMessage(commonMessages.close)}
          </Button>
        )}
      </DialogActions>
    </Dialog>
  );
};

export default WorkflowBypassDialog;
