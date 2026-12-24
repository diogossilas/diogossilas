import type { PaletteColorKey } from '../types';

export interface ColorOptionConfig {
  key: PaletteColorKey;
  label: string;
  swatchHex: string;
  titleTextClass: string;
  cardHoverTitleClass: string;
  cardBorderClass: string;
  cardHoverBorderClass: string;
  cardSurfaceClass: string;
  accentBgClass: string;
  accentTextOnBgClass: string;
  accentLineClass: string;
  accentTextClass: string;
}

export const COLOR_PALETTE_OPTIONS: Record<PaletteColorKey, ColorOptionConfig> = {
  royal: {
    key: 'royal',
    label: 'Azul Real',
    swatchHex: '#1d4ed8',
    titleTextClass: 'text-[#f4f4f1]',
    cardHoverTitleClass: 'group-hover:text-white',
    cardBorderClass: 'border-[#1d4ed8]',
    cardHoverBorderClass: 'hover:border-[#c9a227]',
    cardSurfaceClass: 'bg-[#1b1e25]',
    accentBgClass: 'bg-[#1d4ed8] hover:bg-[#2563eb]',
    accentTextOnBgClass: 'text-white',
    accentLineClass: 'bg-[#1d4ed8]',
    accentTextClass: 'text-[#60a5fa]',
  },
  bordeaux: {
    key: 'bordeaux',
    label: 'Vermelho Bordô',
    swatchHex: '#7f142b',
    titleTextClass: 'text-[#f4f4f1]',
    cardHoverTitleClass: 'group-hover:text-white',
    cardBorderClass: 'border-[#7f142b]',
    cardHoverBorderClass: 'hover:border-[#c9a227]',
    cardSurfaceClass: 'bg-[#1b1e25]',
    accentBgClass: 'bg-[#7f142b] hover:bg-[#991b36]',
    accentTextOnBgClass: 'text-white',
    accentLineClass: 'bg-[#7f142b]',
    accentTextClass: 'text-[#e07a90]',
  },
  gold: {
    key: 'gold',
    label: 'Dourado',
    swatchHex: '#c9a227',
    titleTextClass: 'text-[#f4f4f1]',
    cardHoverTitleClass: 'group-hover:text-[#dfba46]',
    cardBorderClass: 'border-[#c9a227]',
    cardHoverBorderClass: 'hover:border-[#f4f4f1]',
    cardSurfaceClass: 'bg-[#1b1e25]',
    accentBgClass: 'bg-[#c9a227] hover:bg-[#dfba46]',
    accentTextOnBgClass: 'text-[#0a0a0c]',
    accentLineClass: 'bg-[#c9a227]',
    accentTextClass: 'text-[#dfba46]',
  },
  charcoal: {
    key: 'charcoal',
    label: 'Cinza Chumbo',
    swatchHex: '#252933',
    titleTextClass: 'text-[#f4f4f1]',
    cardHoverTitleClass: 'group-hover:text-white',
    cardBorderClass: 'border-[#333846]',
    cardHoverBorderClass: 'hover:border-[#c9a227]',
    cardSurfaceClass: 'bg-[#1b1e25]',
    accentBgClass: 'bg-[#252933] hover:bg-[#333846]',
    accentTextOnBgClass: 'text-white',
    accentLineClass: 'bg-[#4b5263]',
    accentTextClass: 'text-[#c8cdd6]',
  },
  white: {
    key: 'white',
    label: 'Branco',
    swatchHex: '#f4f4f1',
    titleTextClass: 'text-[#f4f4f1]',
    cardHoverTitleClass: 'group-hover:text-white',
    cardBorderClass: 'border-[#333846]',
    cardHoverBorderClass: 'hover:border-[#f4f4f1]',
    cardSurfaceClass: 'bg-[#1b1e25]',
    accentBgClass: 'bg-[#f4f4f1] hover:bg-white',
    accentTextOnBgClass: 'text-[#0a0a0c]',
    accentLineClass: 'bg-[#f4f4f1]',
    accentTextClass: 'text-[#f4f4f1]',
  },
  black: {
    key: 'black',
    label: 'Preto',
    swatchHex: '#0a0a0c',
    titleTextClass: 'text-[#f4f4f1]',
    cardHoverTitleClass: 'group-hover:text-white',
    cardBorderClass: 'border-[#252933]',
    cardHoverBorderClass: 'hover:border-[#c9a227]',
    cardSurfaceClass: 'bg-[#0a0a0c]',
    accentBgClass: 'bg-[#14161c] hover:bg-[#1b1e25]',
    accentTextOnBgClass: 'text-[#f4f4f1]',
    accentLineClass: 'bg-[#333846]',
    accentTextClass: 'text-[#d6dbe4]',
  },
};

export const PALETTE_ORDER: PaletteColorKey[] = [
  'royal',
  'bordeaux',
  'gold',
  'charcoal',
  'white',
  'black',
];

export const DEFAULT_THEME_PREFERENCES = {
  titleColor: 'white' as PaletteColorKey,
  courseColor: 'gold' as PaletteColorKey,
};

export const THEME = {
  colors: {
    black: '#0A0A0C',
    charcoal: '#1B1E25',
    charcoalElevated: '#252933',
    charcoalBorder: '#333846',
    white: '#F4F4F1',
    royalBlue: '#1D4ED8',
    royalBlueHover: '#2563EB',
    bordeaux: '#7F142B',
    bordeauxHover: '#991B36',
    gold: '#C9A227',
    goldHover: '#DFBA46',
  },
  typography: {
    displayFont: '"Libre Caslon Text", Georgia, "Times New Roman", serif',
    bodyFont: '"Plus Jakarta Sans", system-ui, -apple-system, sans-serif',
  },
} as const;
