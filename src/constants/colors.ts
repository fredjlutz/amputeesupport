/**
 * NAVU design system colours.
 *
 * All colour values in the app must come from here.
 * Never hardcode hex values in component or screen files.
 */

export const COLORS = {
  // Brand
  primary: '#2C3E8C',
  primaryLight: '#EEF2FF',
  primaryFaint: '#F5F7FF',

  // Semantic
  success: '#27AE60',
  successBg: '#EAFAF1',
  warning: '#E67E22',
  warningBg: '#FEF0E7',
  amber: '#F39C12',
  amberBg: '#FEF9E7',
  danger: '#C0392B',
  dangerBg: '#FDEDEC',

  // Surfaces
  bg: '#FAFAFA',
  card: '#FFFFFF',
  border: '#ECECEC',
  borderLight: '#F0F0F0',

  // Text
  text: '#1A1A1A',
  textSecondary: '#444',
  textMuted: '#666',
  textFaint: '#888',
  textPlaceholder: '#999',
  textDisabled: '#CCC',
  textWhite: '#FFFFFF',

  // Overlays / misc
  blackOverlay: '#000',
  whiteOverlay70: 'rgba(255,255,255,0.7)',
  whiteOverlay60: 'rgba(255,255,255,0.6)',
  whiteOverlay80: 'rgba(255,255,255,0.8)',
} as const;
