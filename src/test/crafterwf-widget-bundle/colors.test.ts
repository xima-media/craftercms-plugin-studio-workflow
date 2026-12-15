import { describe, expect, it } from 'vitest';

import { normalizeStepColorId, resolveStepColor, STEP_COLOR_SWATCHES } from '../../crafterwf-widget-bundle/colors';

const FALLBACK_HEX = STEP_COLOR_SWATCHES[0].hex;
const FALLBACK_ID = STEP_COLOR_SWATCHES[0].id;

describe('resolveStepColor', () => {
  it('resolves a swatch id to its color', () => {
    expect(resolveStepColor('teal')).toBe('#0D9488');
  });

  it.each([
    ['black', '#475569'],
    ['sky', '#0891B2'],
    ['Yellow', '#D97706']
  ])('resolves the legacy name %s', (name, hex) => {
    expect(resolveStepColor(name)).toBe(hex);
  });

  it.each(['#abc', 'rgb(1, 2, 3)', 'rgba(1, 2, 3, 0.5)', 'hsl(10, 50%, 50%)'])('keeps the CSS color %s', (color) => {
    expect(resolveStepColor(color)).toBe(color);
  });

  it('trims the value', () => {
    expect(resolveStepColor(' #abc ')).toBe('#abc');
    expect(resolveStepColor(' teal ')).toBe('#0D9488');
  });

  it.each([[null], [undefined], [''], ['  '], ['unknown']])('falls back to the first swatch for %j', (value) => {
    expect(resolveStepColor(value)).toBe(FALLBACK_HEX);
  });
});

describe('normalizeStepColorId', () => {
  it('keeps a swatch id', () => {
    expect(normalizeStepColorId('teal')).toBe('teal');
  });

  it('keeps a legacy name that is also a swatch id', () => {
    expect(normalizeStepColorId('Red')).toBe('red');
  });

  it.each([
    ['black', 'graphite'],
    ['sky', 'cyan'],
    ['yellow', 'amber']
  ])('maps the legacy name %s to the swatch of the same color', (name, id) => {
    expect(normalizeStepColorId(name)).toBe(id);
  });

  it('maps a CSS color of a swatch to its id, ignoring case', () => {
    expect(normalizeStepColorId('#dc2626')).toBe('red');
  });

  it.each([[null], [undefined], [''], ['#123456'], ['rgb(1, 2, 3)'], ['unknown']])(
    'falls back to the first swatch for %j',
    (value) => {
      expect(normalizeStepColorId(value)).toBe(FALLBACK_ID);
    }
  );
});
