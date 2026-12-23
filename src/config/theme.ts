import type { PaletteColorKey } from '../types';

export interface ColorOptionConfig {
  key: PaletteColorKey;
  label: string;
  swatchHex: string;
  /** Cor de texto de alto contraste sobre fundo escuro */
  titleTextClass: string;
  /** Cor de destaque para títulos de cartão no hover */
  cardHoverTitleClass: string;
  /** Borda sutil em repouso do cartão de curso */
  cardBorderClass: string;
  /** Borda de destaque no hover do cartão */
  cardHoverBorderClass: string;
  /** Fundo com efeito vidro embaçado do cartão */
  cardSurfaceClass: string;
  /** Sombra e brilho de vidro interno */
  cardGlassShadowClass: string;
  /** Gradiente ambiente sutil atrás do emblema do curso */
  cardBackdropStyle: string;
  /** Fundo sutil da seção de cursos para valorizar o backdrop-blur */
  sectionAmbientStyle: string;
  /** Classe de fundo para botões/acentos primários */
  accentBgClass: string;
  /** Cor de texto sobre accentBgClass */
  accentTextOnBgClass: string;
  /** Cor de linha/indicador de acento */
  accentLineClass: string;
  /** Cor de destaque de texto legível */
  accentTextClass: string;
}

export const COLOR_PALETTE_OPTIONS: Record<PaletteColorKey, ColorOptionConfig> = {
  white: {
    key: 'white',
    label: 'Branco',
    swatchHex: '#f5f4f0',
    titleTextClass: 'text-[#f5f4f0]',
    cardHoverTitleClass: 'group-hover:text-white',
    cardBorderClass: 'border-white/20',
    cardHoverBorderClass: 'hover:border-white/60',
    cardSurfaceClass:
      'bg-gradient-to-b from-white/[0.12] via-white/[0.06] to-white/[0.03] backdrop-blur-xl',
    cardGlassShadowClass:
      'shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_16px_38px_rgba(0,0,0,0.5)]',
    cardBackdropStyle:
      'radial-gradient(ellipse at 50% 42%, rgba(245, 244, 240, 0.14) 0%, rgba(16, 16, 20, 0.35) 72%)',
    sectionAmbientStyle:
      'radial-gradient(ellipse 75% 55% at 50% 45%, rgba(245, 244, 240, 0.06) 0%, rgba(0, 0, 0, 0) 72%)',
    accentBgClass: 'bg-[#f5f4f0] hover:bg-white',
    accentTextOnBgClass: 'text-[#0a0a0c]',
    accentLineClass: 'bg-[#f5f4f0]',
    accentTextClass: 'text-[#f5f4f0]',
  },
  black: {
    key: 'black',
    label: 'Preto',
    swatchHex: '#18181c',
    titleTextClass: 'text-[#d4d4d8]',
    cardHoverTitleClass: 'group-hover:text-white',
    cardBorderClass: 'border-white/12',
    cardHoverBorderClass: 'hover:border-[#d4af37]/55',
    cardSurfaceClass:
      'bg-gradient-to-b from-zinc-900/75 via-black/70 to-black/85 backdrop-blur-xl',
    cardGlassShadowClass:
      'shadow-[inset_0_1px_0_rgba(255,255,255,0.09),0_16px_38px_rgba(0,0,0,0.65)]',
    cardBackdropStyle:
      'radial-gradient(ellipse at 50% 42%, rgba(255, 255, 255, 0.05) 0%, rgba(0, 0, 0, 0.45) 75%)',
    sectionAmbientStyle: 'none',
    accentBgClass: 'bg-[#1a1a20] hover:bg-[#24242c] border border-white/15',
    accentTextOnBgClass: 'text-[#f5f4f0]',
    accentLineClass: 'bg-zinc-400',
    accentTextClass: 'text-zinc-200',
  },
  bordeaux: {
    key: 'bordeaux',
    label: 'Bordô',
    swatchHex: '#8c1632',
    titleTextClass: 'text-[#f0b1c0]',
    cardHoverTitleClass: 'group-hover:text-[#f8d7df]',
    cardBorderClass: 'border-[#c43d5e]/35',
    cardHoverBorderClass: 'hover:border-[#d4af37]/75',
    cardSurfaceClass:
      'bg-gradient-to-b from-[#6e1029]/55 via-[#43091a]/48 to-[#1e040c]/65 backdrop-blur-xl',
    cardGlassShadowClass:
      'shadow-[inset_0_1px_0_rgba(255,215,225,0.20),inset_0_-1px_0_rgba(140,22,50,0.25),0_18px_42px_rgba(28,3,11,0.65)]',
    cardBackdropStyle:
      'radial-gradient(ellipse at 50% 42%, rgba(168, 28, 63, 0.34) 0%, rgba(44, 7, 18, 0.35) 72%)',
    sectionAmbientStyle:
      'radial-gradient(ellipse 80% 60% at 30% 40%, rgba(140, 22, 50, 0.16) 0%, rgba(0, 0, 0, 0) 68%), radial-gradient(ellipse 70% 55% at 75% 60%, rgba(110, 16, 41, 0.13) 0%, rgba(0, 0, 0, 0) 70%)',
    accentBgClass: 'bg-[#8c1632] hover:bg-[#a31d3d]',
    accentTextOnBgClass: 'text-[#f5f4f0]',
    accentLineClass: 'bg-[#c43d5e]',
    accentTextClass: 'text-[#f0b1c0]',
  },
  royal: {
    key: 'royal',
    label: 'Azul Real',
    swatchHex: '#2563eb',
    titleTextClass: 'text-[#7ab0ff]',
    cardHoverTitleClass: 'group-hover:text-[#a8cbff]',
    cardBorderClass: 'border-[#3b82f6]/35',
    cardHoverBorderClass: 'hover:border-[#d4af37]/75',
    cardSurfaceClass:
      'bg-gradient-to-b from-[#173b8f]/50 via-[#0f2559]/48 to-[#071129]/65 backdrop-blur-xl',
    cardGlassShadowClass:
      'shadow-[inset_0_1px_0_rgba(191,219,254,0.20),0_18px_42px_rgba(4,12,36,0.65)]',
    cardBackdropStyle:
      'radial-gradient(ellipse at 50% 42%, rgba(37, 99, 235, 0.30) 0%, rgba(8, 20, 48, 0.35) 72%)',
    sectionAmbientStyle:
      'radial-gradient(ellipse 80% 60% at 30% 45%, rgba(37, 99, 235, 0.14) 0%, rgba(0, 0, 0, 0) 70%)',
    accentBgClass: 'bg-[#1d4ed8] hover:bg-[#2563eb]',
    accentTextOnBgClass: 'text-white',
    accentLineClass: 'bg-[#3b82f6]',
    accentTextClass: 'text-[#93c5fd]',
  },
  gold: {
    key: 'gold',
    label: 'Dourado',
    swatchHex: '#d4af37',
    titleTextClass: 'text-[#e2c567]',
    cardHoverTitleClass: 'group-hover:text-[#f0d989]',
    cardBorderClass: 'border-[#d4af37]/30',
    cardHoverBorderClass: 'hover:border-[#f0d989]/80',
    cardSurfaceClass:
      'bg-gradient-to-b from-[#6b5314]/45 via-[#3d2f0a]/45 to-[#171204]/65 backdrop-blur-xl',
    cardGlassShadowClass:
      'shadow-[inset_0_1px_0_rgba(240,217,137,0.20),0_18px_42px_rgba(24,18,4,0.6)]',
    cardBackdropStyle:
      'radial-gradient(ellipse at 50% 42%, rgba(212, 175, 55, 0.24) 0%, rgba(22, 17, 6, 0.35) 72%)',
    sectionAmbientStyle:
      'radial-gradient(ellipse 75% 55% at 50% 45%, rgba(212, 175, 55, 0.10) 0%, rgba(0, 0, 0, 0) 70%)',
    accentBgClass: 'bg-[#d4af37] hover:bg-[#e2c567]',
    accentTextOnBgClass: 'text-[#0a0a0c]',
    accentLineClass: 'bg-[#d4af37]',
    accentTextClass: 'text-[#e2c567]',
  },
};

export const PALETTE_ORDER: PaletteColorKey[] = [
  'bordeaux',
  'gold',
  'royal',
  'white',
  'black',
];

export const DEFAULT_THEME_PREFERENCES = {
  titleColor: 'white' as PaletteColorKey,
  courseColor: 'white' as PaletteColorKey,
};

export const THEME = {
  colors: {
    background: '#000000',
    textPrimary: '#F5F4F0',
    royalBlue: '#2563EB',
    royalBlueHover: '#1D4ED8',
    bordeaux: '#8C1632',
    bordeauxHover: '#A31D3D',
    gold: '#D4AF37',
  },
  typography: {
    displayFont: '"Libre Caslon Text", Georgia, "Times New Roman", serif',
    bodyFont: '"Plus Jakarta Sans", system-ui, -apple-system, sans-serif',
  },
  radius: {
    default: '10px',
    pill: '9999px',
  },
} as const;
