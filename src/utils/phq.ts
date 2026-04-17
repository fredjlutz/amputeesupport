/**
 * PHQ scoring utilities — single source of truth.
 *
 * Previously duplicated between PHQScreening component and MentalHealth screen.
 * Both now import from here.
 */

import {COLORS} from '../constants/colors';

export interface PHQSeverity {
  label: string;
  colour: string;
  bg: string;
}

/**
 * Returns severity label, text colour, and background colour for a PHQ-9 score.
 * Scores are for PHQ-9 (0–27); to compare PHQ-2 use: score * (27 / 6).
 */
export function getSeverity(score: number): PHQSeverity {
  if (score <= 4)  return {label: 'Minimal',           colour: COLORS.success, bg: COLORS.successBg};
  if (score <= 9)  return {label: 'Mild',              colour: COLORS.amber,   bg: COLORS.amberBg};
  if (score <= 14) return {label: 'Moderate',          colour: COLORS.warning, bg: COLORS.warningBg};
  if (score <= 19) return {label: 'Moderately severe', colour: COLORS.danger,  bg: COLORS.dangerBg};
  return             {label: 'Severe',                 colour: COLORS.danger,  bg: COLORS.dangerBg};
}
