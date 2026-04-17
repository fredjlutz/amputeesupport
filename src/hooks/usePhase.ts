/**
 * usePhase hook
 *
 * Returns the current user's rehabilitation phase and utilities
 * for checking whether content is accessible at that phase.
 *
 * Phase determines which exercises and content sections are shown.
 * Most SA public-sector users will be in 'pre_prosthetic' for 3–6 years.
 */

import {useAppStore} from '../store';
import {Phase, isPhaseUnlocked, PHASES} from '../constants/phases';

interface UsePhaseReturn {
  phase: Phase;
  phaseLabel: string;
  phaseDescription: string;
  isUnlocked: (contentPhase: Phase) => boolean;
}

export function usePhase(): UsePhaseReturn {
  const phase = useAppStore(state => state.phase);

  return {
    phase,
    phaseLabel: PHASES[phase].label,
    phaseDescription: PHASES[phase].description,
    isUnlocked: (contentPhase: Phase) => isPhaseUnlocked(phase, contentPhase),
  };
}
