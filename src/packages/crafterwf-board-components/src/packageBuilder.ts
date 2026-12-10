/**
 * Model of the package builder section of a workflow definition, the configuration behind the
 * "My unpublished content" dashlet.
 *
 * The section carries two rule lists with their own vocabulary, content types and static asset categories. The
 * editor form keeps a client key per row so React can track rows that have no id of their own yet. The pure
 * functions here carry the rules the save path relies on: an untouched section disables the feature, a started
 * one has to be complete.
 *
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */

import { defineMessages, IntlShape } from 'react-intl';

const messages = defineMessages({
  missingTitlePrefix: {
    id: 'org.rd.plugin.crafterwf.packageBuilder.missingTitlePrefix',
    defaultMessage: 'Package builder: enter a package name prefix.'
  },
  missingTargetStep: {
    id: 'org.rd.plugin.crafterwf.packageBuilder.missingTargetStep',
    defaultMessage: 'Package builder: select a target step.'
  },
  missingRule: {
    id: 'org.rd.plugin.crafterwf.packageBuilder.missingRule',
    defaultMessage: 'Package builder: add at least one content type or static asset.'
  }
});

export interface PackageBuilderContentTypeFilter {
  /** Content type path, empty means every content item under /site/. */
  contentType: string;
  /** Java regex against the content path, empty means any path. */
  pathRegex: string;
}

export interface PackageBuilderAssetFilter {
  /** Asset category key, empty means any static asset. */
  category: string;
  /** Java regex against the content path, empty means any path. */
  pathRegex: string;
}

export interface WorkflowPackageBuilder {
  /** Step new packages are created in. */
  stepId: string;
  /** Prepended to the title the editor enters, supports the placeholders date and creator. */
  titlePrefix: string;
  contentTypeFilters: PackageBuilderContentTypeFilter[];
  /** Optional when read back: a definition saved before static asset rules existed carries no list. */
  assetFilters?: PackageBuilderAssetFilter[];
}

export type EditorPackageBuilderContentTypeFilter = PackageBuilderContentTypeFilter & { clientKey: string };
export type EditorPackageBuilderAssetFilter = PackageBuilderAssetFilter & { clientKey: string };

export interface EditorPackageBuilder {
  stepId: string;
  titlePrefix: string;
  contentTypeFilters: EditorPackageBuilderContentTypeFilter[];
  assetFilters: EditorPackageBuilderAssetFilter[];
}

export function newPackageBuilderRuleClientKey(): string {
  return `package-builder-rule-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function defaultPackageBuilderContentTypeFilter(): EditorPackageBuilderContentTypeFilter {
  return { contentType: '', pathRegex: '', clientKey: newPackageBuilderRuleClientKey() };
}

export function defaultPackageBuilderAssetFilter(): EditorPackageBuilderAssetFilter {
  return { category: '', pathRegex: '', clientKey: newPackageBuilderRuleClientKey() };
}

/**
 * Reads the configuration of a workflow into the shape the editor form works on.
 *
 * @param config the block as served by the API, absent when the workflow does not configure one.
 * @param defaultStepId step preselected for a workflow without a configuration.
 */
export function mapDetailPackageBuilder(
  config: WorkflowPackageBuilder | null | undefined,
  defaultStepId = ''
): EditorPackageBuilder {
  if (!config) {
    return { stepId: defaultStepId, titlePrefix: '', contentTypeFilters: [], assetFilters: [] };
  }
  return {
    stepId: config.stepId || defaultStepId,
    titlePrefix: config.titlePrefix ?? '',
    contentTypeFilters: (config.contentTypeFilters ?? []).map((filter, index) => ({
      contentType: filter.contentType ?? '',
      pathRegex: filter.pathRegex ?? '',
      clientKey: `existing-package-builder-filter-${index}`
    })),
    assetFilters: (config.assetFilters ?? []).map((filter, index) => ({
      category: filter.category ?? '',
      pathRegex: filter.pathRegex ?? '',
      clientKey: `existing-package-builder-asset-${index}`
    }))
  };
}

/**
 * Tells whether the section was left untouched, which turns the package builder off for the workflow.
 *
 * The preselected step alone does not count as touched, otherwise a workflow could never be saved without
 * configuring the feature.
 */
export function isPackageBuilderEmpty(config: EditorPackageBuilder): boolean {
  return !config.titlePrefix.trim() && config.contentTypeFilters.length === 0 && config.assetFilters.length === 0;
}

/**
 * Checks a started section for the fields the backend requires.
 *
 * @param config the section as edited in the form.
 * @param formatMessage the caller's `formatMessage`, which translates the returned message.
 * @return the message to show, or null when the section is either empty or complete.
 */
export function validatePackageBuilder(
  config: EditorPackageBuilder,
  formatMessage: IntlShape['formatMessage']
): string | null {
  if (isPackageBuilderEmpty(config)) {
    return null;
  }
  if (!config.titlePrefix.trim()) {
    return formatMessage(messages.missingTitlePrefix);
  }
  if (!config.stepId) {
    return formatMessage(messages.missingTargetStep);
  }
  if (config.contentTypeFilters.length === 0 && config.assetFilters.length === 0) {
    return formatMessage(messages.missingRule);
  }
  return null;
}

/**
 * Builds the value sent on save.
 *
 * An empty section is sent as an empty configuration rather than omitted, because omitting it would keep whatever
 * the workflow had and the feature could never be turned off again.
 */
export function toPackageBuilderPayload(config: EditorPackageBuilder): WorkflowPackageBuilder {
  if (isPackageBuilderEmpty(config)) {
    return { stepId: '', titlePrefix: '', contentTypeFilters: [], assetFilters: [] };
  }
  return {
    stepId: config.stepId,
    titlePrefix: config.titlePrefix.trim(),
    contentTypeFilters: config.contentTypeFilters.map((filter) => ({
      contentType: filter.contentType.trim(),
      pathRegex: filter.pathRegex.trim()
    })),
    assetFilters: config.assetFilters.map((filter) => ({
      category: filter.category.trim(),
      pathRegex: filter.pathRegex.trim()
    }))
  };
}
