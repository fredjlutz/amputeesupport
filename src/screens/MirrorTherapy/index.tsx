import React, {useRef, useState} from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import {RNCamera} from 'react-native-camera';
import {useTranslation} from 'react-i18next';
import {COLORS} from '../../constants/colors';

/**
 * Guided Mirror Therapy
 *
 * Front camera acts as the mirror surface — no equipment required.
 * Guided 4-phase session with step-through narration cues.
 *
 * Why: Phantom limb pain affects 64–80% of lower-limb amputees.
 * Mirror therapy: 11.7% PLP incidence in intervention vs 28.3% in controls.
 * Expert Delphi consensus: highest-priority non-pharmacological PLP intervention.
 *
 * Session phases:
 * 1. Position — get settled, hold phone correctly
 * 2. Settle — 1 min, close eyes, 3 breaths, notice current pain
 * 3. Movement — 6 min, slow movements with intact leg, watch screen
 * 4. Wind down — 1 min, stillness, 3 breaths, check pain again
 *
 * Audio narration: wire per-phase MP3s to AudioPlayer once recorded.
 * Files: assets/audio/mirror-position.mp3 etc.
 */

type SessionState = 'intro' | 'setup' | 'session' | 'complete';
type SessionPhase = 'position' | 'settle' | 'move' | 'winddown';

interface Phase {
  key: SessionPhase;
  label: string;
  heading: string;
  body: string;
  hint: string;
}

const PHASES: Phase[] = [
  {
    key: 'position',
    label: 'Getting ready',
    heading: 'Position your phone',
    body:
      'Hold your phone so the camera faces your intact leg. Adjust the angle until it looks, as much as possible, like both legs are visible on the screen.\n\nSit in a quiet place. Reduce other distractions for the next ten minutes.',
    hint: 'Tap Next when you are in position',
  },
  {
    key: 'settle',
    label: 'Settle · 1 min',
    heading: 'Settle',
    body:
      "Close your eyes. Take three slow breaths.\n\nNotice any pain or discomfort in your phantom limb right now. You don't need to do anything about it — just notice where it is and how intense it is. We will check again at the end.\n\nOpen your eyes when you are ready.",
    hint: 'Tap Next when you have taken your three breaths',
  },
  {
    key: 'move',
    label: 'Movement · 6 min',
    heading: 'Slow movements',
    body:
      'Make slow, small movements with your intact leg — flex the foot up and down. Watch the screen as you do it.\n\nNow small circles — rotate the ankle slowly in one direction, then the other.\n\nNow flex and point, slowly, watching the screen.\n\nYour brain is receiving this information. It sees a limb moving without pain. Keep going slowly.',
    hint: 'Continue for around 6 minutes, then tap Next',
  },
  {
    key: 'winddown',
    label: 'Wind down · 1 min',
    heading: 'Wind down',
    body:
      'Slow the movements. Come to stillness.\n\nClose your eyes again. Take three slow breaths.\n\nNotice the phantom limb again. Has anything changed? It may have. It may not — the effect is often cumulative. It may take several sessions before you notice a difference.',
    hint: 'Tap Finish when ready',
  },
];

export default function MirrorTherapyScreen(): React.JSX.Element {
  const {t} = useTranslation();
  const cameraRef = useRef<RNCamera>(null);
  const [state, setState] = useState<SessionState>('intro');
  const [phaseIndex, setPhaseIndex] = useState(0);

  function startSession() {
    setPhaseIndex(0);
    setState('session');
  }

  function advancePhase() {
    if (phaseIndex < PHASES.length - 1) {
      setPhaseIndex(phaseIndex + 1);
    } else {
      setState('complete');
    }
  }

  // ── Intro ────────────────────────────────────────────────────────────────

  if (state === 'intro') {
    return (
      <View style={styles.container}>
        <Text style={styles.heading}>{t('mirrorTherapy.title')}</Text>
        <Text style={styles.body}>
          Phantom limb pain happens because your brain still has a map of your leg —
          it keeps sending signals down a path that's no longer there. Mirror therapy
          gives your brain new visual information.
        </Text>
        <Text style={styles.body}>
          When your brain sees a reflection of your intact limb moving freely, it
          can reduce the pain signals in the missing limb. This works for around
          two-thirds of people who try it.
        </Text>
        <View style={styles.evidenceCard}>
          <Text style={styles.evidenceText}>
            Studies show mirror therapy reduces phantom limb pain. Your phone camera
            replaces a physical mirror — no equipment needed.
          </Text>
        </View>
        <TouchableOpacity
          style={styles.primaryButton}
          onPress={() => setState('setup')}
          accessibilityLabel={t('mirrorTherapy.start')}>
          <Text style={styles.primaryButtonText}>{t('mirrorTherapy.start')}</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // ── Setup ────────────────────────────────────────────────────────────────

  if (state === 'setup') {
    return (
      <View style={styles.container}>
        <Text style={styles.heading}>Setting up</Text>
        <Text style={styles.body}>
          Find a comfortable seated position in a quiet place.
        </Text>
        <Text style={styles.body}>
          Hold your phone so the camera faces you and you can see your intact limb
          on screen. Adjust the angle until it looks, as much as possible, like both
          legs are visible. Your phone acts as the mirror.
        </Text>
        <Text style={styles.body}>
          The session is 10 minutes. Step-by-step cues guide you through each phase.
          Slow, gentle movements throughout.
        </Text>
        <TouchableOpacity
          style={styles.primaryButton}
          onPress={startSession}
          accessibilityLabel="I am ready — begin session">
          <Text style={styles.primaryButtonText}>I am ready</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // ── Session ──────────────────────────────────────────────────────────────

  if (state === 'session') {
    const phase = PHASES[phaseIndex];
    const isLastPhase = phaseIndex === PHASES.length - 1;

    return (
      <View style={styles.sessionContainer}>
        <View style={styles.cameraArea}>
          <RNCamera
            ref={cameraRef}
            style={StyleSheet.absoluteFill}
            type={RNCamera.Constants.Type.front}
            captureAudio={false}
            notAuthorizedView={
              <View style={styles.cameraFallback}>
                <Text style={styles.cameraFallbackTitle}>Camera permission needed</Text>
                <Text style={styles.cameraFallbackBody}>
                  Mirror therapy uses your front camera as a mirror surface.
                  Enable camera access in Settings to use this feature.
                </Text>
              </View>
            }
          />

          <View style={styles.phaseChip}>
            <Text style={styles.phaseChipText}>{phase.label}</Text>
          </View>

          <View style={styles.phaseDots}>
            {PHASES.map((p, i) => (
              <View
                key={p.key}
                style={[
                  styles.phaseDot,
                  i === phaseIndex && styles.phaseDotActive,
                  i < phaseIndex && styles.phaseDotDone,
                ]}
              />
            ))}
          </View>
        </View>

        <View style={styles.narrationPanel}>
          <Text style={styles.narrationHeading}>{phase.heading}</Text>
          <Text style={styles.narrationBody}>{phase.body}</Text>
          <Text style={styles.narrationHint}>{phase.hint}</Text>

          <View style={styles.sessionButtons}>
            <TouchableOpacity
              style={styles.nextButton}
              onPress={advancePhase}
              accessibilityLabel={isLastPhase ? 'Finish session' : 'Next phase'}>
              <Text style={styles.nextButtonText}>
                {isLastPhase ? 'Finish' : 'Next →'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.endEarlyButton}
              onPress={() => setState('complete')}
              accessibilityLabel="End session early">
              <Text style={styles.endEarlyText}>End session</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    );
  }

  // ── Complete ─────────────────────────────────────────────────────────────

  return (
    <View style={styles.container}>
      <Text style={styles.completedIcon}>✓</Text>
      <Text style={styles.heading}>Session complete</Text>
      <Text style={styles.body}>
        Well done. The effect is often cumulative — it may take several sessions
        before you notice a difference. Some people find it most effective in the
        morning before putting on the prosthesis, or in the evening when phantom
        pain tends to be worse.
      </Text>
      <Text style={styles.body}>
        If you can, try to do this once a day. Even a few minutes is better than none.
      </Text>
      <TouchableOpacity
        style={styles.primaryButton}
        onPress={() => setState('intro')}
        accessibilityLabel="Return to mirror therapy home">
        <Text style={styles.primaryButtonText}>Done</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1, padding: 24, backgroundColor: COLORS.bg, justifyContent: 'center'},
  heading: {fontSize: 26, fontWeight: '700', color: COLORS.text, marginBottom: 12},
  body: {fontSize: 16, color: COLORS.textSecondary, lineHeight: 24, marginBottom: 12},
  evidenceCard: {
    backgroundColor: COLORS.primaryLight,
    padding: 14,
    borderRadius: 10,
    marginBottom: 24,
  },
  evidenceText: {fontSize: 14, color: COLORS.primary, lineHeight: 20},
  primaryButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 14,
    paddingVertical: 18,
    alignItems: 'center',
  },
  primaryButtonText: {color: COLORS.textWhite, fontSize: 17, fontWeight: '700'},

  sessionContainer: {flex: 1, backgroundColor: COLORS.blackOverlay},
  cameraArea: {flex: 1, position: 'relative', backgroundColor: '#111'},
  cameraFallback: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  cameraFallbackTitle: {
    color: '#AAA',
    fontSize: 16,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 10,
  },
  cameraFallbackBody: {
    color: '#666',
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 20,
  },

  phaseChip: {
    position: 'absolute',
    top: 16,
    left: 16,
    backgroundColor: 'rgba(0,0,0,0.6)',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  phaseChipText: {color: COLORS.textWhite, fontSize: 12, fontWeight: '700'},

  phaseDots: {
    position: 'absolute',
    top: 20,
    right: 16,
    flexDirection: 'row',
    gap: 6,
  },
  phaseDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255,255,255,0.25)',
  },
  phaseDotActive: {backgroundColor: COLORS.textWhite},
  phaseDotDone: {backgroundColor: 'rgba(255,255,255,0.65)'},

  narrationPanel: {
    backgroundColor: COLORS.text,
    padding: 20,
    paddingBottom: 36,
  },
  narrationHeading: {
    color: COLORS.textWhite,
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 10,
  },
  narrationBody: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: 14,
    lineHeight: 22,
    marginBottom: 8,
  },
  narrationHint: {
    color: 'rgba(255,255,255,0.4)',
    fontSize: 12,
    fontStyle: 'italic',
    marginBottom: 16,
  },
  sessionButtons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  nextButton: {
    flex: 1,
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  nextButtonText: {color: COLORS.textWhite, fontSize: 15, fontWeight: '700'},
  endEarlyButton: {
    paddingVertical: 14,
    paddingHorizontal: 12,
  },
  endEarlyText: {color: 'rgba(255,255,255,0.35)', fontSize: 13},

  completedIcon: {fontSize: 56, textAlign: 'center', marginBottom: 12},
});
