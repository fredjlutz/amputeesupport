import React, {useState, useCallback} from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Linking,
  Alert,
} from 'react-native';
import {useFocusEffect} from '@react-navigation/native';
import PHQScreening from '../../components/PHQScreening';
import {getPHQHistory, PHQResult} from '../../services/storage';
import {CRISIS} from '../../constants/crisis';
import {COLORS} from '../../constants/colors';
import {getSeverity} from '../../utils/phq';

/**
 * Mental Health Screen
 *
 * Not a mental health app — but mental health is unavoidable.
 * Depression affects 20–63% of amputees. Treatment gap: 75–92%.
 * Depression rebounds to 17–19% at 2.7 years post-discharge —
 * after formal care has ended. That's the gap this section fills.
 *
 * RULES — do not change without clinical review:
 * - No AI-generated mental health advice
 * - SADAG partnership required for crisis content changes
 * - PHQ-9 item 9 auto-escalation enforced in PHQScreening component
 * - Crisis button is always visible (App.tsx — not this screen's responsibility)
 * - PHQ-2 prompted weekly only — overdoing mood monitoring reinforces negative processing
 */

type ActiveView = 'home' | 'screening' | 'crisis' | 'grief' | 'baddays' | 'anger' | 'whenhelp';

function daysAgo(isoString: string): string {
  const diff = Date.now() - new Date(isoString).getTime();
  const days = Math.floor(diff / 86_400_000);
  if (days === 0) return 'Today';
  if (days === 1) return 'Yesterday';
  return `${days} days ago`;
}

// ─── Main component ───────────────────────────────────────────────────────────

export default function MentalHealthScreen(): React.JSX.Element {
  const [view, setView] = useState<ActiveView>('home');
  const [history, setHistory] = useState<PHQResult[]>([]);

  useFocusEffect(
    useCallback(() => {
      setHistory(getPHQHistory().slice().reverse().slice(0, 8));
    }, []),
  );

  // ── Views ──────────────────────────────────────────────────────────────────

  if (view === 'screening') {
    return (
      <PHQScreening
        onComplete={() => {
          setHistory(getPHQHistory().slice().reverse().slice(0, 8));
          setView('home');
        }}
        onCrisis={() => setView('crisis')}
        onBack={() => setView('home')}
      />
    );
  }

  if (view === 'crisis') {
    return <CrisisView onBack={() => setView('home')} />;
  }

  if (view === 'grief') {
    return <GriefView onBack={() => setView('home')} />;
  }

  if (view === 'baddays') {
    return <BadDaysView onBack={() => setView('home')} />;
  }

  if (view === 'anger') {
    return <AngerView onBack={() => setView('home')} />;
  }

  if (view === 'whenhelp') {
    return <WhenHelpView onBack={() => setView('home')} />;
  }

  return <HomeView history={history} onNav={setView} />;
}

// ─── HomeView ─────────────────────────────────────────────────────────────────

function HomeView({
  history,
  onNav,
}: {
  history: PHQResult[];
  onNav: (v: ActiveView) => void;
}) {
  const last = history[0] ?? null;
  const lastPHQ9 = history.find(h => h.phq9Score != null);

  function dialSADAG() {
    Linking.openURL(`tel:${CRISIS.sadag.phone}`).catch(() =>
      Alert.alert('Cannot open dialler', `Please call ${CRISIS.sadag.displayPhone}`),
    );
  }

  return (
    <ScrollView style={s.container} contentContainerStyle={s.content}>
      <Text style={s.heading}>Wellbeing</Text>

      {/* Last check-in status */}
      {last ? (
        <View style={s.statusCard}>
          <View style={s.statusRow}>
            <View>
              <Text style={s.statusLabel}>Last check-in</Text>
              <Text style={s.statusDate}>{daysAgo(last.date)}</Text>
            </View>
            {lastPHQ9 && (
              <ScoreChip score={lastPHQ9.phq9Score!} outOf={27} />
            )}
            {!lastPHQ9 && last.phq2Score != null && (
              <ScoreChip score={last.phq2Score} outOf={6} />
            )}
          </View>
          {history.length > 1 && <PHQHistoryBar history={history} />}
        </View>
      ) : (
        <View style={s.statusCard}>
          <Text style={s.noHistoryText}>
            No check-ins yet. Your first one takes about 1 minute.
          </Text>
        </View>
      )}

      {/* Weekly check-in CTA */}
      <TouchableOpacity
        style={s.primaryCard}
        onPress={() => onNav('screening')}
        accessibilityLabel="Start weekly check-in">
        <Text style={s.primaryCardLabel}>Weekly</Text>
        <Text style={s.primaryCardTitle}>How are you feeling?</Text>
        <Text style={s.primaryCardDesc}>
          Two questions. Takes about 1 minute.
        </Text>
        <View style={s.primaryCardArrow}>
          <Text style={s.primaryCardArrowText}>Start →</Text>
        </View>
      </TouchableOpacity>

      {/* Content cards */}
      <TouchableOpacity
        style={s.card}
        onPress={() => onNav('grief')}
        accessibilityLabel="Understanding grief">
        <Text style={s.cardTitle}>Understanding grief</Text>
        <Text style={s.cardDesc}>
          What you are feeling is grief. It has no timeline. Relief and grief
          can coexist. The bad days can come back months later — that is normal.
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={s.card}
        onPress={() => onNav('baddays')}
        accessibilityLabel="When bad days come">
        <Text style={s.cardTitle}>When bad days come</Text>
        <Text style={s.cardDesc}>
          Depression often peaks around 2 years post-amputation — not at the
          start. What to do when a bad day arrives out of nowhere.
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={s.card}
        onPress={() => onNav('anger')}
        accessibilityLabel="For the person who is angry">
        <Text style={s.cardTitle}>For the person who is angry</Text>
        <Text style={s.cardDesc}>
          Anger is a real part of this. What it means, and what to do when
          it is locked inside.
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={s.card}
        onPress={() => onNav('whenhelp')}
        accessibilityLabel="When to ask for help">
        <Text style={s.cardTitle}>When to ask for help</Text>
        <Text style={s.cardDesc}>
          The difference between normal grief and something that needs
          professional support — in plain language.
        </Text>
      </TouchableOpacity>

      {/* SADAG resource — always shown */}
      <View style={s.resourceCard}>
        <Text style={s.resourceCardLabel}>Free support — available now</Text>
        <Text style={s.resourceName}>{CRISIS.sadag.label}</Text>
        <TouchableOpacity onPress={dialSADAG} accessibilityLabel={`Call SADAG ${CRISIS.sadag.displayPhone}`}>
          <Text style={s.resourcePhone}>{CRISIS.sadag.displayPhone}</Text>
        </TouchableOpacity>
        <Text style={s.resourceDesc}>{CRISIS.sadag.description}</Text>
      </View>
    </ScrollView>
  );
}

// ─── ScoreChip ────────────────────────────────────────────────────────────────

function ScoreChip({score, outOf}: {score: number; outOf: number}) {
  const sev = getSeverity(outOf === 27 ? score : score * 3); // normalise phq2 for colour
  return (
    <View style={[s.scoreChip, {backgroundColor: sev.bg}]}>
      <Text style={[s.scoreChipNum, {color: sev.colour}]}>{score}</Text>
      <Text style={[s.scoreChipOut, {color: sev.colour}]}>/{outOf}</Text>
      <Text style={[s.scoreChipLabel, {color: sev.colour}]}>{sev.label}</Text>
    </View>
  );
}

// ─── PHQHistoryBar ────────────────────────────────────────────────────────────

function PHQHistoryBar({history}: {history: PHQResult[]}) {
  // Show last 8 results as small bars, newest on the right
  const items = history.slice().reverse().slice(0, 8);

  return (
    <View style={s.historyBar}>
      <Text style={s.historyBarLabel}>Past check-ins</Text>
      <View style={s.historyBarRow}>
        {items.map((item, i) => {
          const score = item.phq9Score ?? item.phq2Score * (27 / 6);
          const pct = Math.min((score / 27) * 100, 100);
          const sev = getSeverity(item.phq9Score ?? item.phq2Score * 3);
          return (
            <View key={i} style={s.historyBarItem}>
              <View style={s.historyBarTrack}>
                <View
                  style={[
                    s.historyBarFill,
                    {height: `${Math.max(pct, 5)}%`, backgroundColor: sev.colour},
                  ]}
                />
              </View>
              <Text style={s.historyBarDate}>
                {new Date(item.date).toLocaleDateString('en-ZA', {day: 'numeric', month: 'short'})}
              </Text>
            </View>
          );
        })}
      </View>
    </View>
  );
}

// ─── CrisisView ───────────────────────────────────────────────────────────────

function CrisisView({onBack}: {onBack: () => void}) {
  function dial(phone: string, label: string) {
    Linking.openURL(`tel:${phone}`).catch(() =>
      Alert.alert('Cannot open dialler', `Please call ${label}: ${phone}`),
    );
  }

  function sms(number: string) {
    Linking.openURL(`sms:${number}`).catch(() =>
      Alert.alert('Cannot open SMS', `Please send SMS to ${number}`),
    );
  }

  return (
    <ScrollView style={s.crisisScroll} contentContainerStyle={s.crisisContent}>
      <Text style={s.crisisHeading}>We want to make sure you are safe</Text>
      <Text style={s.crisisBody}>
        Based on your answers, we want to show you some support resources. These
        are free, confidential, and available now.
      </Text>

      <TouchableOpacity
        style={s.crisisResource}
        onPress={() => dial(CRISIS.sadag.phone, CRISIS.sadag.label)}
        accessibilityLabel={`Call SADAG ${CRISIS.sadag.displayPhone}`}>
        <Text style={s.crisisResourceLabel}>{CRISIS.sadag.label}</Text>
        <Text style={s.crisisResourcePhone}>{CRISIS.sadag.displayPhone}</Text>
        <Text style={s.crisisResourceDesc}>{CRISIS.sadag.description}</Text>
        <View style={s.callBadge}><Text style={s.callBadgeText}>Tap to call</Text></View>
      </TouchableOpacity>

      <TouchableOpacity
        style={s.crisisResource}
        onPress={() => dial(CRISIS.lifeline.phone, CRISIS.lifeline.label)}
        accessibilityLabel={`Call Lifeline ${CRISIS.lifeline.displayPhone}`}>
        <Text style={s.crisisResourceLabel}>{CRISIS.lifeline.label}</Text>
        <Text style={s.crisisResourcePhone}>{CRISIS.lifeline.displayPhone}</Text>
        <Text style={s.crisisResourceDesc}>{CRISIS.lifeline.description}</Text>
        <View style={s.callBadge}><Text style={s.callBadgeText}>Tap to call</Text></View>
      </TouchableOpacity>

      <TouchableOpacity
        style={s.crisisResource}
        onPress={() => sms(CRISIS.sms.number)}
        accessibilityLabel={`Send SMS to ${CRISIS.sms.displayNumber}`}>
        <Text style={s.crisisResourceLabel}>{CRISIS.sms.label}</Text>
        <Text style={s.crisisResourcePhone}>{CRISIS.sms.displayNumber}</Text>
        <Text style={s.crisisResourceDesc}>{CRISIS.sms.description}</Text>
        <View style={s.callBadge}><Text style={s.callBadgeText}>Tap to SMS</Text></View>
      </TouchableOpacity>

      <TouchableOpacity style={s.backBtn} onPress={onBack}>
        <Text style={s.backBtnText}>Back</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

// ─── GriefView ────────────────────────────────────────────────────────────────

function GriefView({onBack}: {onBack: () => void}) {
  return (
    <ScrollView style={s.contentScroll} contentContainerStyle={s.contentScrollContent}>
      <TouchableOpacity style={s.backRow} onPress={onBack} accessibilityLabel="Back">
        <Text style={s.backRowText}>← Back</Text>
      </TouchableOpacity>

      <Text style={s.contentHeading}>Understanding grief</Text>

      <Text style={s.contentBody}>
        What you are feeling is grief.
      </Text>
      <Text style={s.contentBody}>
        Grief after amputation is not the same as grief after a death — but it
        is grief. You have lost a part of your body. You have lost things you
        could do before. You may have lost your sense of who you are. All of
        that is real loss.
      </Text>
      <Text style={s.contentBody}>
        Grief has no timeline. There is no point at which you should be "over
        it". People who are 5 years on can still have days when it hits hard.
        That is not failure — that is what grief does.
      </Text>

      <View style={s.contentHighlight}>
        <Text style={s.contentHighlightText}>
          Relief and grief can coexist.
        </Text>
        <Text style={s.contentBody}>
          Some people feel relief when the amputation happens — especially after
          long periods of pain or illness. And then they feel guilty for feeling
          relief. Both feelings are real. Both are allowed.
        </Text>
      </View>

      <Text style={s.contentBody}>
        Grief is not a straight line. You may feel okay for weeks and then have
        a day where you can't see the point of anything. That does not mean you
        have gone backwards. It means you are human.
      </Text>

      <Text style={s.contentBody}>
        Research shows that depression after amputation often peaks around 2
        years post-amputation — not in the first weeks. If you are struggling
        now, it does not mean you are weak. It means you are at one of the
        hardest parts.
      </Text>

      <View style={s.contentNotice}>
        <Text style={s.contentNoticeText}>
          If you need to talk to someone: SADAG {CRISIS.sadag.displayPhone} (free, 24/7)
        </Text>
      </View>

      <TouchableOpacity style={s.doneBtn} onPress={onBack}>
        <Text style={s.doneBtnText}>Done</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

// ─── BadDaysView ──────────────────────────────────────────────────────────────

function BadDaysView({onBack}: {onBack: () => void}) {
  return (
    <ScrollView style={s.contentScroll} contentContainerStyle={s.contentScrollContent}>
      <TouchableOpacity style={s.backRow} onPress={onBack} accessibilityLabel="Back">
        <Text style={s.backRowText}>← Back</Text>
      </TouchableOpacity>

      <Text style={s.contentHeading}>When bad days come</Text>

      <Text style={s.contentBody}>
        Bad days come back. Even after months of doing well.
      </Text>
      <Text style={s.contentBody}>
        Something small can bring it on. Watching other people walk without
        thinking about it at a taxi rank or at church. A family gathering where
        you used to be the one who did certain things. A dream where you still
        had two legs.
      </Text>
      <Text style={s.contentBody}>
        These days are not a sign that you have gone backwards. They are a
        normal part of what this journey looks like.
      </Text>

      <View style={s.contentHighlight}>
        <Text style={s.contentHighlightText}>
          What can help on a bad day
        </Text>
        <View style={s.tipList}>
          {[
            'Let yourself feel it — trying to push it away often makes it worse',
            'Call or message one person — you do not have to explain everything',
            'Do one small physical thing — go outside for 5 minutes, make tea',
            'Come back to the Journey section — hear from someone who has had this day too',
            "If it doesn't lift after a few days, that's when to reach out for support",
          ].map((tip, i) => (
            <View key={i} style={s.tipRow}>
              <View style={s.tipDot} />
              <Text style={s.tipText}>{tip}</Text>
            </View>
          ))}
        </View>
      </View>

      <Text style={s.contentBody}>
        The bad days are not the whole story. But they are part of it, and
        pretending they are not there does not help.
      </Text>

      <View style={s.contentNotice}>
        <Text style={s.contentNoticeText}>
          If the bad days are coming more than going:{'\n'}
          SADAG {CRISIS.sadag.displayPhone} (free, 24/7)
        </Text>
      </View>

      <TouchableOpacity style={s.doneBtn} onPress={onBack}>
        <Text style={s.doneBtnText}>Done</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

// ─── AngerView ────────────────────────────────────────────────────────────────

function AngerView({onBack}: {onBack: () => void}) {
  return (
    <ScrollView style={s.contentScroll} contentContainerStyle={s.contentScrollContent}>
      <TouchableOpacity style={s.backRow} onPress={onBack} accessibilityLabel="Back">
        <Text style={s.backRowText}>← Back</Text>
      </TouchableOpacity>

      <Text style={s.contentHeading}>For the person who is angry</Text>

      <Text style={s.contentBody}>
        Not sad. Not scared. Angry.
      </Text>
      <Text style={s.contentBody}>
        Maybe you're angry at your body for failing you. Maybe you're angry at
        the doctors, or the hospital, or the system that made you wait years for
        care you should have had. Maybe you're angry at the disease — the
        diabetes, whatever it was — that brought you here. Maybe you're just
        angry, and you can't quite name at what.
      </Text>

      <View style={s.contentHighlight}>
        <Text style={s.contentHighlightText}>That anger is real.</Text>
        <Text style={s.contentBody}>
          It is a completely reasonable response to something that is genuinely
          unfair. You do not need to let it go on a schedule, and you do not need
          to apologise for having it.
        </Text>
      </View>

      <Text style={s.contentBody}>
        What matters is: anger that stays locked inside the body — that you
        swallow down so as not to upset the people around you — that anger turns
        into something else. It turns into exhaustion. Into numbness. Into the
        kind of flatness where nothing feels worth doing.
      </Text>
      <Text style={s.contentBody}>
        The anger needs somewhere to go.
      </Text>

      <View style={s.contentHighlight}>
        <Text style={s.contentHighlightText}>Ways to let it move</Text>
        <View style={s.tipList}>
          {[
            'Say it out loud to someone you trust — you do not have to explain or justify it',
            'Write it down — everything, without editing',
            'Walk as hard as you can for as long as you can, and let the anger come out through your body',
            'Bring it to the Journey section — others have felt exactly what you are feeling',
          ].map((tip, i) => (
            <View key={i} style={s.tipRow}>
              <View style={s.tipDot} />
              <Text style={s.tipText}>{tip}</Text>
            </View>
          ))}
        </View>
      </View>

      <Text style={s.contentBody}>
        Your anger is not a problem to be fixed. It is information. It is telling
        you that something real happened to you, and that you are not willing to
        simply accept it without feeling it.
      </Text>
      <Text style={s.contentBody}>
        Feel it. Don't swallow it. And find somewhere for it to go.
      </Text>

      <View style={s.contentNotice}>
        <Text style={s.contentNoticeText}>
          If the anger feels unmanageable or is affecting the people around you:{'\n'}
          SADAG {CRISIS.sadag.displayPhone} (free, 24/7)
        </Text>
      </View>

      <TouchableOpacity style={s.doneBtn} onPress={onBack}>
        <Text style={s.doneBtnText}>Done</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

// ─── WhenHelpView ─────────────────────────────────────────────────────────────

function WhenHelpView({onBack}: {onBack: () => void}) {
  return (
    <ScrollView style={s.contentScroll} contentContainerStyle={s.contentScrollContent}>
      <TouchableOpacity style={s.backRow} onPress={onBack} accessibilityLabel="Back">
        <Text style={s.backRowText}>← Back</Text>
      </TouchableOpacity>

      <Text style={s.contentHeading}>When to ask for help</Text>

      <Text style={s.contentBody}>
        There is no sharp line between normal grief and the kind that needs
        professional support. It is more a question of how long, how intense,
        and whether it is getting in the way of daily life.
      </Text>

      <View style={s.contentHighlight}>
        <Text style={s.contentHighlightText}>This is normal grief</Text>
        <View style={s.tipList}>
          {[
            'Feeling sad, anxious, or angry at times',
            'Having bad days — including days that arrive without warning',
            'Missing your old body, or things that used to be easy',
            'Moments where the future feels uncertain',
          ].map((item, i) => (
            <View key={i} style={s.tipRow}>
              <View style={s.tipDot} />
              <Text style={s.tipText}>{item}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={[s.contentHighlight, s.highlightAmber]}>
        <Text style={[s.contentHighlightText, s.highlightAmberText]}>
          When to ask for more support
        </Text>
        <View style={s.tipList}>
          {[
            'You have felt very low for more than two weeks without relief',
            'You are not sleeping — not from pain, but because your mind will not stop',
            'You have stopped doing things that give you pleasure, for more than two weeks',
            'Thoughts about not wanting to be alive are coming — even small ones',
            'The people around you are worried about you and you know they are right',
          ].map((item, i) => (
            <View key={i} style={s.tipRow}>
              <View style={[s.tipDot, s.tipDotAmber]} />
              <Text style={s.tipText}>{item}</Text>
            </View>
          ))}
        </View>
      </View>

      <Text style={s.contentBody}>
        None of these mean you are weak. They mean you are a person who needs
        support — which is exactly what support is there for.
      </Text>

      <View style={s.contentNotice}>
        <Text style={s.contentNoticeText}>
          SADAG: {CRISIS.sadag.displayPhone} (free, 24/7){'\n'}
          Not only for crises — you can call when things are just harder than
          you can manage alone. That is enough reason.{'\n\n'}
          SMS: {CRISIS.sms.displayNumber}
        </Text>
      </View>

      <TouchableOpacity style={s.doneBtn} onPress={onBack}>
        <Text style={s.doneBtnText}>Done</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const s = StyleSheet.create({
  container: {flex: 1, backgroundColor: COLORS.bg},
  content: {padding: 20, paddingBottom: 100},
  heading: {fontSize: 28, fontWeight: '700', color: COLORS.text, marginBottom: 16},

  // Status card
  statusCard: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    elevation: 1,
    shadowColor: COLORS.blackOverlay,
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.06,
    shadowRadius: 3,
  },
  statusRow: {flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start'},
  statusLabel: {fontSize: 12, color: COLORS.textPlaceholder, marginBottom: 2},
  statusDate: {fontSize: 16, fontWeight: '600', color: COLORS.text},
  noHistoryText: {fontSize: 14, color: COLORS.textFaint, lineHeight: 20},

  // Score chip
  scoreChip: {
    borderRadius: 12,
    padding: 10,
    alignItems: 'center',
    minWidth: 72,
  },
  scoreChipNum: {fontSize: 24, fontWeight: '800'},
  scoreChipOut: {fontSize: 12, fontWeight: '600'},
  scoreChipLabel: {fontSize: 11, fontWeight: '700', marginTop: 2},

  // History bars
  historyBar: {marginTop: 16},
  historyBarLabel: {fontSize: 11, color: COLORS.textPlaceholder, fontWeight: '600', marginBottom: 8, textTransform: 'uppercase', letterSpacing: 0.5},
  historyBarRow: {flexDirection: 'row', alignItems: 'flex-end', gap: 6, height: 60},
  historyBarItem: {flex: 1, alignItems: 'center'},
  historyBarTrack: {
    flex: 1,
    width: '100%',
    backgroundColor: COLORS.borderLight,
    borderRadius: 4,
    overflow: 'hidden',
    justifyContent: 'flex-end',
  },
  historyBarFill: {width: '100%', borderRadius: 4},
  historyBarDate: {fontSize: 9, color: COLORS.textDisabled, marginTop: 3},

  // Primary card (weekly check-in)
  primaryCard: {
    backgroundColor: COLORS.primary,
    borderRadius: 16,
    padding: 20,
    marginBottom: 12,
  },
  primaryCardLabel: {fontSize: 11, color: COLORS.whiteOverlay60, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 4},
  primaryCardTitle: {fontSize: 20, fontWeight: '700', color: COLORS.textWhite, marginBottom: 4},
  primaryCardDesc: {fontSize: 14, color: COLORS.whiteOverlay80},
  primaryCardArrow: {marginTop: 14, alignSelf: 'flex-end'},
  primaryCardArrowText: {color: COLORS.textWhite, fontWeight: '700', fontSize: 15},

  // Content cards
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 14,
    padding: 18,
    marginBottom: 12,
    elevation: 1,
    shadowColor: COLORS.blackOverlay,
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.06,
    shadowRadius: 3,
  },
  cardTitle: {fontSize: 17, fontWeight: '700', color: COLORS.text, marginBottom: 4},
  cardDesc: {fontSize: 14, color: COLORS.textMuted, lineHeight: 20},

  // SADAG resource card
  resourceCard: {
    backgroundColor: COLORS.card,
    borderRadius: 14,
    padding: 16,
    marginTop: 4,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.primary,
  },
  resourceCardLabel: {fontSize: 11, color: COLORS.textFaint, fontWeight: '600', marginBottom: 6},
  resourceName: {fontSize: 15, fontWeight: '700', color: COLORS.text},
  resourcePhone: {fontSize: 24, fontWeight: '800', color: COLORS.primary, marginVertical: 4},
  resourceDesc: {fontSize: 12, color: COLORS.textMuted},

  // Crisis view
  crisisScroll: {flex: 1, backgroundColor: '#FFF5F5'},
  crisisContent: {padding: 24, paddingBottom: 60},
  crisisHeading: {fontSize: 22, fontWeight: '700', color: COLORS.danger, marginBottom: 8},
  crisisBody: {fontSize: 15, color: COLORS.textSecondary, lineHeight: 22, marginBottom: 20},
  crisisResource: {
    backgroundColor: COLORS.card,
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.danger,
  },
  crisisResourceLabel: {fontSize: 12, color: COLORS.textFaint, fontWeight: '600'},
  crisisResourcePhone: {fontSize: 28, fontWeight: '800', color: COLORS.danger, marginVertical: 4},
  crisisResourceDesc: {fontSize: 12, color: COLORS.textMuted, marginBottom: 8},
  callBadge: {
    backgroundColor: COLORS.danger,
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 4,
    alignSelf: 'flex-start',
  },
  callBadgeText: {color: COLORS.textWhite, fontSize: 12, fontWeight: '700'},
  backBtn: {alignItems: 'center', paddingVertical: 16},
  backBtnText: {fontSize: 16, color: COLORS.textMuted},

  // Content views (grief / bad days)
  contentScroll: {flex: 1, backgroundColor: COLORS.bg},
  contentScrollContent: {padding: 24, paddingBottom: 60},
  backRow: {marginBottom: 20},
  backRowText: {fontSize: 15, color: COLORS.primary, fontWeight: '600'},
  contentHeading: {fontSize: 26, fontWeight: '700', color: COLORS.text, marginBottom: 16},
  contentBody: {fontSize: 16, color: '#333', lineHeight: 26, marginBottom: 12},
  contentHighlight: {
    backgroundColor: COLORS.primaryFaint,
    borderRadius: 14,
    padding: 16,
    marginVertical: 12,
  },
  contentHighlightText: {fontSize: 17, fontWeight: '700', color: COLORS.primary, marginBottom: 10},
  contentNotice: {
    backgroundColor: COLORS.dangerBg,
    borderRadius: 10,
    padding: 14,
    marginTop: 16,
    marginBottom: 20,
  },
  contentNoticeText: {fontSize: 14, color: COLORS.danger, lineHeight: 22},
  doneBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: 14,
    paddingVertical: 18,
    alignItems: 'center',
  },
  doneBtnText: {color: COLORS.textWhite, fontSize: 17, fontWeight: '700'},

  // Tips (bad days / anger)
  tipList: {gap: 10},
  tipRow: {flexDirection: 'row', alignItems: 'flex-start'},
  tipDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: COLORS.primary,
    marginTop: 8,
    marginRight: 10,
  },
  tipDotAmber: {backgroundColor: COLORS.warning},
  tipText: {flex: 1, fontSize: 15, color: '#333', lineHeight: 22},

  // Amber highlight variant (when-to-get-help warning list)
  highlightAmber: {
    backgroundColor: COLORS.warningBg,
  },
  highlightAmberText: {color: COLORS.warning},
});
