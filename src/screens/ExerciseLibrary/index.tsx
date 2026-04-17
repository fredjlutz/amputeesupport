import React from 'react';
import {View, Text, ScrollView, TouchableOpacity, StyleSheet} from 'react-native';
import {useTranslation} from 'react-i18next';
import {useNavigation} from '@react-navigation/native';
import {usePhase} from '../../hooks/usePhase';
import type {Phase} from '../../constants/phases';
import {COLORS} from '../../constants/colors';

/**
 * Exercise Library
 *
 * Phase-gated video library. Audio narration in all 4 MVP languages.
 * No reading required. Filmed with real amputees in home settings.
 *
 * Highest priority video: Compression wrapping (figure-8 technique).
 * This cannot be taught by text — must be video.
 *
 * Phase gating: pre-prosthetic exercises are always unlocked.
 * Prosthetic phase content unlocks when user sets their phase to early/advanced.
 *
 * Video files go in assets/video/ — add the filename to videoSource below.
 * All videos cached locally during onboarding (offline-first).
 */

interface Exercise {
  id: string;
  title: string;
  phase: Phase;
  durationMinutes: number;
  priority?: 'high';
  why: string;
  videoSource?: string;
}

const EXERCISES: Exercise[] = [
  // Pre-prosthetic
  {
    id: 'compression-wrap',
    title: 'Compression wrapping (figure-8)',
    phase: 'pre_prosthetic',
    durationMinutes: 5,
    priority: 'high',
    why: 'Reduces swelling, shapes the stump for a socket, and can reduce phantom pain. Must be redone 4–5 times a day — the bandage loosens.',
  },
  {
    id: 'prone-lying',
    title: 'Prone lying',
    phase: 'pre_prosthetic',
    durationMinutes: 3,
    why: 'The single most important exercise while waiting for a prosthesis. Keeps the hip open so that fitting and walking become possible. 20 minutes, twice a day.',
  },
  {
    id: 'hip-extension',
    title: 'Hip extension',
    phase: 'pre_prosthetic',
    durationMinutes: 5,
    why: 'Strengthens the muscle that pushes forward through a prosthetic leg when walking. Start as soon as the wound is healing.',
  },
  {
    id: 'hip-abduction',
    title: 'Hip abduction',
    phase: 'pre_prosthetic',
    durationMinutes: 5,
    why: 'Builds the side hip muscles needed for balance and stable gait with a prosthesis.',
  },
  {
    id: 'core-stability',
    title: 'Core stability',
    phase: 'pre_prosthetic',
    durationMinutes: 8,
    why: 'A strong core is needed for walking with a prosthesis without excessive side-to-side sway.',
  },
  {
    id: 'stump-elevation',
    title: 'Stump elevation',
    phase: 'pre_prosthetic',
    durationMinutes: 2,
    why: 'Reduces post-operative swelling and helps shape the stump.',
  },
  {
    id: 'crutch-walking',
    title: 'Crutch walking',
    phase: 'pre_prosthetic',
    durationMinutes: 6,
    why: 'Staying mobile during the wait period maintains upper body and intact limb strength.',
  },
  // Prosthetic
  {
    id: 'donning-doffing',
    title: 'Putting on and taking off the prosthesis',
    phase: 'early_prosthetic',
    durationMinutes: 4,
    why: 'Getting this right prevents skin damage and ensures the socket fits correctly every time.',
  },
  {
    id: 'sock-ply',
    title: 'Managing sock ply',
    phase: 'early_prosthetic',
    durationMinutes: 3,
    why: 'The stump changes volume throughout the day. Adding or removing sock layers keeps the socket fitting well.',
  },
  {
    id: 'weight-shift',
    title: 'Weight-shifting exercises',
    phase: 'early_prosthetic',
    durationMinutes: 6,
    why: 'Builds confidence putting weight through the prosthetic leg and trains the brain to trust the new limb.',
  },
  {
    id: 'rolling-toe',
    title: 'Rolling over the toe (gait)',
    phase: 'early_prosthetic',
    durationMinutes: 5,
    why: 'Produces a more natural gait pattern and reduces the energy cost of walking.',
  },
  {
    id: 'sit-stand',
    title: 'Sitting and standing safely',
    phase: 'early_prosthetic',
    durationMinutes: 4,
    why: 'One of the most important daily activities. Correct technique prevents falls and reduces fatigue.',
  },
  {
    id: 'stairs',
    title: 'Stair technique',
    phase: 'advanced_prosthetic',
    durationMinutes: 5,
    why: 'Stairs require a specific technique to walk safely and efficiently.',
  },
  {
    id: 'fall-recovery',
    title: 'Fall recovery',
    phase: 'advanced_prosthetic',
    durationMinutes: 6,
    priority: 'high',
    why: 'Over half of prosthetic users fall in their first year. Knowing how to get up safely prevents further injury and reduces fear of falling.',
  },
];

export default function ExerciseLibraryScreen(): React.JSX.Element {
  const {t} = useTranslation();
  const {phaseLabel, isUnlocked} = usePhase();
  const navigation = useNavigation<any>();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.heading}>{t('exercises.title')}</Text>
      <View style={styles.phaseBadge}>
        <Text style={styles.phaseBadgeText}>Your stage: {phaseLabel}</Text>
      </View>

      <TouchableOpacity
        style={styles.mirrorCard}
        onPress={() => navigation.navigate('MirrorTherapy')}
        accessibilityLabel="Open Mirror Therapy session"
        accessibilityRole="button">
        <View style={styles.mirrorCardBadge}>
          <Text style={styles.mirrorCardBadgeText}>Guided session</Text>
        </View>
        <Text style={styles.mirrorCardTitle}>Mirror Therapy</Text>
        <Text style={styles.mirrorCardDesc}>
          Use your phone's camera to reduce phantom limb pain. Voice-guided, 10 minutes.
        </Text>
        <Text style={styles.mirrorCardArrow}>Start session →</Text>
      </TouchableOpacity>

      {EXERCISES.map(ex => {
        const unlocked = isUnlocked(ex.phase);
        return (
          <TouchableOpacity
            key={ex.id}
            style={[styles.card, !unlocked && styles.cardLocked]}
            disabled={!unlocked}
            onPress={() =>
              navigation.navigate('ExerciseDetail', {
                id: ex.id,
                title: ex.title,
                why: ex.why,
                durationMinutes: ex.durationMinutes,
                videoSource: ex.videoSource ?? '',
              })
            }
            accessibilityLabel={
              unlocked
                ? `${ex.title}, ${ex.durationMinutes} minutes`
                : `${ex.title} — locked`
            }
            accessibilityRole="button">
            <View style={styles.cardContent}>
              <View style={styles.cardHeader}>
                <Text style={[styles.cardTitle, !unlocked && styles.cardTitleLocked]}>
                  {ex.title}
                </Text>
                <Text style={styles.cardMeta}>{ex.durationMinutes} min</Text>
              </View>
              {unlocked && <Text style={styles.cardWhy}>{ex.why}</Text>}
              {ex.priority === 'high' && (
                <View style={styles.priorityBadge}>
                  <Text style={styles.priorityText}>Key exercise</Text>
                </View>
              )}
              {unlocked && <Text style={styles.cardArrow}>Watch →</Text>}
            </View>
            {!unlocked && <Text style={styles.lockIcon}>🔒</Text>}
          </TouchableOpacity>
        );
      })}

      <Text style={styles.clinicalNote}>{t('exercises.clinicalNote')}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: COLORS.bg},
  content: {padding: 20, paddingBottom: 100},
  heading: {fontSize: 28, fontWeight: '700', color: COLORS.text, marginBottom: 8},
  phaseBadge: {
    backgroundColor: COLORS.primaryLight,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
    alignSelf: 'flex-start',
    marginBottom: 20,
  },
  phaseBadgeText: {fontSize: 13, color: COLORS.primary, fontWeight: '600'},
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 12,
    padding: 16,
    marginBottom: 10,
    elevation: 1,
    shadowColor: COLORS.blackOverlay,
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.06,
    shadowRadius: 3,
    flexDirection: 'row',
    alignItems: 'center',
  },
  cardLocked: {opacity: 0.5},
  cardContent: {flex: 1},
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 4,
  },
  cardTitle: {fontSize: 15, fontWeight: '600', color: COLORS.text, flex: 1, marginRight: 8},
  cardTitleLocked: {color: COLORS.textFaint},
  cardMeta: {fontSize: 12, color: COLORS.textFaint, flexShrink: 0},
  cardWhy: {fontSize: 13, color: COLORS.textMuted, lineHeight: 18, marginBottom: 6},
  cardArrow: {fontSize: 13, color: COLORS.primary, fontWeight: '600'},
  priorityBadge: {
    backgroundColor: COLORS.amberBg,
    borderRadius: 4,
    paddingHorizontal: 8,
    paddingVertical: 2,
    alignSelf: 'flex-start',
    marginBottom: 6,
  },
  priorityText: {fontSize: 11, color: COLORS.warning, fontWeight: '700'},
  lockIcon: {fontSize: 18},
  mirrorCard: {
    backgroundColor: COLORS.primaryLight,
    borderRadius: 14,
    padding: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: COLORS.primary,
  },
  mirrorCardBadge: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.primary,
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
    marginBottom: 8,
  },
  mirrorCardBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.textWhite,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  mirrorCardTitle: {fontSize: 17, fontWeight: '700', color: COLORS.primary, marginBottom: 4},
  mirrorCardDesc: {fontSize: 13, color: COLORS.primary, lineHeight: 18, marginBottom: 8, opacity: 0.8},
  mirrorCardArrow: {fontSize: 14, fontWeight: '700', color: COLORS.primary},
  clinicalNote: {
    fontSize: 12,
    color: COLORS.textFaint,
    textAlign: 'center',
    marginTop: 12,
    fontStyle: 'italic',
  },
});
