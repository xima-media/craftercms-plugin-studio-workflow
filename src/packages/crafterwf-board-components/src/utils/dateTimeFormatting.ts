/**
 * Parsing and formatting of dates and times, for display in the language of Studio and for datetime input fields.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */

import { getStudioLocale } from '../i18n/studioLocale';

/**
 * Formats a timestamp as a short date and time in the user's Studio language.
 *
 * @param value ISO timestamp, may be empty
 * @return the formatted value, an empty string for no value, or the input unchanged when it does not parse
 */
export function formatDateTime(value?: string | null): string {
  if (!value) {
    return '';
  }
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return value;
  }
  return date.toLocaleString(getStudioLocale(), {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit'
  });
}

export function toDateTimeInputValue(value?: string | null): string {
  if (!value) {
    return '';
  }
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return '';
  }
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  return `${year}-${month}-${day}T${hours}:${minutes}`;
}

/**
 * Converts the value of a date or datetime input field into the timestamp format the plugin's REST scripts accept,
 * filling in missing seconds and, for a date alone, midnight.
 *
 * @param value input value as `yyyy-MM-dd` or `yyyy-MM-ddTHH:mm`, may be empty
 * @return the timestamp, null for no value, or the trimmed input unchanged in any other format
 */
export function toApiDateTime(value?: string | null): string | null {
  if (!value?.trim()) {
    return null;
  }
  const trimmed = value.trim();
  if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(trimmed)) {
    return `${trimmed}:00`;
  }
  if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
    return `${trimmed}T00:00:00`;
  }
  return trimmed;
}

/**
 * Parses a stored date or timestamp into a Date.
 *
 * @param value ISO date or timestamp, may be empty
 * @return the parsed date, or null for no value or a value that does not parse
 */
export function parseDate(value?: string | null): Date | null {
  if (!value?.trim()) {
    return null;
  }
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}
