import { createContext, useContext } from 'react';

export type ThemeId = 'civic' | 'sage' | 'neon';

export type Palette = {
  bg: string;
  bg2: string;
  card: string;
  ink: string;
  ink2: string;
  ink3: string;
  line: string;
  accent: string;
  accent2: string;
  good: string;
  bad: string;
  chip: string;
  shadow: {
    shadowColor: string;
    shadowOffset: { width: number; height: number };
    shadowOpacity: number;
    shadowRadius: number;
    elevation: number;
  };
};

const civicShadow = {
  shadowColor: '#1a1714',
  shadowOffset: { width: 0, height: 8 },
  shadowOpacity: 0.06,
  shadowRadius: 24,
  elevation: 3,
};

const sageShadow = {
  shadowColor: '#1f2616',
  shadowOffset: { width: 0, height: 8 },
  shadowOpacity: 0.08,
  shadowRadius: 24,
  elevation: 3,
};

const neonShadow = {
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 8 },
  shadowOpacity: 0.6,
  shadowRadius: 24,
  elevation: 6,
};

export const THEMES: Record<ThemeId, Palette> = {
  civic: {
    bg: '#f3ede0',
    bg2: '#ecdfc8',
    card: '#fbf7ee',
    ink: '#1a1714',
    ink2: '#4a4640',
    ink3: '#8a847a',
    line: 'rgba(26, 23, 20, 0.12)',
    accent: '#c8392b',
    accent2: '#1f3d6e',
    good: '#2f7a3c',
    bad: '#b53024',
    chip: '#f5e9d2',
    shadow: civicShadow,
  },
  sage: {
    bg: '#dde3cb',
    bg2: '#c8d3b3',
    card: '#ecefda',
    ink: '#1f2616',
    ink2: '#4b5238',
    ink3: '#7e8669',
    line: 'rgba(31, 38, 22, 0.14)',
    accent: '#c4734a',
    accent2: '#4b5a32',
    good: '#4b6b2a',
    bad: '#b54a3a',
    chip: '#d6dec0',
    shadow: sageShadow,
  },
  neon: {
    bg: '#0a0a0a',
    bg2: '#1a1a1a',
    card: '#141414',
    ink: '#f3f3ef',
    ink2: '#b8b8b0',
    ink3: '#707068',
    line: 'rgba(243, 243, 239, 0.14)',
    accent: '#c6ff3a',
    accent2: '#ff2d87',
    good: '#c6ff3a',
    bad: '#ff2d87',
    chip: '#1f1f1f',
    shadow: neonShadow,
  },
};

export const THEME_META: Record<ThemeId, { label: string; desc: string }> = {
  civic: { label: 'Civic', desc: 'Cream + brick' },
  sage: { label: 'Sage', desc: 'Olive + clay' },
  neon: { label: 'Neon', desc: 'Black + lime' },
};

export const FONTS = {
  serif: 'InstrumentSerif_400Regular',
  serifI: 'InstrumentSerif_400Regular_Italic',
  sans: 'Geist_400Regular',
  sansMed: 'Geist_500Medium',
  sansBold: 'Geist_600SemiBold',
  sansHeavy: 'Geist_700Bold',
  mono: 'JetBrainsMono_400Regular',
  monoMed: 'JetBrainsMono_500Medium',
  monoBold: 'JetBrainsMono_600SemiBold',
} as const;

type ThemeContextValue = {
  theme: ThemeId;
  setTheme: (t: ThemeId) => void;
  c: Palette;
};

export const ThemeContext = createContext<ThemeContextValue>({
  theme: 'civic',
  setTheme: () => {},
  c: THEMES.civic,
});

export function useTheme() {
  return useContext(ThemeContext);
}

export function isDarkTheme(t: ThemeId) {
  return t === 'neon';
}
