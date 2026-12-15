/**
 * Color swatches the plugin offers for step accents, and the functions that turn a stored swatch id or CSS color into
 * the color the UI renders.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
import { defineMessages, MessageDescriptor } from 'react-intl';

export interface ColorSwatch {
  id: string;
  hex: string;
  label: MessageDescriptor;
}

const messages = defineMessages({
  blue: {
    id: 'de.xima.craftercms.plugin.crafterwf.colors.blue',
    defaultMessage: 'Blue'
  },
  teal: {
    id: 'de.xima.craftercms.plugin.crafterwf.colors.teal',
    defaultMessage: 'Teal'
  },
  green: {
    id: 'de.xima.craftercms.plugin.crafterwf.colors.green',
    defaultMessage: 'Green'
  },
  lime: {
    id: 'de.xima.craftercms.plugin.crafterwf.colors.lime',
    defaultMessage: 'Lime'
  },
  amber: {
    id: 'de.xima.craftercms.plugin.crafterwf.colors.amber',
    defaultMessage: 'Amber'
  },
  orange: {
    id: 'de.xima.craftercms.plugin.crafterwf.colors.orange',
    defaultMessage: 'Orange'
  },
  red: {
    id: 'de.xima.craftercms.plugin.crafterwf.colors.red',
    defaultMessage: 'Red'
  },
  pink: {
    id: 'de.xima.craftercms.plugin.crafterwf.colors.pink',
    defaultMessage: 'Pink'
  },
  purple: {
    id: 'de.xima.craftercms.plugin.crafterwf.colors.purple',
    defaultMessage: 'Purple'
  },
  indigo: {
    id: 'de.xima.craftercms.plugin.crafterwf.colors.indigo',
    defaultMessage: 'Indigo'
  },
  cyan: {
    id: 'de.xima.craftercms.plugin.crafterwf.colors.cyan',
    defaultMessage: 'Cyan'
  },
  graphite: {
    id: 'de.xima.craftercms.plugin.crafterwf.colors.graphite',
    defaultMessage: 'Graphite'
  }
});

/** Accent colors for workflow steps (left rail stripe) */
export const STEP_COLOR_SWATCHES: ColorSwatch[] = [
  { id: 'blue', hex: '#2563EB', label: messages.blue },
  { id: 'teal', hex: '#0D9488', label: messages.teal },
  { id: 'green', hex: '#16A34A', label: messages.green },
  { id: 'lime', hex: '#65A30D', label: messages.lime },
  { id: 'amber', hex: '#D97706', label: messages.amber },
  { id: 'orange', hex: '#EA580C', label: messages.orange },
  { id: 'red', hex: '#DC2626', label: messages.red },
  { id: 'pink', hex: '#DB2777', label: messages.pink },
  { id: 'purple', hex: '#9333EA', label: messages.purple },
  { id: 'indigo', hex: '#4F46E5', label: messages.indigo },
  { id: 'cyan', hex: '#0891B2', label: messages.cyan },
  { id: 'graphite', hex: '#475569', label: messages.graphite }
];

const LEGACY_STEP_HEX: Record<string, string> = {
  black: '#475569',
  blue: '#2563EB',
  green: '#16A34A',
  lime: '#65A30D',
  orange: '#EA580C',
  pink: '#DB2777',
  purple: '#9333EA',
  red: '#DC2626',
  sky: '#0891B2',
  yellow: '#D97706'
};

const swatchById = (swatches: ColorSwatch[]) =>
  swatches.reduce<Record<string, ColorSwatch>>((acc, swatch) => {
    acc[swatch.id] = swatch;
    return acc;
  }, {});

const STEP_BY_ID = swatchById(STEP_COLOR_SWATCHES);

function isCssColor(value: string): boolean {
  return value.startsWith('#') || /^rgba?\(/i.test(value) || /^hsla?\(/i.test(value);
}

export function resolveStepColor(value: string | undefined | null): string {
  const fallback = STEP_COLOR_SWATCHES[0].hex;
  if (!value?.trim()) {
    return fallback;
  }
  const trimmed = value.trim();
  if (isCssColor(trimmed)) {
    return trimmed;
  }
  return STEP_BY_ID[trimmed]?.hex ?? LEGACY_STEP_HEX[trimmed.toLowerCase()] ?? fallback;
}

export function normalizeStepColorId(value: string | undefined | null): string {
  if (!value?.trim()) {
    return STEP_COLOR_SWATCHES[0].id;
  }
  const trimmed = value.trim();
  if (STEP_BY_ID[trimmed]) {
    return trimmed;
  }
  if (LEGACY_STEP_HEX[trimmed.toLowerCase()]) {
    const legacy = trimmed.toLowerCase();
    const match = STEP_COLOR_SWATCHES.find((s) => s.id === legacy);
    if (match) {
      return match.id;
    }
    const byHex = STEP_COLOR_SWATCHES.find((s) => s.hex === LEGACY_STEP_HEX[legacy]);
    return byHex?.id ?? STEP_COLOR_SWATCHES[0].id;
  }
  if (isCssColor(trimmed)) {
    const match = STEP_COLOR_SWATCHES.find((s) => s.hex.toLowerCase() === trimmed.toLowerCase());
    return match?.id ?? STEP_COLOR_SWATCHES[0].id;
  }
  return STEP_COLOR_SWATCHES[0].id;
}
