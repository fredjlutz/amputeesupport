import React, {useState, useCallback} from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import {getDailyRecords, DailyRecord} from '../../services/storage';
import TrendChart, {TrendPoint} from '../../components/TrendChart';
import {COLORS} from '../../constants/colors';

/**
 * Daily Monitoring History Screen
 *
 * Shows the last 7 days of monitoring data as trend charts.
 * No network required — all data from local encrypted storage.
 *
 * Charts shown:
 *   1. Socket comfort (0–10) — low ≤ 3 flagged red
 *   2. Phantom limb pain (0–10) — high ≥ 7 flagged red
 *   3. Stump pain (0–10) — high ≥ 7 flagged red
 *   4. Mood (1–5)
 *
 * Also shows a streak counter (consecutive days with a check-in).
 */

const DAYS = 7;

const MOOD_LABELS: Record<number, string> = {
  1: 'Very low',
  2: 'Low',
  3: 'Okay',
  4: 'Good',
  5: 'Great',
};

const MOOD_EMOJIS: Record<number, string> = {
  1: '😞', 2: '😟', 3: '😐', 4: '🙂', 5: '😊',
};

export default function HistoryScreen(): React.JSX.Element {
  const navigation = useNavigation<any>();
  const [records, setRecords] = useState<DailyRecord[]>([]);
  const [dates, setDates] = useState<string[]>([]);

  useFocusEffect(
    useCallback(() => {
      const saved = getDailyRecords(DAYS);
      setRecords(saved);

      // Build the last DAYS calendar days (including today), oldest first
      const days: string[] = [];
      for (let i = DAYS - 1; i >= 0; i--) {
        const d = new Date();
        d.setDate(d.getDate() - i);
        days.push(d.toISOString().split('T')[0]);
      }
      setDates(days);
    }, []),
  );

  // Map each date to its record (or null)
  const byDate = Object.fromEntries(records.map(r => [r.date, r]));

  function makePoints(
    field: keyof Pick<DailyRecord, 'socketComfort' | 'phantomPain' | 'residualPain' | 'mood'>,
  ): TrendPoint[] {
    return dates.map(d => ({
      date: d,
      value: byDate[d]?.[field] ?? null,
    }));
  }

  // Streak: count consecutive days from today backwards that have a record
  const streak = (() => {
    let count = 0;
    for (let i = 0; i < DAYS; i++) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const key = d.toISOString().split('T')[0];
      if (byDate[key]) count++;
      else break;
    }
    return count;
  })();

  // Latest values for the summary row
  const latest = records[records.length - 1] ?? null;

  return (
    <ScrollView style={s.container} contentContainerStyle={s.content}>
      {/* Header */}
      <View style={s.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          accessibilityLabel="Back"
          style={s.backBtn}>
          <Text style={s.backBtnText}>← Back</Text>
        </TouchableOpacity>
        <Text style={s.heading}>Last 7 days</Text>
      </View>

      {/* Streak */}
      <View style={s.streakCard}>
        <Text style={s.streakNumber}>{streak}</Text>
        <View>
          <Text style={s.streakLabel}>
            day{streak !== 1 ? 's' : ''} in a row
          </Text>
          <Text style={s.streakSub}>Keep it up — consistency helps</Text>
        </View>
      </View>

      {/* Latest summary row */}
      {latest && (
        <View style={s.latestCard}>
          <Text style={s.latestLabel}>Most recent check-in</Text>
          <Text style={s.latestDate}>
            {new Date(latest.date + 'T00:00:00').toLocaleDateString('en-ZA', {
              weekday: 'long',
              day: 'numeric',
              month: 'long',
            })}
          </Text>
          <View style={s.latestRow}>
            <LatestPill label="Socket" value={latest.socketComfort != null ? `${latest.socketComfort}/10` : '—'} />
            <LatestPill label="Phantom" value={latest.phantomPain != null ? `${latest.phantomPain}/10` : '—'} />
            <LatestPill label="Stump" value={latest.residualPain != null ? `${latest.residualPain}/10` : '—'} />
            <LatestPill
              label="Mood"
              value={latest.mood != null ? MOOD_EMOJIS[latest.mood] : '—'}
            />
          </View>
        </View>
      )}

      {records.length === 0 && (
        <View style={s.emptyCard}>
          <Text style={s.emptyText}>
            No check-ins recorded yet. Complete your first one to see trends here.
          </Text>
        </View>
      )}

      {/* Charts */}
      <ChartCard
        title="Socket comfort"
        subtitle="0 = unbearable · 10 = perfect"
        points={makePoints('socketComfort')}
        min={0}
        max={10}
        colour="#2C3E8C"
        lowThreshold={3}
        lowColour="#C0392B"
        highThreshold={8}
        highColour="#27AE60"
        note={
          records.some(r => (r.socketComfort ?? 10) <= 3)
            ? 'Low scores: check sock ply and contact your prosthetist if it continues.'
            : undefined
        }
      />

      <ChartCard
        title="Phantom limb pain"
        subtitle="0 = none · 10 = severe"
        points={makePoints('phantomPain')}
        min={0}
        max={10}
        colour="#2C3E8C"
        highThreshold={7}
        highColour="#C0392B"
        note={
          records.some(r => (r.phantomPain ?? 0) >= 7)
            ? 'High phantom pain scores: try mirror therapy or contact your healthcare provider.'
            : undefined
        }
      />

      <ChartCard
        title="Stump pain"
        subtitle="0 = none · 10 = severe"
        points={makePoints('residualPain')}
        min={0}
        max={10}
        colour="#2C3E8C"
        highThreshold={7}
        highColour="#C0392B"
        note={
          records.some(r => (r.residualPain ?? 0) >= 7)
            ? 'High stump pain: check your socket fit and skin. Contact your prosthetist if it persists.'
            : undefined
        }
      />

      <ChartCard
        title="Mood"
        subtitle="1 = very low · 5 = great"
        points={makePoints('mood')}
        min={1}
        max={5}
        colour="#2C3E8C"
        lowThreshold={2}
        lowColour="#C0392B"
        highThreshold={5}
        highColour="#27AE60"
        note={
          records.some(r => (r.mood ?? 3) <= 2)
            ? 'Low mood days recorded. Check in with the Wellbeing section.'
            : undefined
        }
      />

      {/* Notes log */}
      {records.some(r => r.painNote) && (
        <View style={s.notesCard}>
          <Text style={s.notesTitle}>Pain notes</Text>
          {records
            .filter(r => r.painNote)
            .slice()
            .reverse()
            .map((r, i) => (
              <View key={i} style={s.noteRow}>
                <Text style={s.noteDate}>
                  {new Date(r.date + 'T00:00:00').toLocaleDateString('en-ZA', {
                    day: 'numeric',
                    month: 'short',
                  })}
                </Text>
                <Text style={s.noteText}>{r.painNote}</Text>
              </View>
            ))}
        </View>
      )}
    </ScrollView>
  );
}

// ─── ChartCard ────────────────────────────────────────────────────────────────

function ChartCard({
  title,
  subtitle,
  points,
  min,
  max,
  colour,
  lowThreshold,
  lowColour,
  highThreshold,
  highColour,
  note,
}: {
  title: string;
  subtitle: string;
  points: TrendPoint[];
  min: number;
  max: number;
  colour: string;
  lowThreshold?: number;
  lowColour?: string;
  highThreshold?: number;
  highColour?: string;
  note?: string;
}) {
  const hasData = points.some(p => p.value !== null);

  return (
    <View style={s.chartCard}>
      <Text style={s.chartTitle}>{title}</Text>
      <Text style={s.chartSubtitle}>{subtitle}</Text>
      {hasData ? (
        <TrendChart
          points={points}
          min={min}
          max={max}
          colour={colour}
          lowThreshold={lowThreshold}
          lowColour={lowColour}
          highThreshold={highThreshold}
          highColour={highColour}
          chartHeight={72}
          showDateLabels
        />
      ) : (
        <View style={s.noDataRow}>
          <Text style={s.noDataText}>No data yet</Text>
        </View>
      )}
      {note && (
        <View style={s.chartNote}>
          <Text style={s.chartNoteText}>{note}</Text>
        </View>
      )}
    </View>
  );
}

// ─── LatestPill ───────────────────────────────────────────────────────────────

function LatestPill({label, value}: {label: string; value: string}) {
  return (
    <View style={s.latestPill}>
      <Text style={s.latestPillLabel}>{label}</Text>
      <Text style={s.latestPillValue}>{value}</Text>
    </View>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const s = StyleSheet.create({
  container: {flex: 1, backgroundColor: COLORS.bg},
  content: {padding: 20, paddingBottom: 60},

  header: {marginBottom: 20},
  backBtn: {marginBottom: 12},
  backBtnText: {fontSize: 15, color: COLORS.primary, fontWeight: '600'},
  heading: {fontSize: 28, fontWeight: '700', color: COLORS.text},

  // Streak
  streakCard: {
    backgroundColor: COLORS.primary,
    borderRadius: 16,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginBottom: 14,
  },
  streakNumber: {fontSize: 48, fontWeight: '800', color: COLORS.textWhite},
  streakLabel: {fontSize: 17, fontWeight: '700', color: COLORS.textWhite},
  streakSub: {fontSize: 13, color: COLORS.whiteOverlay70, marginTop: 2},

  // Latest
  latestCard: {
    backgroundColor: COLORS.card,
    borderRadius: 14,
    padding: 16,
    marginBottom: 14,
    elevation: 1,
    shadowColor: COLORS.blackOverlay,
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.06,
    shadowRadius: 3,
  },
  latestLabel: {fontSize: 11, color: COLORS.textPlaceholder, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 2},
  latestDate: {fontSize: 15, fontWeight: '600', color: COLORS.text, marginBottom: 12},
  latestRow: {flexDirection: 'row', gap: 8},
  latestPill: {
    flex: 1,
    backgroundColor: COLORS.primaryFaint,
    borderRadius: 10,
    padding: 10,
    alignItems: 'center',
  },
  latestPillLabel: {fontSize: 10, color: COLORS.textFaint, fontWeight: '600', marginBottom: 2},
  latestPillValue: {fontSize: 16, fontWeight: '700', color: COLORS.text},

  emptyCard: {
    backgroundColor: COLORS.card,
    borderRadius: 14,
    padding: 20,
    marginBottom: 14,
    alignItems: 'center',
  },
  emptyText: {fontSize: 14, color: COLORS.textFaint, textAlign: 'center', lineHeight: 20},

  // Chart cards
  chartCard: {
    backgroundColor: COLORS.card,
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    elevation: 1,
    shadowColor: COLORS.blackOverlay,
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.06,
    shadowRadius: 3,
  },
  chartTitle: {fontSize: 15, fontWeight: '700', color: COLORS.text, marginBottom: 2},
  chartSubtitle: {fontSize: 12, color: COLORS.textPlaceholder, marginBottom: 12},
  noDataRow: {height: 72, justifyContent: 'center', alignItems: 'center'},
  noDataText: {fontSize: 13, color: COLORS.textDisabled},
  chartNote: {
    backgroundColor: COLORS.amberBg,
    borderRadius: 8,
    padding: 10,
    marginTop: 10,
    borderLeftWidth: 3,
    borderLeftColor: COLORS.warning,
  },
  chartNoteText: {fontSize: 12, color: '#7D6608', lineHeight: 18},

  // Notes log
  notesCard: {
    backgroundColor: COLORS.card,
    borderRadius: 14,
    padding: 16,
    elevation: 1,
    shadowColor: COLORS.blackOverlay,
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.06,
    shadowRadius: 3,
  },
  notesTitle: {fontSize: 15, fontWeight: '700', color: COLORS.text, marginBottom: 12},
  noteRow: {
    borderTopWidth: 1,
    borderTopColor: COLORS.borderLight,
    paddingTop: 10,
    marginTop: 6,
  },
  noteDate: {fontSize: 11, color: COLORS.textPlaceholder, fontWeight: '600', marginBottom: 4},
  noteText: {fontSize: 14, color: '#333', lineHeight: 20},
});
