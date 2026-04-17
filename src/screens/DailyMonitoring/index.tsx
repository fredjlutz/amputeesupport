import React, {useState, useCallback} from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import {saveDailyRecord, getDailyRecord, DailyRecord} from '../../services/storage';
import TrafficLight from '../../components/TrafficLight';
import {COLORS} from '../../constants/colors';

/**
 * Daily Self-Monitoring Loop
 *
 * Step-based wizard. Each step takes under 60 seconds.
 * On entry: checks if today is already done and shows summary if so.
 *
 * Steps:
 *   0 — Home   (today done? show summary : show start)
 *   1 — Socket comfort  (0–10 grid)
 *   2 — Skin check      (all clear / concern → show escalation tip)
 *   3 — Pain diary      (phantom 0–10, residual 0–10, optional note)
 *   4 — Mood            (5 emoji options, auto-advances)
 *   5 — Summary / done
 *
 * Design principles:
 * - Min 48dp touch targets (one-handed, on crutches — Principle 12)
 * - All data AES-256 encrypted at rest (POPIA — Principle 13)
 * - Fully offline — no network calls (Principle 1)
 */

const TODAY = new Date().toISOString().split('T')[0];

const MOOD_OPTIONS = [
  {score: 1, emoji: '😞', label: 'Very low'},
  {score: 2, emoji: '😟', label: 'Low'},
  {score: 3, emoji: '😐', label: 'Okay'},
  {score: 4, emoji: '🙂', label: 'Good'},
  {score: 5, emoji: '😊', label: 'Great'},
];

type Step = 'home' | 'socket' | 'skin' | 'pain' | 'mood' | 'summary';

export default function DailyMonitoringScreen(): React.JSX.Element {
  const navigation = useNavigation<any>();
  const [step, setStep] = useState<Step>('home');
  const [todayRecord, setTodayRecord] = useState<DailyRecord | null>(null);

  // Working values
  const [socketComfort, setSocketComfort] = useState<number | null>(null);
  const [skinClear, setSkinClear] = useState<boolean | null>(null);
  const [phantomPain, setPhantomPain] = useState<number | null>(null);
  const [residualPain, setResidualPain] = useState<number | null>(null);
  const [painNote, setPainNote] = useState('');
  const [mood, setMood] = useState<number | null>(null);

  useFocusEffect(
    useCallback(() => {
      const record = getDailyRecord(TODAY);
      setTodayRecord(record);
      if (record) {
        setStep('summary');
        // Pre-fill from saved record so summary shows correct values
        setSocketComfort(record.socketComfort ?? null);
        setSkinClear(record.skinCheckComplete ?? null);
        setPhantomPain(record.phantomPain ?? null);
        setResidualPain(record.residualPain ?? null);
        setPainNote(record.painNote ?? '');
        setMood(record.mood ?? null);
      } else {
        setStep('home');
      }
    }, []),
  );

  function startCheckin() {
    setSocketComfort(null);
    setSkinClear(null);
    setPhantomPain(null);
    setResidualPain(null);
    setPainNote('');
    setMood(null);
    setStep('socket');
  }

  function saveAndFinish(finalMood: number) {
    const record: DailyRecord = {
      date: TODAY,
      socketComfort: socketComfort ?? undefined,
      skinCheckComplete: skinClear ?? undefined,
      phantomPain: phantomPain ?? undefined,
      residualPain: residualPain ?? undefined,
      painNote: painNote.trim() || undefined,
      mood: finalMood,
    };
    saveDailyRecord(record);
    setTodayRecord(record);
    setMood(finalMood);
    setStep('summary');
  }

  // ── Step: Home ─────────────────────────────────────────────────────────────
  if (step === 'home') {
    return (
      <View style={s.screen}>
        <View style={s.homeContent}>
          <Text style={s.heading}>Daily check-in</Text>
          <Text style={s.homeSubtitle}>
            Four quick checks. Under 3 minutes total.
          </Text>
          <View style={s.stepList}>
            {[
              {icon: '🦵', label: 'Socket comfort'},
              {icon: '👁', label: 'Skin check'},
              {icon: '📊', label: 'Pain diary'},
              {icon: '💬', label: 'Mood'},
            ].map((item, i) => (
              <View key={i} style={s.stepListItem}>
                <Text style={s.stepListIcon}>{item.icon}</Text>
                <Text style={s.stepListLabel}>{item.label}</Text>
              </View>
            ))}
          </View>
        </View>
        <View style={s.footer}>
          <TouchableOpacity
            style={s.primaryBtn}
            onPress={startCheckin}
            accessibilityLabel="Start daily check-in">
            <Text style={s.primaryBtnText}>Start check-in</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={s.ghostBtn}
            onPress={() => navigation.navigate('DailyHistory')}
            accessibilityLabel="View history">
            <Text style={s.ghostBtnText}>View history →</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  // ── Step: Socket comfort ───────────────────────────────────────────────────
  if (step === 'socket') {
    return (
      <StepShell
        stepNumber={1}
        totalSteps={4}
        title="Socket comfort"
        hint="0 = unbearable   ·   10 = perfect fit"
        onBack={() => setStep('home')}>
        <View style={s.scoreGrid}>
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => (
            <TouchableOpacity
              key={n}
              style={[s.scoreBtn, socketComfort === n && s.scoreBtnActive]}
              onPress={() => setSocketComfort(n)}
              accessibilityLabel={`Socket comfort ${n}`}>
              <Text style={[s.scoreBtnText, socketComfort === n && s.scoreBtnTextActive]}>
                {n}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
        {socketComfort !== null && socketComfort <= 3 && (
          <View style={s.lowScoreTip}>
            <Text style={s.lowScoreTipText}>
              A low score often means volume change in the stump. Check your
              sock ply, and contact your prosthetist if this continues.
            </Text>
          </View>
        )}
        <TouchableOpacity
          style={[s.nextBtn, socketComfort === null && s.nextBtnDisabled]}
          onPress={() => socketComfort !== null && setStep('skin')}
          disabled={socketComfort === null}
          accessibilityLabel="Next">
          <Text style={s.nextBtnText}>Next →</Text>
        </TouchableOpacity>
      </StepShell>
    );
  }

  // ── Step: Skin check ───────────────────────────────────────────────────────
  if (step === 'skin') {
    return (
      <StepShell
        stepNumber={2}
        totalSteps={4}
        title="Skin check"
        hint="Look at your stump — redness, swelling, any breakdown?"
        onBack={() => setStep('socket')}>
        <View style={s.skinBtnGroup}>
          <TouchableOpacity
            style={[s.skinBtn, skinClear === true && s.skinBtnGreen]}
            onPress={() => setSkinClear(true)}
            accessibilityLabel="Skin all clear">
            <Text style={s.skinBtnEmoji}>✓</Text>
            <Text style={[s.skinBtnLabel, skinClear === true && s.skinBtnLabelActive]}>
              All clear
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[s.skinBtn, skinClear === false && s.skinBtnAmber]}
            onPress={() => setSkinClear(false)}
            accessibilityLabel="I have a concern">
            <Text style={s.skinBtnEmoji}>⚠</Text>
            <Text style={[s.skinBtnLabel, skinClear === false && s.skinBtnLabelActive]}>
              I have a concern
            </Text>
          </TouchableOpacity>
        </View>

        {skinClear === false && (
          <View style={s.skinConcernCard}>
            <TrafficLight
              level="amber"
              title="Possible skin issue"
              instruction="Stop wearing the prosthesis if there is any open skin or unresolved redness. Contact your prosthetist or clinic within 24–48 hours."
            />
            <TrafficLight
              level="red"
              title="Spreading redness, warmth, swelling, discharge, or fever"
              instruction="This may be infection. Seek medical attention today — do not wait."
              emergencyNumber="10177"
            />
            <TouchableOpacity
              style={s.resourceLink}
              onPress={() => navigation.navigate('Escalation')}
              accessibilityLabel="Open full symptom guide">
              <Text style={s.resourceLinkText}>Full symptom guide →</Text>
            </TouchableOpacity>
          </View>
        )}

        <TouchableOpacity
          style={[s.nextBtn, skinClear === null && s.nextBtnDisabled]}
          onPress={() => skinClear !== null && setStep('pain')}
          disabled={skinClear === null}
          accessibilityLabel="Next">
          <Text style={s.nextBtnText}>Next →</Text>
        </TouchableOpacity>
      </StepShell>
    );
  }

  // ── Step: Pain diary ───────────────────────────────────────────────────────
  if (step === 'pain') {
    return (
      <KeyboardAvoidingView
        style={{flex: 1}}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <StepShell
          stepNumber={3}
          totalSteps={4}
          title="Pain diary"
          hint="Log separately — pain in the missing limb vs pain in the stump"
          onBack={() => setStep('skin')}
          scrollable>
          <Text style={s.painSectionLabel}>Phantom limb pain</Text>
          <Text style={s.painSectionHint}>
            Sensation or pain in the limb that is no longer there
          </Text>
          <ScaleRow
            value={phantomPain}
            onChange={setPhantomPain}
            label="Phantom pain"
          />

          <Text style={[s.painSectionLabel, {marginTop: 20}]}>Stump pain</Text>
          <Text style={s.painSectionHint}>
            Pain in the remaining part of your limb
          </Text>
          <ScaleRow
            value={residualPain}
            onChange={setResidualPain}
            label="Stump pain"
          />

          <Text style={[s.painSectionLabel, {marginTop: 20}]}>
            Note (optional)
          </Text>
          <TextInput
            style={s.noteInput}
            placeholder="Describe what the pain feels like, or what makes it better or worse…"
            placeholderTextColor="#BBB"
            multiline
            numberOfLines={3}
            value={painNote}
            onChangeText={setPainNote}
            accessibilityLabel="Pain note"
          />

          <TouchableOpacity
            style={s.nextBtn}
            onPress={() => setStep('mood')}
            accessibilityLabel="Next">
            <Text style={s.nextBtnText}>Next →</Text>
          </TouchableOpacity>
        </StepShell>
      </KeyboardAvoidingView>
    );
  }

  // ── Step: Mood (auto-advance on selection) ─────────────────────────────────
  if (step === 'mood') {
    return (
      <StepShell
        stepNumber={4}
        totalSteps={4}
        title="How are you feeling?"
        hint="Overall mood today"
        onBack={() => setStep('pain')}>
        <View style={s.moodGrid}>
          {MOOD_OPTIONS.map(opt => (
            <TouchableOpacity
              key={opt.score}
              style={[s.moodBtn, mood === opt.score && s.moodBtnActive]}
              onPress={() => {
                setMood(opt.score);
                saveAndFinish(opt.score);
              }}
              accessibilityLabel={`Mood: ${opt.label}`}>
              <Text style={s.moodEmoji}>{opt.emoji}</Text>
              <Text style={[s.moodLabel, mood === opt.score && s.moodLabelActive]}>
                {opt.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </StepShell>
    );
  }

  // ── Step: Summary ──────────────────────────────────────────────────────────
  return (
    <ScrollView style={s.screen} contentContainerStyle={s.summaryContent}>
      <View style={s.summaryDone}>
        <Text style={s.summaryDoneIcon}>✓</Text>
        <Text style={s.summaryDoneTitle}>
          {todayRecord ? "Today's check-in" : 'Check-in complete'}
        </Text>
        <Text style={s.summaryDoneDate}>
          {new Date().toLocaleDateString('en-ZA', {
            weekday: 'long',
            day: 'numeric',
            month: 'long',
          })}
        </Text>
      </View>

      <View style={s.summaryGrid}>
        <SummaryTile
          icon="🦵"
          label="Socket comfort"
          value={socketComfort !== null ? `${socketComfort}/10` : '—'}
          colour={
            socketComfort === null ? COLORS.textPlaceholder
            : socketComfort <= 3 ? COLORS.danger
            : socketComfort <= 6 ? COLORS.warning
            : COLORS.success
          }
        />
        <SummaryTile
          icon="👁"
          label="Skin check"
          value={skinClear === null ? '—' : skinClear ? 'Clear' : 'Concern'}
          colour={skinClear === false ? COLORS.warning : COLORS.success}
        />
        <SummaryTile
          icon="👻"
          label="Phantom pain"
          value={phantomPain !== null ? `${phantomPain}/10` : '—'}
          colour={
            phantomPain === null ? COLORS.textPlaceholder
            : phantomPain <= 3 ? COLORS.success
            : phantomPain <= 6 ? COLORS.warning
            : COLORS.danger
          }
        />
        <SummaryTile
          icon="🦴"
          label="Stump pain"
          value={residualPain !== null ? `${residualPain}/10` : '—'}
          colour={
            residualPain === null ? COLORS.textPlaceholder
            : residualPain <= 3 ? COLORS.success
            : residualPain <= 6 ? COLORS.warning
            : COLORS.danger
          }
        />
        <SummaryTile
          icon={mood !== null ? MOOD_OPTIONS[mood - 1].emoji : '—'}
          label="Mood"
          value={mood !== null ? MOOD_OPTIONS[mood - 1].label : '—'}
          colour="#2C3E8C"
        />
        {painNote.trim() ? (
          <View style={[s.summaryTile, {width: '100%'}]}>
            <Text style={s.summaryTileLabel}>Note</Text>
            <Text style={s.summaryNoteText}>{painNote}</Text>
          </View>
        ) : null}
      </View>

      <View style={s.summaryActions}>
        <TouchableOpacity
          style={s.ghostBtn}
          onPress={() => navigation.navigate('DailyHistory')}
          accessibilityLabel="View 7-day history">
          <Text style={s.ghostBtnText}>View history →</Text>
        </TouchableOpacity>
        {!todayRecord && (
          <TouchableOpacity
            style={s.ghostBtn}
            onPress={startCheckin}
            accessibilityLabel="Edit today's check-in">
            <Text style={s.ghostBtnText}>Edit</Text>
          </TouchableOpacity>
        )}
      </View>

      <View style={s.summaryResources}>
        <Text style={s.summaryResourcesLabel}>Guides</Text>
        <TouchableOpacity
          style={s.resourceLink}
          onPress={() => navigation.navigate('SkinCare')}
          accessibilityLabel="Skin and stump care guide">
          <Text style={s.resourceLinkText}>Skin & stump care →</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={s.resourceLink}
          onPress={() => navigation.navigate('FallPrevention')}
          accessibilityLabel="Fall prevention guide">
          <Text style={s.resourceLinkText}>Fall prevention →</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={s.resourceLink}
          onPress={() => navigation.navigate('Escalation')}
          accessibilityLabel="Symptom escalation guide">
          <Text style={s.resourceLinkText}>Symptom guide →</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

// ─── ScaleRow ─────────────────────────────────────────────────────────────────

function ScaleRow({
  value,
  onChange,
  label,
}: {
  value: number | null;
  onChange: (v: number) => void;
  label: string;
}) {
  return (
    <View style={s.scaleRow}>
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => (
        <TouchableOpacity
          key={n}
          style={[s.scaleBtn, value === n && s.scaleBtnActive]}
          onPress={() => onChange(n)}
          accessibilityLabel={`${label} ${n}`}>
          <Text style={[s.scaleBtnText, value === n && s.scaleBtnTextActive]}>
            {n}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

// ─── SummaryTile ──────────────────────────────────────────────────────────────

function SummaryTile({
  icon,
  label,
  value,
  colour,
}: {
  icon: string;
  label: string;
  value: string;
  colour: string;
}) {
  return (
    <View style={s.summaryTile}>
      <Text style={s.summaryTileIcon}>{icon}</Text>
      <Text style={s.summaryTileLabel}>{label}</Text>
      <Text style={[s.summaryTileValue, {color: colour}]}>{value}</Text>
    </View>
  );
}

// ─── StepShell ────────────────────────────────────────────────────────────────

interface StepShellProps {
  stepNumber: number;
  totalSteps: number;
  title: string;
  hint: string;
  onBack: () => void;
  children: React.ReactNode;
  scrollable?: boolean;
}

function StepShell({
  stepNumber,
  totalSteps,
  title,
  hint,
  onBack,
  children,
  scrollable,
}: StepShellProps) {
  const pct = (stepNumber / totalSteps) * 100;
  const inner = (
    <>
      <TouchableOpacity
        style={s.backRow}
        onPress={onBack}
        accessibilityLabel="Back">
        <Text style={s.backRowText}>← Back</Text>
      </TouchableOpacity>
      <View style={s.progressTrack}>
        <View style={[s.progressFill, {width: `${pct}%`}]} />
      </View>
      <Text style={s.stepCounter}>
        Step {stepNumber} of {totalSteps}
      </Text>
      <Text style={s.stepTitle}>{title}</Text>
      <Text style={s.stepHint}>{hint}</Text>
      {children}
    </>
  );

  if (scrollable) {
    return (
      <ScrollView style={s.screen} contentContainerStyle={s.stepContent}>
        {inner}
      </ScrollView>
    );
  }

  return (
    <View style={s.screen}>
      <View style={s.stepContent}>{inner}</View>
    </View>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const s = StyleSheet.create({
  screen: {flex: 1, backgroundColor: COLORS.card},

  // Home
  homeContent: {flex: 1, padding: 24, justifyContent: 'center'},
  heading: {fontSize: 28, fontWeight: '700', color: COLORS.text, marginBottom: 8},
  homeSubtitle: {fontSize: 16, color: COLORS.textMuted, marginBottom: 28, lineHeight: 22},
  stepList: {gap: 12},
  stepListItem: {flexDirection: 'row', alignItems: 'center'},
  stepListIcon: {fontSize: 22, width: 36},
  stepListLabel: {fontSize: 16, color: COLORS.textSecondary},

  // Step shell
  stepContent: {padding: 24, paddingBottom: 40},
  backRow: {marginBottom: 16},
  backRowText: {fontSize: 15, color: COLORS.primary, fontWeight: '600'},
  progressTrack: {
    height: 4,
    backgroundColor: COLORS.border,
    borderRadius: 2,
    overflow: 'hidden',
    marginBottom: 6,
  },
  progressFill: {height: '100%', backgroundColor: COLORS.primary, borderRadius: 2},
  stepCounter: {fontSize: 12, color: COLORS.textPlaceholder, marginBottom: 12},
  stepTitle: {fontSize: 24, fontWeight: '700', color: COLORS.text, marginBottom: 6},
  stepHint: {fontSize: 14, color: COLORS.textFaint, marginBottom: 20, lineHeight: 20},

  // Socket comfort score grid
  scoreGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 16,
  },
  scoreBtn: {
    width: 52,
    height: 52,
    borderRadius: 12,
    backgroundColor: COLORS.borderLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scoreBtnActive: {backgroundColor: COLORS.primary},
  scoreBtnText: {fontSize: 18, fontWeight: '700', color: COLORS.textSecondary},
  scoreBtnTextActive: {color: COLORS.textWhite},
  lowScoreTip: {
    backgroundColor: COLORS.amberBg,
    borderRadius: 10,
    padding: 14,
    marginBottom: 16,
    borderLeftWidth: 3,
    borderLeftColor: COLORS.warning,
  },
  lowScoreTipText: {fontSize: 14, color: '#7D6608', lineHeight: 20},

  // Skin check buttons
  skinBtnGroup: {flexDirection: 'row', gap: 12, marginBottom: 16},
  skinBtn: {
    flex: 1,
    height: 100,
    borderRadius: 14,
    backgroundColor: COLORS.borderLight,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
  },
  skinBtnGreen: {backgroundColor: COLORS.successBg, borderWidth: 2, borderColor: COLORS.success},
  skinBtnAmber: {backgroundColor: COLORS.amberBg, borderWidth: 2, borderColor: COLORS.warning},
  skinBtnEmoji: {fontSize: 28},
  skinBtnLabel: {fontSize: 14, fontWeight: '600', color: COLORS.textSecondary},
  skinBtnLabelActive: {color: COLORS.text},
  skinConcernCard: {marginBottom: 16},

  // Pain diary
  painSectionLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 4,
  },
  painSectionHint: {fontSize: 12, color: COLORS.textFaint, marginBottom: 10},
  scaleRow: {flexDirection: 'row', flexWrap: 'wrap', gap: 6},
  scaleBtn: {
    width: 42,
    height: 42,
    borderRadius: 10,
    backgroundColor: COLORS.borderLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scaleBtnActive: {backgroundColor: COLORS.primary},
  scaleBtnText: {fontSize: 15, fontWeight: '600', color: COLORS.textSecondary},
  scaleBtnTextActive: {color: COLORS.textWhite},
  noteInput: {
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 10,
    padding: 12,
    fontSize: 15,
    color: COLORS.text,
    minHeight: 80,
    textAlignVertical: 'top',
    marginBottom: 20,
  },

  // Mood
  moodGrid: {gap: 10},
  moodBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primaryFaint,
    borderRadius: 14,
    padding: 16,
    minHeight: 64,
    gap: 14,
  },
  moodBtnActive: {backgroundColor: COLORS.primary},
  moodEmoji: {fontSize: 28},
  moodLabel: {fontSize: 17, fontWeight: '600', color: COLORS.text},
  moodLabelActive: {color: COLORS.textWhite},

  // Next / footer buttons
  nextBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: 14,
    paddingVertical: 18,
    alignItems: 'center',
    marginTop: 8,
  },
  nextBtnDisabled: {backgroundColor: '#C0CAE8'},
  nextBtnText: {color: COLORS.textWhite, fontSize: 17, fontWeight: '700'},
  footer: {padding: 20, paddingBottom: 36, gap: 10},
  primaryBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: 14,
    paddingVertical: 18,
    alignItems: 'center',
  },
  primaryBtnText: {color: COLORS.textWhite, fontSize: 17, fontWeight: '700'},
  ghostBtn: {alignItems: 'center', paddingVertical: 14},
  ghostBtnText: {fontSize: 16, color: COLORS.primary, fontWeight: '600'},

  // Summary
  summaryContent: {padding: 24, paddingBottom: 60},
  summaryDone: {alignItems: 'center', marginBottom: 24},
  summaryDoneIcon: {fontSize: 52, marginBottom: 8},
  summaryDoneTitle: {fontSize: 22, fontWeight: '700', color: COLORS.text},
  summaryDoneDate: {fontSize: 14, color: COLORS.textFaint, marginTop: 4},
  summaryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 24,
  },
  summaryTile: {
    width: '47%',
    backgroundColor: COLORS.card,
    borderRadius: 14,
    padding: 14,
    elevation: 1,
    shadowColor: COLORS.blackOverlay,
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.06,
    shadowRadius: 3,
  },
  summaryTileIcon: {fontSize: 22, marginBottom: 4},
  summaryTileLabel: {fontSize: 11, color: COLORS.textPlaceholder, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 0.4},
  summaryTileValue: {fontSize: 20, fontWeight: '800', marginTop: 4},
  summaryNoteText: {fontSize: 14, color: COLORS.textSecondary, lineHeight: 20, marginTop: 4},
  summaryActions: {gap: 4},
  summaryResources: {
    marginTop: 8,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  summaryResourcesLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.primary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 8,
  },
  resourceLink: {paddingVertical: 10},
  resourceLinkText: {fontSize: 15, color: COLORS.primary, fontWeight: '600'},
});
