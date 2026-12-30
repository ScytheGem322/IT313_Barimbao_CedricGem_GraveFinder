export type AppearancePreference = 'light' | 'dark' | 'system';

export type GraveFinderColors = {
  blue: string;
  deepBlue: string;
  ink: string;
  muted: string;
  pale: string;
  line: string;
  white: string;
  page: string;
  green: string;
  subtle: string;
};

export type ActiveGraveFinderTheme = GraveFinderColors & { isDark: boolean };

export const LIGHT_GRAVEFINDER_COLORS: GraveFinderColors = {
  blue: '#0759BF',
  deepBlue: '#123F8F',
  ink: '#172B4D',
  muted: '#6B7C98',
  pale: '#EFF6FD',
  line: '#E1E9F2',
  white: '#FFFFFF',
  page: '#F7FAFE',
  green: '#1E9A66',
  subtle: '#EEF2F7',
};

export const DARK_GRAVEFINDER_COLORS: GraveFinderColors = {
  blue: '#7DB5FF',
  deepBlue: '#BDD7FF',
  ink: '#E7EEF8',
  muted: '#A7B4C5',
  pale: '#1C2B3F',
  line: '#344357',
  white: '#172232',
  page: '#0F1723',
  green: '#59C795',
  subtle: '#263346',
};
