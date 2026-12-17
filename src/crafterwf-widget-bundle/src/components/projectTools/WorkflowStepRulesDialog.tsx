import * as React from 'react';
import { useEffect, useMemo, useState } from 'react';
import {
  Autocomplete,
  Box,
  Chip,
  FormControl,
  FormControlLabel,
  Radio,
  RadioGroup,
  Stack,
  TextField,
  Typography
} from '@mui/material';
import { defineMessages, useIntl } from 'react-intl';
import { ApiResponse, ApiResponseErrorState } from '@craftercms/studio-ui';
import EnhancedDialog from '@craftercms/studio-ui/components/EnhancedDialog';
import DialogBody from '@craftercms/studio-ui/components/DialogBody';
import DialogFooter from '@craftercms/studio-ui/components/DialogFooter';
import PrimaryButton from '@craftercms/studio-ui/components/PrimaryButton';
import SecondaryButton from '@craftercms/studio-ui/components/SecondaryButton';
import useActiveSiteId from '@craftercms/studio-ui/hooks/useActiveSiteId';
import { listSiteRoles } from '../../api/adminApi';
import { PluginApiError } from '../../api/pluginApi';
import { formatPluginApiError } from '../../api/pluginErrorMessages';
import { StepContentRule, StepContentRuleMode } from '../../stepRules';
import { commonMessages } from '../../i18n/commonMessages';

export interface WorkflowStepRulesDialogProps {
  /** Open state, as `useEnhancedDialogState` of the caller holds it. */
  open: boolean;
  stepName: string;
  /** The step's responsible roles when the dialog opens. */
  responsibleRoles: string[];
  /** The step's content rule when the dialog opens. */
  contentRule: StepContentRule;
  onClose: () => void;
  /** Called once the dialog has closed and its content is gone. */
  onClosed?: () => void;
  /** Receives the edited rules, the dialog does not save them itself. */
  onSave: (responsibleRoles: string[], contentRule: StepContentRule) => void;
}

const messages = defineMessages({
  dialogTitle: {
    id: 'de.xima.craftercms.plugin.crafterwf.workflowStepRulesDialog.dialogTitle',
    defaultMessage: 'Step rules: {stepName}'
  },
  responsibleRolesHeading: {
    id: 'de.xima.craftercms.plugin.crafterwf.workflowStepRulesDialog.responsibleRolesHeading',
    defaultMessage: 'Responsible roles'
  },
  responsibleRolesHint: {
    id: 'de.xima.craftercms.plugin.crafterwf.workflowStepRulesDialog.responsibleRolesHint',
    defaultMessage:
      'Only users with one of these roles can move packages out of this step through the configured transitions. ' +
      'Without a selection, anyone can.'
  },
  responsibleRoles: {
    id: 'de.xima.craftercms.plugin.crafterwf.workflowStepRulesDialog.responsibleRoles',
    defaultMessage: 'Responsible roles'
  },
  selectRoles: {
    id: 'de.xima.craftercms.plugin.crafterwf.workflowStepRulesDialog.selectRoles',
    defaultMessage: 'Select roles'
  },
  contentHeading: {
    id: 'de.xima.craftercms.plugin.crafterwf.workflowStepRulesDialog.contentHeading',
    defaultMessage: 'Content'
  },
  contentHint: {
    id: 'de.xima.craftercms.plugin.crafterwf.workflowStepRulesDialog.contentHint',
    defaultMessage:
      'Every content item attached to the package must match at least one path pattern or content type when restricted.'
  },
  allContent: {
    id: 'de.xima.craftercms.plugin.crafterwf.workflowStepRulesDialog.allContent',
    defaultMessage: 'All content'
  },
  matchingContentOnly: {
    id: 'de.xima.craftercms.plugin.crafterwf.workflowStepRulesDialog.matchingContentOnly',
    defaultMessage: 'Only matching paths or content types'
  },
  pathPatterns: {
    id: 'de.xima.craftercms.plugin.crafterwf.workflowStepRulesDialog.pathPatterns',
    defaultMessage: 'Path patterns'
  },
  pathPatternsHelp: {
    id: 'de.xima.craftercms.plugin.crafterwf.workflowStepRulesDialog.pathPatternsHelp',
    defaultMessage: 'One pattern per line. Use * and ** wildcards.'
  },
  contentTypes: {
    id: 'de.xima.craftercms.plugin.crafterwf.workflowStepRulesDialog.contentTypes',
    defaultMessage: 'Content types'
  },
  contentTypesHelp: {
    id: 'de.xima.craftercms.plugin.crafterwf.workflowStepRulesDialog.contentTypesHelp',
    defaultMessage: 'One content type per line (e.g. /page/article).'
  },
  apply: {
    id: 'de.xima.craftercms.plugin.crafterwf.workflowStepRulesDialog.apply',
    defaultMessage: 'Apply'
  }
});

/**
 * Dialog for the rules of one workflow step: which Studio roles of the site are responsible for it and which content
 * paths and types it accepts, starting from the given rules whenever it opens.
 *
 * @param props dialog state, the step's current rules and the callbacks, see {@link WorkflowStepRulesDialogProps}.
 * @returns the dialog, which hands the edited rules to `onSave` without saving them itself.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
const WorkflowStepRulesDialog = ({
  open,
  stepName,
  responsibleRoles,
  contentRule,
  onClose,
  onClosed,
  onSave
}: WorkflowStepRulesDialogProps) => {
  const { formatMessage } = useIntl();
  return (
    <EnhancedDialog
      open={open}
      onClose={onClose}
      onClosed={onClosed}
      maxWidth="sm"
      title={formatMessage(messages.dialogTitle, { stepName })}
    >
      <WorkflowStepRulesDialogContainer responsibleRoles={responsibleRoles} contentRule={contentRule} onSave={onSave} />
    </EnhancedDialog>
  );
};

interface WorkflowStepRulesDialogContainerProps {
  responsibleRoles: string[];
  contentRule: StepContentRule;
  onSave: WorkflowStepRulesDialogProps['onSave'];
  /** Injected by `EnhancedDialog`, which clones its child with it. */
  onClose?: () => void;
}

/**
 * Body and footer of the rules dialog, mounted anew each time the dialog opens, which loads the site's roles and offers
 * them together with saved roles the role mapping no longer names, so that these stay visible and removable.
 *
 * @param props the step's current rules and the callbacks, see {@link WorkflowStepRulesDialogContainerProps}.
 * @returns the dialog content, a failed role lookup shows its error and limits the choice to the saved roles.
 */
const WorkflowStepRulesDialogContainer = ({
  responsibleRoles: initialResponsibleRoles,
  contentRule: initialContentRule,
  onSave,
  onClose
}: WorkflowStepRulesDialogContainerProps) => {
  const { formatMessage } = useIntl();
  const siteId = useActiveSiteId();
  const [responsibleRoles, setResponsibleRoles] = useState<string[]>(initialResponsibleRoles);
  const [contentMode, setContentMode] = useState<StepContentRuleMode>(initialContentRule.mode);
  const [pathPatterns, setPathPatterns] = useState((initialContentRule.pathPatterns ?? []).join('\n'));
  const [contentTypes, setContentTypes] = useState((initialContentRule.contentTypes ?? []).join('\n'));
  const [siteRoles, setSiteRoles] = useState<string[]>([]);
  const [rolesError, setRolesError] = useState<ApiResponse>();

  useEffect(() => {
    const subscription = listSiteRoles(siteId).subscribe({
      next({ roles }) {
        setSiteRoles(roles ?? []);
      },
      error(e: PluginApiError) {
        setRolesError({ code: e.code, message: formatPluginApiError(e, formatMessage) } as ApiResponse);
      }
    });
    return () => subscription.unsubscribe();
  }, [siteId, formatMessage]);

  const roleOptions = useMemo(() => {
    // The server compares role names case-insensitively, so a saved role only differing in case is no orphan.
    const knownRoles = new Set(siteRoles.map((role) => role.toLowerCase()));
    return [...siteRoles, ...initialResponsibleRoles.filter((role) => !knownRoles.has(role.toLowerCase()))];
  }, [siteRoles, initialResponsibleRoles]);

  const parseMultiline = (value: string): string[] =>
    value
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean);

  const handleSave = () => {
    onSave(responsibleRoles, {
      mode: contentMode,
      pathPatterns: contentMode === 'all' ? [] : parseMultiline(pathPatterns),
      contentTypes: contentMode === 'all' ? [] : parseMultiline(contentTypes)
    });
    onClose?.();
  };

  return (
    <>
      <DialogBody>
        <Stack spacing={2.5}>
          <Box>
            <Typography variant="subtitle2" fontWeight={600} gutterBottom>
              {formatMessage(messages.responsibleRolesHeading)}
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
              {formatMessage(messages.responsibleRolesHint)}
            </Typography>
            {rolesError && <ApiResponseErrorState error={rolesError} />}
            <Autocomplete<string, true, false, false>
              multiple
              options={roleOptions}
              value={responsibleRoles}
              onChange={(_, value) => setResponsibleRoles(value)}
              isOptionEqualToValue={(option, value) => option.toLowerCase() === value.toLowerCase()}
              renderTags={(value, getTagProps) =>
                value.map((role, index) => <Chip {...getTagProps({ index })} key={role} label={role} size="small" />)
              }
              renderInput={(params) => (
                <TextField
                  {...params}
                  label={formatMessage(messages.responsibleRoles)}
                  placeholder={formatMessage(messages.selectRoles)}
                  size="small"
                  sx={{ mt: 1 }}
                />
              )}
            />
          </Box>

          <Box>
            <Typography variant="subtitle2" fontWeight={600} gutterBottom>
              {formatMessage(messages.contentHeading)}
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
              {formatMessage(messages.contentHint)}
            </Typography>
            <FormControl component="fieldset" variant="standard">
              <RadioGroup value={contentMode} onChange={(e) => setContentMode(e.target.value as StepContentRuleMode)}>
                <FormControlLabel
                  value="all"
                  control={<Radio size="small" />}
                  label={formatMessage(messages.allContent)}
                />
                <FormControlLabel
                  value="any"
                  control={<Radio size="small" />}
                  label={formatMessage(messages.matchingContentOnly)}
                />
              </RadioGroup>
            </FormControl>
            {contentMode === 'any' && (
              <Stack spacing={1.5} sx={{ mt: 1 }}>
                <TextField
                  label={formatMessage(messages.pathPatterns)}
                  value={pathPatterns}
                  onChange={(e) => setPathPatterns(e.target.value)}
                  multiline
                  minRows={3}
                  placeholder={'/site/website/**\n/static-assets/images/**'}
                  helperText={formatMessage(messages.pathPatternsHelp)}
                  fullWidth
                  size="small"
                />
                <TextField
                  label={formatMessage(messages.contentTypes)}
                  value={contentTypes}
                  onChange={(e) => setContentTypes(e.target.value)}
                  multiline
                  minRows={2}
                  placeholder={'/page/home\n/component/hero'}
                  helperText={formatMessage(messages.contentTypesHelp)}
                  fullWidth
                  size="small"
                />
              </Stack>
            )}
          </Box>
        </Stack>
      </DialogBody>
      <DialogFooter>
        <SecondaryButton onClick={onClose}>{formatMessage(commonMessages.cancel)}</SecondaryButton>
        <PrimaryButton onClick={handleSave}>{formatMessage(messages.apply)}</PrimaryButton>
      </DialogFooter>
    </>
  );
};

export default WorkflowStepRulesDialog;
