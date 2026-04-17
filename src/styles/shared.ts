/**
 * Shared StyleSheet fragments used across multiple screens.
 *
 * Import individual constants rather than the whole object to keep
 * bundle analysis clean:
 *   import {CARD_SHADOW, CARD_BASE} from '../../styles/shared';
 */

import {StyleSheet} from 'react-native';
import {COLORS} from '../constants/colors';

/** Standard card drop-shadow — use on any white card surface. */
export const CARD_SHADOW = {
  elevation: 1,
  shadowColor: COLORS.blackOverlay,
  shadowOffset: {width: 0, height: 1},
  shadowOpacity: 0.06,
  shadowRadius: 3,
} as const;

/** Base card style. Spread into StyleSheet.create entries. */
export const CARD_BASE = {
  backgroundColor: COLORS.card,
  borderRadius: 14,
  padding: 16,
  ...CARD_SHADOW,
} as const;

/** Shared screen container + scrollable content. */
export const SCREEN = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  content: {
    padding: 20,
    paddingBottom: 100,
  },
  heading: {
    fontSize: 28,
    fontWeight: '700',
    color: COLORS.text,
  },
});

/** Primary CTA button — use everywhere. */
export const PRIMARY_BUTTON = StyleSheet.create({
  button: {
    backgroundColor: COLORS.primary,
    borderRadius: 14,
    paddingVertical: 18,
    alignItems: 'center' as const,
  },
  label: {
    color: COLORS.textWhite,
    fontSize: 17,
    fontWeight: '700',
  },
});

/** Section heading inside a scroll view. */
export const SECTION_HEADING = {
  fontSize: 16,
  fontWeight: '700',
  color: COLORS.text,
  marginTop: 16,
  marginBottom: 4,
} as const;
