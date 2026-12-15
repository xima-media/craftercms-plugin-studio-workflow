import { MessageDescriptor, useIntl } from 'react-intl';

/**
 * Resolves the title a widget shows, preferring the `title` Studio configuration passes in over the plugin's own text.
 *
 * @param configuredTitle the widget's `title` prop: a plain string is shown as is, a descriptor with an `id` is translated,
 * anything else falls back
 * @param fallback the message shown when the configuration sets no usable title
 * @return the title in the user's Studio language, or verbatim when the configuration sets a plain string
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
export function useWidgetTitle(configuredTitle: unknown, fallback: MessageDescriptor): string {
  const { formatMessage } = useIntl();
  if (typeof configuredTitle === 'string' && configuredTitle.trim()) {
    return configuredTitle;
  }
  if (configuredTitle && typeof configuredTitle === 'object' && 'id' in configuredTitle) {
    return formatMessage(configuredTitle as MessageDescriptor);
  }
  return formatMessage(fallback);
}
