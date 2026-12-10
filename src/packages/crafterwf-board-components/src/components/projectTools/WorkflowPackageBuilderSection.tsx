import * as React from 'react';
import { useEffect, useMemo, useState } from 'react';
import {
  Autocomplete,
  Box,
  Button,
  Chip,
  FormControl,
  IconButton,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography
} from '@mui/material';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import DeleteOutlineRoundedIcon from '@mui/icons-material/DeleteOutlineRounded';
import { defineMessages, useIntl } from 'react-intl';
import useActiveSiteId from '@craftercms/studio-ui/hooks/useActiveSiteId';
import { fetchContentTypes } from '@craftercms/studio-ui/services/contentTypes';
import { WorkflowStepDto } from '../../api/adminApi';
import {
  EditorPackageBuilder,
  EditorPackageBuilderAssetFilter,
  EditorPackageBuilderContentTypeFilter,
  defaultPackageBuilderAssetFilter,
  defaultPackageBuilderContentTypeFilter,
  isPackageBuilderEmpty
} from '../../packageBuilder';
import {
  ANY_ASSET_CATEGORY,
  AssetCategoryOption,
  getAssetCategoryOptions,
  resolveAssetCategoryOption
} from '../../assetCategories';
import { formatContentTypeLabel } from '../../utils/contentTypeLabel';
import { commonMessages } from '../../i18n/commonMessages';

export interface WorkflowPackageBuilderSectionProps {
  steps: WorkflowStepDto[];
  packageBuilder: EditorPackageBuilder;
  onPackageBuilderChange(config: EditorPackageBuilder): void;
}

type ContentTypeOption = { id: string; label: string };

const ANY_CONTENT_TYPE = '*';

// The two rule lists sit side by side so a row keeps the field width of the other editor sections instead of
// stretching over the full dialog. The settings above them share the same two tracks.
const sectionColumnsSx = {
  display: 'grid',
  gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
  gap: 2,
  alignItems: 'start'
};

const ruleRowSx = {
  display: 'grid',
  gridTemplateColumns: { xs: '1fr', md: '1.2fr 1.2fr auto' },
  gap: 1,
  alignItems: 'start',
  p: 1.25,
  borderRadius: 1,
  border: 1,
  borderColor: 'divider',
  bgcolor: 'background.paper'
};

const messages = defineMessages({
  intro: {
    id: 'org.rd.plugin.crafterwf.workflowPackageBuilderSection.intro',
    defaultMessage:
      'Content picked up by a content event listener is packaged automatically and does not show up in the ' +
      'dashlet. Split the paths between both mechanisms as needed. An empty section means the workflow ' +
      'takes no part in the package builder.'
  },
  clearConfiguration: {
    id: 'org.rd.plugin.crafterwf.workflowPackageBuilderSection.clearConfiguration',
    defaultMessage: 'Clear configuration'
  },
  packageNamePrefix: {
    id: 'org.rd.plugin.crafterwf.workflowPackageBuilderSection.packageNamePrefix',
    defaultMessage: 'Package name prefix'
  },
  packageNamePrefixHelper: {
    id: 'org.rd.plugin.crafterwf.workflowPackageBuilderSection.packageNamePrefixHelper',
    defaultMessage:
      'Prepended to the title the editor enters. Supports {datePlaceholder} and {creatorPlaceholder}.'
  },
  targetStep: {
    id: 'org.rd.plugin.crafterwf.workflowPackageBuilderSection.targetStep',
    defaultMessage: 'Target step'
  },
  contentTypesHeading: {
    id: 'org.rd.plugin.crafterwf.workflowPackageBuilderSection.contentTypesHeading',
    defaultMessage: 'Content types in this package'
  },
  addContentType: {
    id: 'org.rd.plugin.crafterwf.workflowPackageBuilderSection.addContentType',
    defaultMessage: 'Add content type'
  },
  noContentTypes: {
    id: 'org.rd.plugin.crafterwf.workflowPackageBuilderSection.noContentTypes',
    defaultMessage: 'No content types configured. The dashlet stays empty until at least one is added.'
  },
  anyContentType: {
    id: 'org.rd.plugin.crafterwf.workflowPackageBuilderSection.anyContentType',
    defaultMessage: 'Any content type'
  },
  contentType: {
    id: 'org.rd.plugin.crafterwf.workflowPackageBuilderSection.contentType',
    defaultMessage: 'Content type'
  },
  pathRegex: {
    id: 'org.rd.plugin.crafterwf.workflowPackageBuilderSection.pathRegex',
    defaultMessage: 'Path regex'
  },
  pathRegexHelper: {
    id: 'org.rd.plugin.crafterwf.workflowPackageBuilderSection.pathRegexHelper',
    defaultMessage: 'Java regex; leave empty to match any path'
  },
  removeContentType: {
    id: 'org.rd.plugin.crafterwf.workflowPackageBuilderSection.removeContentType',
    defaultMessage: 'Remove content type'
  },
  staticAssetsHeading: {
    id: 'org.rd.plugin.crafterwf.workflowPackageBuilderSection.staticAssetsHeading',
    defaultMessage: 'Static assets in this package'
  },
  addStaticAsset: {
    id: 'org.rd.plugin.crafterwf.workflowPackageBuilderSection.addStaticAsset',
    defaultMessage: 'Add static asset'
  },
  noStaticAssets: {
    id: 'org.rd.plugin.crafterwf.workflowPackageBuilderSection.noStaticAssets',
    defaultMessage: 'No static assets configured. Uploaded files stay out of the dashlet until one is added.'
  },
  anyStaticAsset: {
    id: 'org.rd.plugin.crafterwf.workflowPackageBuilderSection.anyStaticAsset',
    defaultMessage: 'Any static asset'
  },
  staticAsset: {
    id: 'org.rd.plugin.crafterwf.workflowPackageBuilderSection.staticAsset',
    defaultMessage: 'Static asset'
  },
  removeStaticAsset: {
    id: 'org.rd.plugin.crafterwf.workflowPackageBuilderSection.removeStaticAsset',
    defaultMessage: 'Remove static asset'
  }
});

/**
 * Resolves a stored content type to the option the autocomplete shows.
 *
 * @param contentType the stored content type path.
 * @param options the content types of the site.
 * @return the matching option, or one built from the path when the site no longer knows the type.
 */
function resolveContentTypeOption(contentType: string, options: ContentTypeOption[]): ContentTypeOption {
  const byId = options.find((option) => option.id === contentType);
  if (byId) {
    return byId;
  }
  return {
    id: contentType,
    label: contentType.startsWith('/') ? formatContentTypeLabel(contentType) : contentType
  };
}

/**
 * Package builder section of the workflow editor: title prefix, target step and the two rule lists.
 *
 * @param props the section's state and change handler, see {@link WorkflowPackageBuilderSectionProps}.
 *
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
const WorkflowPackageBuilderSection = ({
  steps,
  packageBuilder,
  onPackageBuilderChange
}: WorkflowPackageBuilderSectionProps) => {
  const siteId = useActiveSiteId();
  const { formatMessage } = useIntl();
  const [contentTypeOptions, setContentTypeOptions] = useState<ContentTypeOption[]>([]);

  useEffect(() => {
    if (!siteId) {
      return;
    }
    const subscription = fetchContentTypes(siteId).subscribe({
      next(types) {
        const mapped = (types ?? [])
          .map((type) => ({
            id: (type.id || type.name || '').trim(),
            label: (type.name || type.id || '').trim()
          }))
          .filter((type) => type.id)
          .sort((a, b) => a.label.localeCompare(b.label));
        setContentTypeOptions(mapped);
      },
      error() {
        setContentTypeOptions([]);
      }
    });
    return () => subscription.unsubscribe();
  }, [siteId]);

  const stepOptions = useMemo(
    () =>
      steps
        .filter((step) => step.id)
        .map((step) => ({
          id: step.id as string,
          name: step.name?.trim() || step.id || formatMessage(commonMessages.step)
        })),
    [steps, formatMessage]
  );

  const anyContentTypeOption = { id: ANY_CONTENT_TYPE, label: formatMessage(messages.anyContentType) };
  const anyStaticAssetOption = { id: ANY_ASSET_CATEGORY, label: formatMessage(messages.anyStaticAsset) };

  const handleAddContentTypeRule = () => {
    onPackageBuilderChange({
      ...packageBuilder,
      contentTypeFilters: [...packageBuilder.contentTypeFilters, defaultPackageBuilderContentTypeFilter()]
    });
  };

  const handleRemoveContentTypeRule = (index: number) => {
    onPackageBuilderChange({
      ...packageBuilder,
      contentTypeFilters: packageBuilder.contentTypeFilters.filter((_, i) => i !== index)
    });
  };

  const updateContentTypeRule = (index: number, patch: Partial<EditorPackageBuilderContentTypeFilter>) => {
    onPackageBuilderChange({
      ...packageBuilder,
      contentTypeFilters: packageBuilder.contentTypeFilters.map((filter, i) =>
        i === index ? { ...filter, ...patch } : filter
      )
    });
  };

  const handleAddAssetRule = () => {
    onPackageBuilderChange({
      ...packageBuilder,
      assetFilters: [...packageBuilder.assetFilters, defaultPackageBuilderAssetFilter()]
    });
  };

  const handleRemoveAssetRule = (index: number) => {
    onPackageBuilderChange({
      ...packageBuilder,
      assetFilters: packageBuilder.assetFilters.filter((_, i) => i !== index)
    });
  };

  const updateAssetRule = (index: number, patch: Partial<EditorPackageBuilderAssetFilter>) => {
    onPackageBuilderChange({
      ...packageBuilder,
      assetFilters: packageBuilder.assetFilters.map((filter, i) => (i === index ? { ...filter, ...patch } : filter))
    });
  };

  const handleClearConfiguration = () => {
    // The target step is left alone: it does not count towards an empty section, and clearing it would leave the
    // form with a field that reads as unset rather than as untouched.
    onPackageBuilderChange({ ...packageBuilder, titlePrefix: '', contentTypeFilters: [], assetFilters: [] });
  };

  return (
    <Stack spacing={1.5} sx={{ flexShrink: 0 }}>
      {/* Padding, not margin: the surrounding Stack resets the margin of every child to lay out its own spacing. */}
      <Box sx={{ display: 'flex', alignItems: 'flex-start', flexWrap: 'wrap', gap: 1, pb: 1 }}>
        {/* The text keeps the row until it would run into the button, which then drops to its own line. */}
        <Typography variant="body2" color="text.secondary" sx={{ flex: '1 1 30rem', minWidth: 0 }}>
          {formatMessage(messages.intro)}
        </Typography>
        <Button
          size="small"
          startIcon={<DeleteOutlineRoundedIcon />}
          onClick={handleClearConfiguration}
          disabled={isPackageBuilderEmpty(packageBuilder)}
          sx={{ flexShrink: 0, ml: 'auto' }}
        >
          {formatMessage(messages.clearConfiguration)}
        </Button>
      </Box>

      <Box sx={sectionColumnsSx}>
        <TextField
          size="small"
          label={formatMessage(messages.packageNamePrefix)}
          required
          value={packageBuilder.titlePrefix}
          onChange={(e) => onPackageBuilderChange({ ...packageBuilder, titlePrefix: e.target.value })}
          helperText={formatMessage(messages.packageNamePrefixHelper, {
            datePlaceholder: '{date}',
            creatorPlaceholder: '{creator}'
          })}
        />
        <FormControl size="small" required>
          <InputLabel id="package-builder-step">{formatMessage(messages.targetStep)}</InputLabel>
          <Select
            labelId="package-builder-step"
            label={formatMessage(messages.targetStep)}
            value={packageBuilder.stepId || ''}
            onChange={(e) => onPackageBuilderChange({ ...packageBuilder, stepId: e.target.value as string })}
          >
            {stepOptions.map((step) => (
              <MenuItem key={step.id} value={step.id}>
                {step.name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>

      <Box sx={sectionColumnsSx}>
        <Stack spacing={1.25}>
          <Box
            sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 1 }}
          >
            <Stack direction="row" spacing={1} alignItems="center">
              <Typography variant="subtitle2">{formatMessage(messages.contentTypesHeading)}</Typography>
              <Chip size="small" label={packageBuilder.contentTypeFilters.length} />
            </Stack>
            <Button size="small" startIcon={<AddRoundedIcon />} onClick={handleAddContentTypeRule}>
              {formatMessage(messages.addContentType)}
            </Button>
          </Box>

          <Stack spacing={1.25}>
            {packageBuilder.contentTypeFilters.length === 0 && (
              <Typography variant="body2" color="text.secondary">
                {formatMessage(messages.noContentTypes)}
              </Typography>
            )}
            {packageBuilder.contentTypeFilters.map((filter, index) => (
              <Box key={filter.clientKey} sx={ruleRowSx}>
                <Autocomplete<ContentTypeOption, false, false, false>
                  size="small"
                  options={[anyContentTypeOption, ...contentTypeOptions]}
                  value={
                    filter.contentType
                      ? resolveContentTypeOption(filter.contentType, contentTypeOptions)
                      : anyContentTypeOption
                  }
                  onChange={(_, option) =>
                    updateContentTypeRule(index, {
                      contentType: option?.id === ANY_CONTENT_TYPE ? '' : option?.id || ''
                    })
                  }
                  getOptionLabel={(option) => option.label || option.id}
                  isOptionEqualToValue={(a, b) => a.id === b.id}
                  renderOption={(props, option) => (
                    <li {...props} key={option.id}>
                      <Stack spacing={0}>
                        <Typography variant="body2">{option.label}</Typography>
                        {option.id !== ANY_CONTENT_TYPE && option.id !== option.label && (
                          <Typography variant="caption" color="text.secondary">
                            {option.id}
                          </Typography>
                        )}
                      </Stack>
                    </li>
                  )}
                  renderInput={(params) => <TextField {...params} label={formatMessage(messages.contentType)} />}
                />
                <TextField
                  size="small"
                  label={formatMessage(messages.pathRegex)}
                  placeholder="^/site/website/.*"
                  value={filter.pathRegex}
                  onChange={(e) => updateContentTypeRule(index, { pathRegex: e.target.value })}
                  helperText={formatMessage(messages.pathRegexHelper)}
                />
                <IconButton
                  aria-label={formatMessage(messages.removeContentType)}
                  onClick={() => handleRemoveContentTypeRule(index)}
                  sx={{ mt: { xs: 0, md: 0.5 } }}
                >
                  <DeleteOutlineRoundedIcon />
                </IconButton>
              </Box>
            ))}
          </Stack>
        </Stack>

        <Stack spacing={1.25}>
          <Box
            sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 1 }}
          >
            <Stack direction="row" spacing={1} alignItems="center">
              <Typography variant="subtitle2">{formatMessage(messages.staticAssetsHeading)}</Typography>
              <Chip size="small" label={packageBuilder.assetFilters.length} />
            </Stack>
            <Button size="small" startIcon={<AddRoundedIcon />} onClick={handleAddAssetRule}>
              {formatMessage(messages.addStaticAsset)}
            </Button>
          </Box>

          <Stack spacing={1.25}>
            {packageBuilder.assetFilters.length === 0 && (
              <Typography variant="body2" color="text.secondary">
                {formatMessage(messages.noStaticAssets)}
              </Typography>
            )}
            {packageBuilder.assetFilters.map((filter, index) => (
              <Box key={filter.clientKey} sx={ruleRowSx}>
                <Autocomplete<AssetCategoryOption, false, false, false>
                  size="small"
                  options={[anyStaticAssetOption, ...getAssetCategoryOptions(formatMessage)]}
                  value={
                    filter.category ? resolveAssetCategoryOption(filter.category, formatMessage) : anyStaticAssetOption
                  }
                  onChange={(_, option) =>
                    updateAssetRule(index, {
                      category: option?.id === ANY_ASSET_CATEGORY ? '' : option?.id || ''
                    })
                  }
                  getOptionLabel={(option) => option.label || option.id}
                  isOptionEqualToValue={(a, b) => a.id === b.id}
                  renderOption={(props, option) => (
                    <li {...props} key={option.id}>
                      <Typography variant="body2">{option.label}</Typography>
                    </li>
                  )}
                  renderInput={(params) => <TextField {...params} label={formatMessage(messages.staticAsset)} />}
                />
                <TextField
                  size="small"
                  label={formatMessage(messages.pathRegex)}
                  placeholder="^/static-assets/documents/.*"
                  value={filter.pathRegex}
                  onChange={(e) => updateAssetRule(index, { pathRegex: e.target.value })}
                  helperText={formatMessage(messages.pathRegexHelper)}
                />
                <IconButton
                  aria-label={formatMessage(messages.removeStaticAsset)}
                  onClick={() => handleRemoveAssetRule(index)}
                  sx={{ mt: { xs: 0, md: 0.5 } }}
                >
                  <DeleteOutlineRoundedIcon />
                </IconButton>
              </Box>
            ))}
          </Stack>
        </Stack>
      </Box>
    </Stack>
  );
};

export default WorkflowPackageBuilderSection;
