/**
 * Static asset categories a package builder rule can narrow to, as labels for the editor form.
 *
 * The MIME patterns behind the keys live in the backend (`model/AssetCategory.groovy`), which is where the list
 * is kept in step. A configuration stores the key, so entries can be added without touching what is saved.
 *
 * @author XIMA MEDIA GmbH
 * @since 1.0.12
 */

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

export const ASSET_CATEGORY_OPTIONS: AssetCategoryOption[] = [
  { id: 'image', label: 'Image' },
  { id: 'video', label: 'Video' },
  { id: 'audio', label: 'Audio' },
  { id: 'document', label: 'Document' }
];

/**
 * Label of a category for display.
 *
 * @param category the stored key.
 * @return the label, or the key itself when the backend knows a category this list does not.
 */
export function assetCategoryLabel(category: string): string {
  return ASSET_CATEGORY_OPTIONS.find((option) => option.id === category)?.label ?? category;
}

/**
 * Resolves a stored category to the option the form shows.
 *
 * @param category the stored key, empty for any static asset.
 * @return the matching option, or one built from the key when this list does not know it.
 */
export function resolveAssetCategoryOption(category: string): AssetCategoryOption {
  if (!category) {
    return { id: ANY_ASSET_CATEGORY, label: 'Any static asset' };
  }
  return { id: category, label: assetCategoryLabel(category) };
}
