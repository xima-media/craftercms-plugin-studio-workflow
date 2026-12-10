/**
 * Static asset categories a package builder rule can narrow to, as labels for the editor form.
 *
 * The MIME patterns behind the keys live in the backend (`model/AssetCategory.groovy`), which is where the list
 * is kept in step. A configuration stores the key, so entries can be added without touching what is saved.
 *
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */

import { defineMessages, IntlShape } from 'react-intl';

export interface AssetCategoryOption {
  id: string;
  label: string;
}

/**
 * Option id standing for "any static asset".
 *
 * A configuration stores the empty string for it, which no form control can show as a chosen value, so the form
 * works with this id and maps it back on save, the way the content type fields do.
 */
export const ANY_ASSET_CATEGORY = '*';

const messages = defineMessages({
  image: {
    id: 'org.rd.plugin.crafterwf.assetCategories.image',
    defaultMessage: 'Image'
  },
  video: {
    id: 'org.rd.plugin.crafterwf.assetCategories.video',
    defaultMessage: 'Video'
  },
  audio: {
    id: 'org.rd.plugin.crafterwf.assetCategories.audio',
    defaultMessage: 'Audio'
  },
  document: {
    id: 'org.rd.plugin.crafterwf.assetCategories.document',
    defaultMessage: 'Document'
  },
  anyStaticAsset: {
    id: 'org.rd.plugin.crafterwf.assetCategories.anyStaticAsset',
    defaultMessage: 'Any static asset'
  }
});

const ASSET_CATEGORIES = [
  { id: 'image', label: messages.image },
  { id: 'video', label: messages.video },
  { id: 'audio', label: messages.audio },
  { id: 'document', label: messages.document }
];

/**
 * Lists the known categories as options for the editor form, without the option for any static asset.
 *
 * @param formatMessage formats the labels in the user's Studio language
 * @return the options in display order
 */
export function getAssetCategoryOptions(formatMessage: IntlShape['formatMessage']): AssetCategoryOption[] {
  return ASSET_CATEGORIES.map((category) => ({ id: category.id, label: formatMessage(category.label) }));
}

/**
 * Label of a category for display.
 *
 * @param category the stored key.
 * @param formatMessage formats the label in the user's Studio language
 * @return the label, or the key itself when the backend knows a category this list does not.
 */
export function assetCategoryLabel(category: string, formatMessage: IntlShape['formatMessage']): string {
  const known = ASSET_CATEGORIES.find((option) => option.id === category);
  return known ? formatMessage(known.label) : category;
}

/**
 * Resolves a stored category to the option the form shows.
 *
 * @param category the stored key, empty for any static asset.
 * @param formatMessage formats the label in the user's Studio language
 * @return the matching option, or one built from the key when this list does not know it.
 */
export function resolveAssetCategoryOption(
  category: string,
  formatMessage: IntlShape['formatMessage']
): AssetCategoryOption {
  if (!category) {
    return { id: ANY_ASSET_CATEGORY, label: formatMessage(messages.anyStaticAsset) };
  }
  return { id: category, label: assetCategoryLabel(category, formatMessage) };
}
