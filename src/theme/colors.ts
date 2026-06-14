export const colors = {
  background: '#09090B',
  backgroundLight: '#0F0F12',
  card: '#151518',
  cardHover: '#1A1A1E',
  cardBorder: '#1F1F24',

  primary: '#FFB347',
  primaryDark: '#E69A30',
  primaryLight: '#FFC56E',
  accent: '#FFD699',
  accentSoft: 'rgba(255, 214, 153, 0.15)',

  success: '#00D26A',
  successSoft: 'rgba(0, 210, 106, 0.15)',
  error: '#FF4D6A',
  errorSoft: 'rgba(255, 77, 106, 0.15)',
  warning: '#FFB347',
  warningSoft: 'rgba(255, 179, 71, 0.15)',
  info: '#4DA6FF',
  infoSoft: 'rgba(77, 166, 255, 0.15)',

  text: '#FFFFFF',
  textSecondary: '#A1A1AA',
  textTertiary: '#71717A',
  textMuted: '#52525B',

  white: '#FFFFFF',
  black: '#000000',
  transparent: 'transparent',

  glass: 'rgba(255, 255, 255, 0.06)',
  glassBorder: 'rgba(255, 255, 255, 0.1)',
  glassHover: 'rgba(255, 255, 255, 0.1)',

  gradient: {
    primary: ['#FFB347', '#FFD699'] as const,
    sunset: ['#FF6B6B', '#FFB347'] as const,
    ocean: ['#4DA6FF', '#00D26A'] as const,
    purple: ['#A855F7', '#6366F1'] as const,
    dark: ['#151518', '#09090B'] as const,
    gold: ['#FFD700', '#FFB347', '#FF8C00'] as const,
  },

  areas: {
    fitness: '#FF6B6B',
    career: '#4DA6FF',
    relationships: '#FF69B4',
    money: '#00D26A',
    health: '#A855F7',
    mindset: '#FFB347',
  },

  moods: {
    amazing: '#00D26A',
    good: '#4DA6FF',
    okay: '#FFB347',
    bad: '#FF6B6B',
    terrible: '#A855F7',
  },
} as const;

export type ColorKey = keyof typeof colors;
