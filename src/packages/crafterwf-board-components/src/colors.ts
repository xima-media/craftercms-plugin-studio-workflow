/**
 * Color swatches the plugin offers for board backgrounds and step accents, and the functions that turn a stored
 * swatch id or CSS color into the color the UI renders.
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
  mist: {
    id: 'org.rd.plugin.crafterwf.colors.mist',
    defaultMessage: 'Mist'
  },
  cloud: {
    id: 'org.rd.plugin.crafterwf.colors.cloud',
    defaultMessage: 'Cloud'
  },
  paper: {
    id: 'org.rd.plugin.crafterwf.colors.paper',
    defaultMessage: 'Paper'
  },
  snow: {
    id: 'org.rd.plugin.crafterwf.colors.snow',
    defaultMessage: 'Snow'
  },
  sky: {
    id: 'org.rd.plugin.crafterwf.colors.sky',
    defaultMessage: 'Sky'
  },
  ice: {
    id: 'org.rd.plugin.crafterwf.colors.ice',
    defaultMessage: 'Ice'
  },
  aqua: {
    id: 'org.rd.plugin.crafterwf.colors.aqua',
    defaultMessage: 'Aqua'
  },
  mint: {
    id: 'org.rd.plugin.crafterwf.colors.mint',
    defaultMessage: 'Mint'
  },
  sage: {
    id: 'org.rd.plugin.crafterwf.colors.sage',
    defaultMessage: 'Sage'
  },
  fern: {
    id: 'org.rd.plugin.crafterwf.colors.fern',
    defaultMessage: 'Fern'
  },
  lavender: {
    id: 'org.rd.plugin.crafterwf.colors.lavender',
    defaultMessage: 'Lavender'
  },
  lilac: {
    id: 'org.rd.plugin.crafterwf.colors.lilac',
    defaultMessage: 'Lilac'
  },
  violet: {
    id: 'org.rd.plugin.crafterwf.colors.violet',
    defaultMessage: 'Violet'
  },
  blush: {
    id: 'org.rd.plugin.crafterwf.colors.blush',
    defaultMessage: 'Blush'
  },
  peach: {
    id: 'org.rd.plugin.crafterwf.colors.peach',
    defaultMessage: 'Peach'
  },
  apricot: {
    id: 'org.rd.plugin.crafterwf.colors.apricot',
    defaultMessage: 'Apricot'
  },
  rose: {
    id: 'org.rd.plugin.crafterwf.colors.rose',
    defaultMessage: 'Rose'
  },
  coral: {
    id: 'org.rd.plugin.crafterwf.colors.coral',
    defaultMessage: 'Coral'
  },
  sand: {
    id: 'org.rd.plugin.crafterwf.colors.sand',
    defaultMessage: 'Sand'
  },
  honey: {
    id: 'org.rd.plugin.crafterwf.colors.honey',
    defaultMessage: 'Honey'
  },
  slate: {
    id: 'org.rd.plugin.crafterwf.colors.slate',
    defaultMessage: 'Slate'
  },
  stone: {
    id: 'org.rd.plugin.crafterwf.colors.stone',
    defaultMessage: 'Stone'
  },
  neutral: {
    id: 'org.rd.plugin.crafterwf.colors.neutral',
    defaultMessage: 'Neutral'
  },
  dusk: {
    id: 'org.rd.plugin.crafterwf.colors.dusk',
    defaultMessage: 'Dusk'
  },
  ocean: {
    id: 'org.rd.plugin.crafterwf.colors.ocean',
    defaultMessage: 'Ocean'
  },
  seafoam: {
    id: 'org.rd.plugin.crafterwf.colors.seafoam',
    defaultMessage: 'Seafoam'
  },
  orchid: {
    id: 'org.rd.plugin.crafterwf.colors.orchid',
    defaultMessage: 'Orchid'
  },
  linen: {
    id: 'org.rd.plugin.crafterwf.colors.linen',
    defaultMessage: 'Linen'
  },
  blue: {
    id: 'org.rd.plugin.crafterwf.colors.blue',
    defaultMessage: 'Blue'
  },
  teal: {
    id: 'org.rd.plugin.crafterwf.colors.teal',
    defaultMessage: 'Teal'
  },
  green: {
    id: 'org.rd.plugin.crafterwf.colors.green',
    defaultMessage: 'Green'
  },
  lime: {
    id: 'org.rd.plugin.crafterwf.colors.lime',
    defaultMessage: 'Lime'
  },
  amber: {
    id: 'org.rd.plugin.crafterwf.colors.amber',
    defaultMessage: 'Amber'
  },
  orange: {
    id: 'org.rd.plugin.crafterwf.colors.orange',
    defaultMessage: 'Orange'
  },
  red: {
    id: 'org.rd.plugin.crafterwf.colors.red',
    defaultMessage: 'Red'
  },
  pink: {
    id: 'org.rd.plugin.crafterwf.colors.pink',
    defaultMessage: 'Pink'
  },
  purple: {
    id: 'org.rd.plugin.crafterwf.colors.purple',
    defaultMessage: 'Purple'
  },
  indigo: {
    id: 'org.rd.plugin.crafterwf.colors.indigo',
    defaultMessage: 'Indigo'
  },
  cyan: {
    id: 'org.rd.plugin.crafterwf.colors.cyan',
    defaultMessage: 'Cyan'
  },
  graphite: {
    id: 'org.rd.plugin.crafterwf.colors.graphite',
    defaultMessage: 'Graphite'
  }
});

/** Soft backgrounds for the kanban board canvas */
export const BOARD_BACKGROUND_SWATCHES: ColorSwatch[] = [
  { id: 'mist', hex: '#E8EEF4', label: messages.mist },
  { id: 'cloud', hex: '#F0F4F8', label: messages.cloud },
  { id: 'paper', hex: '#FAFAF9', label: messages.paper },
  { id: 'snow', hex: '#F8FAFC', label: messages.snow },
  { id: 'sky', hex: '#E0F2FE', label: messages.sky },
  { id: 'ice', hex: '#F0F9FF', label: messages.ice },
  { id: 'aqua', hex: '#ECFEFF', label: messages.aqua },
  { id: 'mint', hex: '#D1FAE5', label: messages.mint },
  { id: 'sage', hex: '#ECFDF5', label: messages.sage },
  { id: 'fern', hex: '#DCFCE7', label: messages.fern },
  { id: 'lavender', hex: '#EDE9FE', label: messages.lavender },
  { id: 'lilac', hex: '#F5F3FF', label: messages.lilac },
  { id: 'violet', hex: '#F3E8FF', label: messages.violet },
  { id: 'blush', hex: '#FAE8FF', label: messages.blush },
  { id: 'peach', hex: '#FFEDD5', label: messages.peach },
  { id: 'apricot', hex: '#FFF7ED', label: messages.apricot },
  { id: 'rose', hex: '#FFE4E6', label: messages.rose },
  { id: 'coral', hex: '#FFF1F2', label: messages.coral },
  { id: 'sand', hex: '#FEF3C7', label: messages.sand },
  { id: 'honey', hex: '#FEF9C3', label: messages.honey },
  { id: 'slate', hex: '#F1F5F9', label: messages.slate },
  { id: 'stone', hex: '#F5F5F4', label: messages.stone },
  { id: 'neutral', hex: '#F4F4F5', label: messages.neutral },
  { id: 'dusk', hex: '#E2E8F0', label: messages.dusk },
  { id: 'ocean', hex: '#DBEAFE', label: messages.ocean },
  { id: 'seafoam', hex: '#CCFBF1', label: messages.seafoam },
  { id: 'orchid', hex: '#DDD6FE', label: messages.orchid },
  { id: 'linen', hex: '#FAF5FF', label: messages.linen }
];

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

const BOARD_BY_ID = swatchById(BOARD_BACKGROUND_SWATCHES);
const STEP_BY_ID = swatchById(STEP_COLOR_SWATCHES);

function isCssColor(value: string): boolean {
  return value.startsWith('#') || /^rgba?\(/i.test(value) || /^hsla?\(/i.test(value);
}

function isHttpUrl(value: string): boolean {
  return /^https?:\/\//i.test(value);
}

export function resolveBoardBackgroundColor(value: string | undefined | null): string {
  const fallback = BOARD_BACKGROUND_SWATCHES[0].hex;
  if (!value?.trim()) {
    return fallback;
  }
  const trimmed = value.trim();
  if (isCssColor(trimmed)) {
    return trimmed;
  }
  if (isHttpUrl(trimmed)) {
    return fallback;
  }
  return BOARD_BY_ID[trimmed]?.hex ?? LEGACY_STEP_HEX[trimmed.toLowerCase()] ?? fallback;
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

export function normalizeBoardBackgroundId(value: string | undefined | null): string {
  if (!value?.trim() || isHttpUrl(value.trim())) {
    return BOARD_BACKGROUND_SWATCHES[0].id;
  }
  const trimmed = value.trim();
  if (BOARD_BY_ID[trimmed]) {
    return trimmed;
  }
  if (isCssColor(trimmed)) {
    const match = BOARD_BACKGROUND_SWATCHES.find((s) => s.hex.toLowerCase() === trimmed.toLowerCase());
    return match?.id ?? BOARD_BACKGROUND_SWATCHES[0].id;
  }
  return BOARD_BACKGROUND_SWATCHES[0].id;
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

/** @deprecated use STEP_COLOR_SWATCHES */
export const STEP_COLOR_OPTIONS = STEP_COLOR_SWATCHES.map((s) => s.id);
