import * as React from 'react';
import { useEffect, useMemo, useState } from 'react';
import {
  Autocomplete,
  Box,
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  FormControlLabel,
  Radio,
  RadioGroup,
  Stack,
  TextField,
  Typography
} from '@mui/material';
import { defineMessages, useIntl } from 'react-intl';
import { fetchAll as fetchAllGroups } from '@craftercms/studio-ui/services/groups';
import {
  defaultContentRule,
  defaultRoleRule,
  StepContentRule,
  StepContentRuleMode,
  StepRoleRule,
  StepRoleRuleMode
} from '../../stepRules';
import { commonMessages } from '../../i18n/commonMessages';

export interface WorkflowStepRulesDialogProps {
  open: boolean;
  stepName: string;
  roleRule: StepRoleRule;
  contentRule: StepContentRule;
  onClose: () => void;
  onSave: (roleRule: StepRoleRule, contentRule: StepContentRule) => void;
}

type GroupOption = { id: number; name: string };

const messages = defineMessages({
  dialogTitle: {
    id: 'de.xima.craftercms.plugin.crafterwf.workflowStepRulesDialog.dialogTitle',
    defaultMessage: 'Step rules — {stepName}'
  },
  rolesHeading: {
    id: 'de.xima.craftercms.plugin.crafterwf.workflowStepRulesDialog.rolesHeading',
    defaultMessage: 'Roles'
  },
  rolesHint: {
    id: 'de.xima.craftercms.plugin.crafterwf.workflowStepRulesDialog.rolesHint',
    defaultMessage: 'Controls which Studio groups can move a package into this step.'
  },
  allRoles: {
    id: 'de.xima.craftercms.plugin.crafterwf.workflowStepRulesDialog.allRoles',
    defaultMessage: 'All roles'
  },
  includeRoles: {
    id: 'de.xima.craftercms.plugin.crafterwf.workflowStepRulesDialog.includeRoles',
    defaultMessage: 'Include only these roles'
  },
  excludeRoles: {
    id: 'de.xima.craftercms.plugin.crafterwf.workflowStepRulesDialog.excludeRoles',
    defaultMessage: 'Exclude these roles'
  },
  allowedRoles: {
    id: 'de.xima.craftercms.plugin.crafterwf.workflowStepRulesDialog.allowedRoles',
    defaultMessage: 'Allowed roles'
  },
  excludedRoles: {
    id: 'de.xima.craftercms.plugin.crafterwf.workflowStepRulesDialog.excludedRoles',
    defaultMessage: 'Excluded roles'
  },
  selectGroups: {
    id: 'de.xima.craftercms.plugin.crafterwf.workflowStepRulesDialog.selectGroups',
    defaultMessage: 'Select Studio groups'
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
 * Dialog for the rules of one workflow step: which Studio groups may move packages into it and which content paths and
 * types it accepts, reset to the given rules whenever it opens.
 *
 * @param props dialog state, the step's current rules and the callbacks, see {@link WorkflowStepRulesDialogProps}.
 * @return the dialog, which hands the edited rules to `onSave` without saving them itself.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
const WorkflowStepRulesDialog = ({
  open,
  stepName,
  roleRule: initialRoleRule,
  contentRule: initialContentRule,
  onClose,
  onSave
}: WorkflowStepRulesDialogProps) => {
  const { formatMessage } = useIntl();
  const [roleMode, setRoleMode] = useState<StepRoleRuleMode>('all');
  const [roleSelections, setRoleSelections] = useState<string[]>([]);
  const [contentMode, setContentMode] = useState<StepContentRuleMode>('all');
  const [pathPatterns, setPathPatterns] = useState('');
  const [contentTypes, setContentTypes] = useState('');
  const [groupOptions, setGroupOptions] = useState<GroupOption[]>([]);

  useEffect(() => {
    if (!open) {
      return;
    }
    const role = initialRoleRule ?? defaultRoleRule();
    const content = initialContentRule ?? defaultContentRule();
    setRoleMode(role.mode);
    setRoleSelections(role.roles ?? []);
    setContentMode(content.mode);
    setPathPatterns((content.pathPatterns ?? []).join('\n'));
    setContentTypes((content.contentTypes ?? []).join('\n'));
  }, [open, initialRoleRule, initialContentRule]);

  useEffect(() => {
    if (!open) {
      return;
    }
    fetchAllGroups({ limit: 500, offset: 0 }).subscribe({
      next(groups) {
        const mapped = (groups as Array<{ id?: number; name?: string; groupName?: string }>)
          .map((group) => ({
            id: Number(group.id),
            name: (group.name || group.groupName || '').trim()
          }))
          .filter((group) => group.name && group.id != null && !Number.isNaN(group.id));
        setGroupOptions(mapped);
      },
      error() {
        setGroupOptions([]);
      }
    });
  }, [open]);

  const selectedGroupOptions = useMemo(
    () =>
      roleSelections
        .map((name) => groupOptions.find((g) => g.name === name))
        .filter((group): group is GroupOption => !!group),
    [roleSelections, groupOptions]
  );

  const parseMultiline = (value: string): string[] =>
    value
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean);

  const handleSave = () => {
    onSave(
      {
        mode: roleMode,
        roles: roleMode === 'all' ? [] : roleSelections
      },
      {
        mode: contentMode,
        pathPatterns: contentMode === 'all' ? [] : parseMultiline(pathPatterns),
        contentTypes: contentMode === 'all' ? [] : parseMultiline(contentTypes)
      }
    );
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>{formatMessage(messages.dialogTitle, { stepName })}</DialogTitle>
      <DialogContent dividers>
        <Stack spacing={2.5}>
          <Box>
            <Typography variant="subtitle2" fontWeight={600} gutterBottom>
              {formatMessage(messages.rolesHeading)}
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
              {formatMessage(messages.rolesHint)}
            </Typography>
            <FormControl component="fieldset" variant="standard">
              <RadioGroup value={roleMode} onChange={(e) => setRoleMode(e.target.value as StepRoleRuleMode)}>
                <FormControlLabel
                  value="all"
                  control={<Radio size="small" />}
                  label={formatMessage(messages.allRoles)}
                />
                <FormControlLabel
                  value="include"
                  control={<Radio size="small" />}
                  label={formatMessage(messages.includeRoles)}
                />
                <FormControlLabel
                  value="exclude"
                  control={<Radio size="small" />}
                  label={formatMessage(messages.excludeRoles)}
                />
              </RadioGroup>
            </FormControl>
            {roleMode !== 'all' && (
              <Autocomplete<GroupOption, true, false, false>
                multiple
                options={groupOptions}
                value={selectedGroupOptions}
                onChange={(_, value) => setRoleSelections(value.map((entry) => entry.name))}
                getOptionLabel={(option) => option.name}
                isOptionEqualToValue={(a, b) => a.name === b.name}
                renderTags={(value, getTagProps) =>
                  value.map((option, index) => (
                    <Chip {...getTagProps({ index })} key={option.name} label={option.name} size="small" />
                  ))
                }
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label={formatMessage(roleMode === 'include' ? messages.allowedRoles : messages.excludedRoles)}
                    placeholder={formatMessage(messages.selectGroups)}
                    size="small"
                    sx={{ mt: 1 }}
                  />
                )}
              />
            )}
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
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>{formatMessage(commonMessages.cancel)}</Button>
        <Button variant="contained" onClick={handleSave}>
          {formatMessage(messages.apply)}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default WorkflowStepRulesDialog;
