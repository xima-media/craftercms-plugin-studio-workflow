import { studioConfigMessages } from './studioConfigMessages';
import de from './translations/de.json';

/**
 * Translation catalogs the plugin registers with Studio through `PluginDescriptor.locales`, keyed by locale code.
 *
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
export const locales: Record<string, Record<string, string>> = {
  // English comes from each message's defaultMessage, except for ids Studio configuration references without a text.
  en: {
    [studioConfigMessages.projectToolsTitle.id]: studioConfigMessages.projectToolsTitle.defaultMessage as string
  },
  de
};
