import { describe, expect, it, vi } from 'vitest';

import {
  formatDateTime,
  parseDate,
  toApiDateTime,
  toDateTimeInputValue
} from '../../../crafterwf-widget-bundle/utils/dateTimeFormatting';

vi.mock('../../../crafterwf-widget-bundle/i18n/studioLocale', () => ({ getStudioLocale: () => 'de' }));

// The suite runs in Europe/Berlin, see vite.config.ts.
describe('formatDateTime', () => {
  it('formats in the Studio language and local time', () => {
    expect(formatDateTime('2026-12-20T09:30:00Z')).toBe('20. Dez. 2026, 10:30');
  });

  it('applies summer time', () => {
    expect(formatDateTime('2027-06-15T08:30:00Z')).toBe('15. Juni 2027, 10:30');
  });

  it('returns an empty string without a value', () => {
    expect(formatDateTime(null)).toBe('');
    expect(formatDateTime(undefined)).toBe('');
    expect(formatDateTime('')).toBe('');
  });

  it('returns an unparsable value unchanged', () => {
    expect(formatDateTime('tomorrow')).toBe('tomorrow');
  });
});

describe('toDateTimeInputValue', () => {
  it('renders an instant in local time for a datetime input', () => {
    expect(toDateTimeInputValue('2026-12-20T09:30:00Z')).toBe('2026-12-20T10:30');
  });

  it('applies summer time', () => {
    expect(toDateTimeInputValue('2027-06-15T08:30:00Z')).toBe('2027-06-15T10:30');
  });

  it('pads month, day, hours and minutes', () => {
    expect(toDateTimeInputValue('2027-01-02T03:04:00Z')).toBe('2027-01-02T04:04');
  });

  it('is the inverse of toApiDateTime', () => {
    expect(toDateTimeInputValue(toApiDateTime('2026-12-20T10:30'))).toBe('2026-12-20T10:30');
  });

  it('returns an empty string without a value or for an unparsable one', () => {
    expect(toDateTimeInputValue(null)).toBe('');
    expect(toDateTimeInputValue('')).toBe('');
    expect(toDateTimeInputValue('tomorrow')).toBe('');
  });
});

describe('toApiDateTime', () => {
  it('converts a winter time input to UTC', () => {
    expect(toApiDateTime('2026-12-20T10:30')).toBe('2026-12-20T09:30:00.000Z');
  });

  it('converts a summer time input to UTC', () => {
    expect(toApiDateTime('2027-06-15T10:30')).toBe('2027-06-15T08:30:00.000Z');
  });

  it('reads a date alone as local midnight', () => {
    expect(toApiDateTime('2026-12-20')).toBe('2026-12-19T23:00:00.000Z');
  });

  it('keeps the instant of a server value', () => {
    expect(toApiDateTime('2026-12-20T09:30:00Z')).toBe('2026-12-20T09:30:00.000Z');
  });

  it('trims the input', () => {
    expect(toApiDateTime(' 2026-12-20T10:30 ')).toBe('2026-12-20T09:30:00.000Z');
  });

  it.each([[null], [undefined], [''], ['   ']])('returns null for %j', (value) => {
    expect(toApiDateTime(value)).toBeNull();
  });

  it('passes an unparsable value on trimmed', () => {
    expect(toApiDateTime(' tomorrow ')).toBe('tomorrow');
  });
});

describe('parseDate', () => {
  it('parses a timestamp', () => {
    expect(parseDate('2026-12-20T09:30:00Z')?.toISOString()).toBe('2026-12-20T09:30:00.000Z');
  });

  it.each([[null], [undefined], [''], ['   '], ['tomorrow']])('returns null for %j', (value) => {
    expect(parseDate(value)).toBeNull();
  });
});
