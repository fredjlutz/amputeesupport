/**
 * Rehabilitation phases for the NAVU app.
 *
 * Exercise library and journey content is gated by phase.
 * Most SA public-sector users will remain in PRE_PROSTHETIC for 3–6 years.
 * Phase is set during onboarding and can be updated in Settings.
 */

export type Phase = 'pre_prosthetic' | 'early_prosthetic' | 'advanced_prosthetic';

export const PHASES: Record<Phase, {label: string; description: string}> = {
  pre_prosthetic: {
    label: 'Pre-prosthetic',
    description:
      'Post-operation, waiting for prosthetic fitting. Focus: stump conditioning, contracture prevention, strength.',
  },
  early_prosthetic: {
    label: 'Early prosthetic',
    description:
      'First fitting through first 3 months of use. Focus: gait training, socket management, fall prevention.',
  },
  advanced_prosthetic: {
    label: 'Advanced prosthetic',
    description:
      'Established prosthesis user. Focus: community mobility, advanced gait, long-term maintenance.',
  },
};

export const DEFAULT_PHASE: Phase = 'pre_prosthetic';

/** Exercise content visible per phase (cumulative — each phase includes previous). */
export const PHASE_ORDER: Phase[] = [
  'pre_prosthetic',
  'early_prosthetic',
  'advanced_prosthetic',
];

export function isPhaseUnlocked(userPhase: Phase, contentPhase: Phase): boolean {
  return PHASE_ORDER.indexOf(userPhase) >= PHASE_ORDER.indexOf(contentPhase);
}
