import React, {useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Linking,
  Alert,
} from 'react-native';
import {savePHQResult} from '../../services/storage';
import {CRISIS} from '../../constants/crisis';
import {COLORS} from '../../constants/colors';
import {getSeverity} from '../../utils/phq';

/**
 * PHQ-2 → PHQ-9 Screening Component
 *
 * Flow:
 *   intro → phq2 (q1, q2) → [if score < 3: low_result] → phq9 (q1–q9) → result
 *
 * PHQ-9 item 9 (suicidal ideation): ANY score > 0 → crisis screen immediately.
 * PHQ-9 total >= 20: also routes to crisis.
 * Both are non-negotiable safety rules — do not remove.
 *
 * Score interpretation (PHQ-9):
 *   0–4:   Minimal
 *   5–9:   Mild
 *   10–14: Moderate
 *   15–19: Moderately severe
 *   20+:   Severe → crisis
 *
 * All result text is plain language, not clinical. No AI-generated content.
 * SADAG partnership required for any changes to crisis content.
 */

// ─── Questions ───────────────────────────────────────────────────────────────

const PHQ2_QUESTIONS = [
  'Over the last 2 weeks, how often have you been bothered by feeling down, depressed, or hopeless?',
  'Over the last 2 weeks, how often have you been bothered by little interest or pleasure in doing things?',
];

const PHQ9_QUESTIONS = [
  'Feeling down, depressed, or hopeless',
  'Little interest or pleasure in doing things',
  'Trouble falling or staying asleep, or sleeping too much',
  'Feeling tired or having little energy',
  'Poor appetite or overeating',
  'Feeling bad about yourself — or that you are a failure or have let yourself or your family down',
  'Trouble concentrating on things, such as reading the newspaper or watching television',
  'Moving or speaking so slowly that other people could have noticed — or the opposite, being so fidgety or restless that you have been moving around much more than usual',
  // Item 9 — suicidal ideation. ANY score > 0 triggers crisis escalation.
  'Thoughts that you would be better off dead, or of hurting yourself in some way',
];

const PHQ9_ITEM_9_INDEX = 8;

const OPTIONS = [
  {label: 'Not at all', score: 0},
  {label: 'Several days', score: 1},
  {label: 'More than half the days', score: 2},
  {label: 'Nearly every day', score: 3},
];

// ─── Result text ─────────────────────────────────────────────────────────────
// Severity colours/labels come from the shared getSeverity utility (utils/phq).
// This function adds the user-facing meaning + action text specific to this component.

interface ResultDetails {
  meaning: string;
  action: string;
}

function getResultDetails(score: number): ResultDetails {
  if (score <= 4) {
    return {
      meaning: 'Your score suggests minimal depressive symptoms.',
      action:
        'Keep checking in weekly. If things feel heavier at any point, come back here — or tap the Help button at any time.',
    };
  }
  if (score <= 9) {
    return {
      meaning: 'Your score suggests mild depressive symptoms.',
      action:
        'It helps to talk to someone. SADAG (0800 567 567) is free and confidential. Your feelings make sense given what you have been through.',
    };
  }
  if (score <= 14) {
    return {
      meaning: 'Your score suggests moderate depressive symptoms.',
      action:
        'Please consider speaking to a healthcare provider, or calling SADAG (0800 567 567). You do not have to manage this alone.',
    };
  }
  if (score <= 19) {
    return {
      meaning: 'Your score suggests moderately severe depressive symptoms.',
      action:
        'Please contact a healthcare provider soon, or call SADAG (0800 567 567) now. They can help you find the right support.',
    };
  }
  // 20+ handled by crisis escalation before reaching here
  return {
    meaning: 'Your score is in the severe range.',
    action: 'Please call SADAG (0800 567 567) or Lifeline (0861 322 322) now.',
  };
}

// ─── Component ───────────────────────────────────────────────────────────────

type Phase =
  | 'intro'
  | 'phq2'
  | 'phq9_transition'
  | 'phq9'
  | 'low_result'
  | 'result';

interface PHQScreeningProps {
  onComplete: (phq9Score: number | null) => void;
  onCrisis: () => void;
  onBack?: () => void;
}

export default function PHQScreening({
  onComplete,
  onCrisis,
  onBack,
}: PHQScreeningProps): React.JSX.Element {
  const [phase, setPhase] = useState<Phase>('intro');
  const [currentQ, setCurrentQ] = useState(0);
  const [phq2Scores, setPhq2Scores] = useState<number[]>([]);
  const [phq9Scores, setPhq9Scores] = useState<number[]>([]);
  const [finalScore, setFinalScore] = useState<number>(0);

  // ── PHQ-2 answer handler ──────────────────────────────────────────────────

  function handlePHQ2(score: number) {
    const updated = [...phq2Scores, score];

    if (currentQ < PHQ2_QUESTIONS.length - 1) {
      setPhq2Scores(updated);
      setCurrentQ(currentQ + 1);
      return;
    }

    // PHQ-2 complete
    const total = updated.reduce((a, b) => a + b, 0);
    const savedPhq2 = updated;
    setPhq2Scores(savedPhq2);

    if (total < 3) {
      // Low score — no full PHQ-9 needed
      savePHQResult({
        date: new Date().toISOString(),
        phq2Score: total,
        escalated: false,
      });
      setPhase('low_result');
    } else {
      setPhase('phq9_transition');
    }
  }

  // ── PHQ-9 answer handler ──────────────────────────────────────────────────

  function handlePHQ9(score: number) {
    // Item 9 — suicidal ideation — any positive triggers crisis
    if (currentQ === PHQ9_ITEM_9_INDEX && score > 0) {
      const partial = [...phq9Scores, score];
      const total = partial.reduce((a, b) => a + b, 0);
      savePHQResult({
        date: new Date().toISOString(),
        phq2Score: phq2Scores.reduce((a, b) => a + b, 0),
        phq9Score: total,
        escalated: true,
      });
      onCrisis();
      return;
    }

    const updated = [...phq9Scores, score];

    if (currentQ < PHQ9_QUESTIONS.length - 1) {
      setPhq9Scores(updated);
      setCurrentQ(currentQ + 1);
      return;
    }

    // PHQ-9 complete
    const total = updated.reduce((a, b) => a + b, 0);

    // Severe score — crisis escalation
    if (total >= 20) {
      savePHQResult({
        date: new Date().toISOString(),
        phq2Score: phq2Scores.reduce((a, b) => a + b, 0),
        phq9Score: total,
        escalated: true,
      });
      onCrisis();
      return;
    }

    savePHQResult({
      date: new Date().toISOString(),
      phq2Score: phq2Scores.reduce((a, b) => a + b, 0),
      phq9Score: total,
      escalated: false,
    });

    setFinalScore(total);
    setPhq9Scores(updated);
    setPhase('result');
    onComplete(total);
  }

  // ── Phases ────────────────────────────────────────────────────────────────

  if (phase === 'intro') {
    return (
      <View style={s.screen}>
        <View style={s.body}>
          <Text style={s.heading}>Weekly check-in</Text>
          <Text style={s.bodyText}>
            Two questions about how you have been feeling over the last 2 weeks.
            This takes about 1 minute.
          </Text>
          <Text style={s.bodyText}>
            Your answers are stored only on this device. They are never shared
            without your permission.
          </Text>
          <View style={s.safetyNote}>
            <Text style={s.safetyNoteText}>
              If at any point you feel unsafe, tap the red{' '}
              <Text style={s.bold}>Help</Text> button on screen —
              or call SADAG on {CRISIS.sadag.displayPhone}.
            </Text>
          </View>
        </View>
        <View style={s.footer}>
          <TouchableOpacity
            style={s.primaryBtn}
            onPress={() => {
              setPhase('phq2');
              setCurrentQ(0);
            }}
            accessibilityLabel="Start check-in">
            <Text style={s.primaryBtnText}>Start</Text>
          </TouchableOpacity>
          {onBack && (
            <TouchableOpacity style={s.ghostBtn} onPress={onBack}>
              <Text style={s.ghostBtnText}>Not now</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    );
  }

  if (phase === 'phq2') {
    return (
      <QuestionView
        label="Check-in"
        question={PHQ2_QUESTIONS[currentQ]}
        questionNumber={currentQ + 1}
        totalQuestions={PHQ2_QUESTIONS.length}
        totalProgress={currentQ + 1}
        progressOutOf={PHQ2_QUESTIONS.length + PHQ9_QUESTIONS.length}
        onAnswer={handlePHQ2}
      />
    );
  }

  if (phase === 'phq9_transition') {
    return (
      <View style={s.screen}>
        <View style={s.body}>
          <Text style={s.heading}>A few more questions</Text>
          <Text style={s.bodyText}>
            Based on your answers, we have a few more questions. These help give
            a clearer picture of how you have been feeling.
          </Text>
          <Text style={s.bodyText}>
            There are 9 questions. Each question covers the last 2 weeks.
          </Text>
        </View>
        <View style={s.footer}>
          <TouchableOpacity
            style={s.primaryBtn}
            onPress={() => {
              setPhq9Scores([]);
              setCurrentQ(0);
              setPhase('phq9');
            }}
            accessibilityLabel="Continue to full check-in">
            <Text style={s.primaryBtnText}>Continue</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  if (phase === 'phq9') {
    const isItem9 = currentQ === PHQ9_ITEM_9_INDEX;
    const progressOffset = PHQ2_QUESTIONS.length;
    return (
      <QuestionView
        label="Check-in"
        question={PHQ9_QUESTIONS[currentQ]}
        questionNumber={currentQ + 1}
        totalQuestions={PHQ9_QUESTIONS.length}
        totalProgress={progressOffset + currentQ + 1}
        progressOutOf={PHQ2_QUESTIONS.length + PHQ9_QUESTIONS.length}
        onAnswer={handlePHQ9}
        item9Warning={isItem9}
      />
    );
  }

  if (phase === 'low_result') {
    return (
      <ResultView
        score={phq2Scores.reduce((a, b) => a + b, 0)}
        isLow
        onDone={() => onComplete(null)}
      />
    );
  }

  // result phase
  return (
    <ResultView
      score={finalScore}
      isLow={false}
      onDone={() => onComplete(finalScore)}
    />
  );
}

// ─── QuestionView ─────────────────────────────────────────────────────────────

interface QuestionViewProps {
  label: string;
  question: string;
  questionNumber: number;
  totalQuestions: number;
  totalProgress: number;
  progressOutOf: number;
  onAnswer: (score: number) => void;
  item9Warning?: boolean;
}

function QuestionView({
  label,
  question,
  questionNumber,
  totalQuestions,
  totalProgress,
  progressOutOf,
  onAnswer,
  item9Warning,
}: QuestionViewProps) {
  const pct = (totalProgress / progressOutOf) * 100;

  return (
    <View style={s.screen}>
      {/* Progress bar */}
      <View style={s.progressContainer}>
        <View style={s.progressTrack}>
          <View style={[s.progressFill, {width: `${pct}%`}]} />
        </View>
        <Text style={s.progressLabel}>
          {label} · {questionNumber} of {totalQuestions}
        </Text>
      </View>

      <ScrollView
        style={s.questionScroll}
        contentContainerStyle={s.questionScrollContent}>
        <Text style={s.question}>{question}</Text>

        {item9Warning && (
          <View style={s.item9Warning}>
            <Text style={s.item9WarningText}>
              If you answer anything other than "Not at all", we will show you
              free, confidential support resources.
            </Text>
          </View>
        )}

        <View style={s.options}>
          {OPTIONS.map(opt => (
            <TouchableOpacity
              key={opt.score}
              style={s.option}
              onPress={() => onAnswer(opt.score)}
              accessibilityLabel={opt.label}
              accessibilityRole="button">
              <View style={s.optionScore}>
                <Text style={s.optionScoreText}>{opt.score}</Text>
              </View>
              <Text style={s.optionLabel}>{opt.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

// ─── ResultView ───────────────────────────────────────────────────────────────

interface ResultViewProps {
  score: number;
  isLow: boolean;
  onDone: () => void;
}

function ResultView({score, isLow, onDone}: ResultViewProps) {
  if (isLow) {
    return (
      <View style={s.screen}>
        <View style={s.resultBody}>
          <View style={[s.scoreBadge, {backgroundColor: COLORS.successBg}]}>
            <Text style={[s.scoreBadgeScore, {color: COLORS.success}]}>{score}</Text>
            <Text style={[s.scoreBadgeLabel, {color: COLORS.success}]}>out of 6</Text>
          </View>
          <Text style={s.resultHeading}>All good</Text>
          <Text style={s.resultMeaning}>
            Your answers suggest you are managing okay right now. That can change
            — check in again next week.
          </Text>
          <Text style={s.resultAction}>
            If things feel heavier at any point, come back here or tap the Help
            button at any time.
          </Text>
        </View>
        <View style={s.footer}>
          <TouchableOpacity style={s.primaryBtn} onPress={onDone}>
            <Text style={s.primaryBtnText}>Done</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  const sev = getSeverity(score);
  const details = getResultDetails(score);

  function dialSADAG() {
    Linking.openURL(`tel:${CRISIS.sadag.phone}`).catch(() =>
      Alert.alert('Cannot open dialler', `Please call ${CRISIS.sadag.displayPhone}`),
    );
  }

  return (
    <ScrollView style={s.resultScroll} contentContainerStyle={s.resultScrollContent}>
      {/* Score badge */}
      <View style={[s.scoreBadge, {backgroundColor: sev.bg}]}>
        <Text style={[s.scoreBadgeScore, {color: sev.colour}]}>{score}</Text>
        <Text style={[s.scoreBadgeLabel, {color: sev.colour}]}>out of 27</Text>
      </View>

      {/* Severity label */}
      <View style={[s.severityChip, {backgroundColor: sev.bg, borderColor: sev.colour}]}>
        <Text style={[s.severityChipText, {color: sev.colour}]}>{sev.label}</Text>
      </View>

      <Text style={s.resultHeading}>Your result</Text>
      <Text style={s.resultMeaning}>{details.meaning}</Text>
      <Text style={s.resultAction}>{details.action}</Text>

      {/* Score breakdown bar */}
      <View style={s.barContainer}>
        <Text style={s.barLabel}>Score breakdown</Text>
        <View style={s.barTrack}>
          <View
            style={[
              s.barFill,
              {
                width: `${(score / 27) * 100}%`,
                backgroundColor: sev.colour,
              },
            ]}
          />
        </View>
        <View style={s.barMarkers}>
          <Text style={s.barMarker}>0{'\n'}Minimal</Text>
          <Text style={s.barMarker}>5{'\n'}Mild</Text>
          <Text style={s.barMarker}>10{'\n'}Moderate</Text>
          <Text style={s.barMarker}>15{'\n'}Severe</Text>
        </View>
      </View>

      {/* SADAG resource — always shown */}
      <View style={s.resourceCard}>
        <Text style={s.resourceTitle}>Free support — available now</Text>
        <Text style={s.resourceName}>{CRISIS.sadag.label}</Text>
        <TouchableOpacity
          onPress={dialSADAG}
          accessibilityLabel={`Call SADAG ${CRISIS.sadag.displayPhone}`}>
          <Text style={s.resourcePhone}>{CRISIS.sadag.displayPhone}</Text>
        </TouchableOpacity>
        <Text style={s.resourceDesc}>{CRISIS.sadag.description}</Text>
      </View>

      <TouchableOpacity style={s.primaryBtn} onPress={onDone}>
        <Text style={s.primaryBtnText}>Done</Text>
      </TouchableOpacity>

      <View style={{height: 40}} />
    </ScrollView>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const s = StyleSheet.create({
  screen: {flex: 1, backgroundColor: COLORS.card},

  // Progress bar
  progressContainer: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 8,
    backgroundColor: COLORS.card,
  },
  progressTrack: {
    height: 4,
    backgroundColor: COLORS.border,
    borderRadius: 2,
    overflow: 'hidden',
    marginBottom: 6,
  },
  progressFill: {
    height: '100%',
    backgroundColor: COLORS.primary,
    borderRadius: 2,
  },
  progressLabel: {fontSize: 12, color: COLORS.textPlaceholder},

  // Question
  questionScroll: {flex: 1},
  questionScrollContent: {padding: 20, paddingBottom: 40},
  question: {
    fontSize: 20,
    fontWeight: '600',
    color: COLORS.text,
    lineHeight: 30,
    marginBottom: 20,
    marginTop: 8,
  },

  // Item 9 warning
  item9Warning: {
    backgroundColor: COLORS.amberBg,
    borderRadius: 10,
    padding: 14,
    marginBottom: 16,
    borderLeftWidth: 3,
    borderLeftColor: COLORS.amber,
  },
  item9WarningText: {fontSize: 14, color: '#7D6608', lineHeight: 20},

  // Options
  options: {gap: 12},
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primaryFaint,
    borderRadius: 14,
    padding: 16,
    minHeight: 64,
  },
  optionScore: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#DDE3F5',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  optionScoreText: {fontSize: 14, fontWeight: '700', color: COLORS.primary},
  optionLabel: {fontSize: 16, color: COLORS.text, flex: 1},

  // Intro / transition body
  body: {flex: 1, padding: 24, justifyContent: 'center'},
  heading: {fontSize: 26, fontWeight: '700', color: COLORS.text, marginBottom: 16},
  bodyText: {fontSize: 16, color: COLORS.textSecondary, lineHeight: 24, marginBottom: 12},
  safetyNote: {
    backgroundColor: COLORS.primaryFaint,
    borderRadius: 10,
    padding: 14,
    marginTop: 8,
  },
  safetyNoteText: {fontSize: 14, color: COLORS.primary, lineHeight: 20},
  bold: {fontWeight: '700'},

  // Footer
  footer: {padding: 20, paddingBottom: 36, gap: 10},
  primaryBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: 14,
    paddingVertical: 18,
    alignItems: 'center',
  },
  primaryBtnText: {color: COLORS.textWhite, fontSize: 17, fontWeight: '700'},
  ghostBtn: {alignItems: 'center', paddingVertical: 14},
  ghostBtnText: {fontSize: 16, color: COLORS.textFaint},

  // Result
  resultScroll: {flex: 1, backgroundColor: COLORS.bg},
  resultScrollContent: {padding: 24, alignItems: 'center'},
  resultBody: {flex: 1, padding: 24, alignItems: 'center', justifyContent: 'center'},
  scoreBadge: {
    width: 120,
    height: 120,
    borderRadius: 60,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  scoreBadgeScore: {fontSize: 42, fontWeight: '800'},
  scoreBadgeLabel: {fontSize: 13, fontWeight: '600'},
  severityChip: {
    borderRadius: 20,
    borderWidth: 1.5,
    paddingHorizontal: 16,
    paddingVertical: 6,
    marginBottom: 20,
  },
  severityChipText: {fontSize: 14, fontWeight: '700'},
  resultHeading: {
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 8,
    textAlign: 'center',
  },
  resultMeaning: {
    fontSize: 16,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 8,
  },
  resultAction: {
    fontSize: 15,
    color: '#555',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 24,
  },

  // Score bar
  barContainer: {
    width: '100%',
    backgroundColor: COLORS.card,
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
  },
  barLabel: {fontSize: 12, color: COLORS.textPlaceholder, marginBottom: 8, fontWeight: '600'},
  barTrack: {
    height: 10,
    backgroundColor: COLORS.border,
    borderRadius: 5,
    overflow: 'hidden',
    marginBottom: 6,
  },
  barFill: {height: '100%', borderRadius: 5},
  barMarkers: {flexDirection: 'row', justifyContent: 'space-between'},
  barMarker: {fontSize: 10, color: COLORS.textPlaceholder, textAlign: 'center'},

  // Resource card
  resourceCard: {
    width: '100%',
    backgroundColor: COLORS.card,
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.primary,
  },
  resourceTitle: {fontSize: 12, color: COLORS.textFaint, marginBottom: 8, fontWeight: '600'},
  resourceName: {fontSize: 15, fontWeight: '700', color: COLORS.text},
  resourcePhone: {
    fontSize: 26,
    fontWeight: '800',
    color: COLORS.primary,
    marginVertical: 4,
  },
  resourceDesc: {fontSize: 12, color: COLORS.textMuted},
});
