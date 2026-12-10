import { getCurrentIntl } from '@craftercms/studio-ui/utils/i18n';

/**
 * Returns the language the user picked in Studio, for formatting outside React where `useIntl` is not available.
 *
 * @return a locale code such as `en` or `de`
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
export function getStudioLocale(): string {
  return getCurrentIntl().locale;
}
