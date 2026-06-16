// Design tokens extracted from caspar-react-native
// (src/theme/baseColors.ts, src/theme/light/colors.ts, src/theme/fonts.ts).
// Kept as plain CSS-consumable values so the PWA stays on-brand without the RN runtime.

export const baseColors = {
  primary: {
    10: '#001453',
    20: '#002584',
    30: '#0037B9',
    40: '#2750DA',
    50: '#476BF4',
    60: '#6B89FF',
    80: '#B8C4FF',
    90: '#DDE1FF',
    95: '#EFEFFF',
    100: '#FFFFFF',
  },
  secondary: {
    40: '#006A67',
    50: '#008582',
    60: '#00A29D',
    70: '#21BEBA',
    80: '#4EDAD5',
    90: '#6FF7F2',
    95: '#AFFFFB',
  },
  tertiary: {
    40: '#755B00',
    70: '#CEA62E',
    80: '#ECC248',
    90: '#FFE08F',
    95: '#FFEFCE',
  },
  neutral: {
    10: '#1B1B1F',
    20: '#303034',
    40: '#5E5E62',
    50: '#77767A',
    70: '#ACAAAF',
    90: '#E4E1E6',
    95: '#F2F0F4',
    100: '#FFFFFF',
  },
  neutralVariant: {
    20: '#2F3038',
    40: '#5D5E67',
    50: '#75757F',
    90: '#E2E1EC',
  },
};

export const theme = {
  color: {
    primary: baseColors.primary[40],
    primaryDark: baseColors.primary[30],
    primaryContainer: baseColors.primary[95],
    onPrimary: '#FFFFFF',
    teal: baseColors.secondary[70],
    tealDark: baseColors.secondary[50],
    tealContainer: '#DCFDF1',
    accent: baseColors.tertiary[80],
    accentContainer: baseColors.tertiary[95],
    background: baseColors.neutral[95],
    surface: '#FFFFFF',
    surfaceAlt: '#F2F1F6',
    border: '#E2E1EC',
    text: baseColors.neutralVariant[20],
    textSecondary: baseColors.neutralVariant[40],
    textTertiary: baseColors.neutralVariant[50],
    success: '#1592A4',
    successBg: '#DCFDF1',
    warning: '#E5A646',
    warningBg: '#FFF4D8',
    error: '#DE3730',
    errorBg: '#FFEEEB',
    info: '#518CFF',
    infoBg: '#EBEFF9',
  },
  radius: {
    sm: '8px',
    md: '14px',
    lg: '20px',
    xl: '28px',
    pill: '999px',
  },
  shadow: {
    card: '0 2px 12px rgba(47, 48, 56, 0.08)',
    cardHover: '0 6px 20px rgba(47, 48, 56, 0.12)',
    floating: '0 8px 28px rgba(39, 80, 218, 0.22)',
  },
  font: {
    family: "'Open Sans', system-ui, -apple-system, sans-serif",
  },
} as const;

export type Theme = typeof theme;
