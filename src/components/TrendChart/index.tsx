import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {COLORS} from '../../constants/colors';

/**
 * TrendChart — lightweight custom bar chart, no external dependencies.
 *
 * Renders a 7-bar (or N-bar) chart from an array of {date, value} points.
 * Values outside the provided domain are clamped.
 * Null values render as an empty slot with a dash.
 *
 * Used in DailyMonitoring history to show socket comfort, pain, and mood trends.
 * Works fully offline — no network, no CDN fonts.
 */

export interface TrendPoint {
  date: string;   // YYYY-MM-DD
  value: number | null;
}

interface TrendChartProps {
  points: TrendPoint[];
  /** Min value of the data domain (default 0) */
  min?: number;
  /** Max value of the data domain (default 10) */
  max?: number;
  /** Bar colour */
  colour?: string;
  /** Low threshold — bars below this render in lowColour */
  lowThreshold?: number;
  lowColour?: string;
  /** High threshold — bars above this render in highColour */
  highThreshold?: number;
  highColour?: string;
  /** Height of the chart area in dp (default 80) */
  chartHeight?: number;
  showDateLabels?: boolean;
}

export default function TrendChart({
  points,
  min = 0,
  max = 10,
  colour = COLORS.primary,
  lowThreshold,
  lowColour = COLORS.danger,
  highThreshold,
  highColour = COLORS.success,
  chartHeight = 80,
  showDateLabels = true,
}: TrendChartProps): React.JSX.Element {
  const range = max - min;

  function barHeight(value: number): number {
    const clamped = Math.max(min, Math.min(max, value));
    return Math.max(((clamped - min) / range) * chartHeight, 4);
  }

  function barColour(value: number): string {
    if (lowThreshold !== undefined && value <= lowThreshold) return lowColour;
    if (highThreshold !== undefined && value >= highThreshold) return highColour;
    return colour;
  }

  function shortDate(iso: string): string {
    const d = new Date(iso + 'T00:00:00');
    return d.toLocaleDateString('en-ZA', {day: 'numeric', month: 'short'});
  }

  return (
    <View style={styles.container}>
      {/* Y-axis labels */}
      <View style={[styles.yAxis, {height: chartHeight}]}>
        <Text style={styles.yLabel}>{max}</Text>
        <Text style={styles.yLabel}>{Math.round((max + min) / 2)}</Text>
        <Text style={styles.yLabel}>{min}</Text>
      </View>

      {/* Bars */}
      <View style={styles.barsArea}>
        <View style={[styles.bars, {height: chartHeight}]}>
          {/* Grid lines */}
          <View style={[styles.gridLine, {bottom: chartHeight / 2}]} />
          <View style={[styles.gridLine, {bottom: 0}]} />

          {points.map((pt, i) => (
            <View key={i} style={styles.barColumn}>
              {pt.value !== null ? (
                <View
                  style={[
                    styles.bar,
                    {
                      height: barHeight(pt.value),
                      backgroundColor: barColour(pt.value),
                    },
                  ]}
                />
              ) : (
                <View style={styles.emptyBar} />
              )}
            </View>
          ))}
        </View>

        {/* Date labels */}
        {showDateLabels && (
          <View style={styles.dateRow}>
            {points.map((pt, i) => (
              <View key={i} style={styles.dateCell}>
                <Text style={styles.dateLabel}>{shortDate(pt.date)}</Text>
              </View>
            ))}
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  yAxis: {
    width: 24,
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    paddingRight: 4,
    marginBottom: 18,
  },
  yLabel: {
    fontSize: 9,
    color: '#BBB',
  },
  barsArea: {
    flex: 1,
  },
  bars: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    position: 'relative',
  },
  gridLine: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 1,
    backgroundColor: COLORS.border,
  },
  barColumn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingHorizontal: 2,
    height: '100%',
  },
  bar: {
    width: '80%',
    borderRadius: 4,
    minHeight: 4,
  },
  emptyBar: {
    width: '80%',
    height: 2,
    backgroundColor: COLORS.border,
    borderRadius: 2,
  },
  dateRow: {
    flexDirection: 'row',
    marginTop: 4,
  },
  dateCell: {
    flex: 1,
    alignItems: 'center',
  },
  dateLabel: {
    fontSize: 8,
    color: COLORS.textDisabled,
    textAlign: 'center',
  },
});
