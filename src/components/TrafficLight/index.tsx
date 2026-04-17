import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet, Linking, Alert} from 'react-native';
import {COLORS} from '../../constants/colors';

export type EscalationLevel = 'green' | 'amber' | 'red';

interface TrafficLightProps {
  level: EscalationLevel;
  title: string;
  instruction: string;
  /** Emergency number to dial (Red level only). Displayed and callable. */
  emergencyNumber?: string;
}

const LEVEL_CONFIG: Record<
  EscalationLevel,
  {colour: string; background: string; prefix: string}
> = {
  green: {colour: COLORS.success,  background: COLORS.successBg,  prefix: 'Self-manage'},
  amber: {colour: COLORS.warning,  background: COLORS.warningBg,  prefix: 'Contact prosthetist'},
  red:   {colour: COLORS.danger,   background: COLORS.dangerBg,   prefix: 'Seek help now'},
};

/**
 * Traffic Light Escalation Component
 *
 * Displays a clear Green / Amber / Red escalation level with instruction.
 * Every symptom and discomfort reference in the app routes to one of these levels.
 * Works fully offline — no network required.
 *
 * Green  → Self-manage with app guidance
 * Amber  → Contact prosthetist within 24–48 hours
 * Red    → Seek immediate medical attention (emergency number displayed and dialable)
 */
export default function TrafficLight({
  level,
  title,
  instruction,
  emergencyNumber,
}: TrafficLightProps): React.JSX.Element {
  const config = LEVEL_CONFIG[level];

  function dialEmergency() {
    if (!emergencyNumber) return;
    Linking.openURL(`tel:${emergencyNumber}`).catch(() => {
      Alert.alert('Cannot open dialler', `Please call: ${emergencyNumber}`);
    });
  }

  return (
    <View style={[styles.container, {backgroundColor: config.background, borderColor: config.colour}]}>
      <View style={[styles.indicator, {backgroundColor: config.colour}]} />
      <View style={styles.content}>
        <Text style={[styles.prefix, {color: config.colour}]}>{config.prefix}</Text>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.instruction}>{instruction}</Text>
        {level === 'red' && emergencyNumber && (
          <TouchableOpacity
            style={[styles.dialButton, {backgroundColor: config.colour}]}
            onPress={dialEmergency}
            accessibilityLabel={`Call emergency number ${emergencyNumber}`}>
            <Text style={styles.dialButtonText}>Call {emergencyNumber}</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    borderRadius: 12,
    borderWidth: 1.5,
    marginVertical: 8,
    overflow: 'hidden',
  },
  indicator: {
    width: 10,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  prefix: {
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 2,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 4,
  },
  instruction: {
    fontSize: 14,
    color: COLORS.textSecondary,
    lineHeight: 20,
  },
  dialButton: {
    marginTop: 12,
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 16,
    alignSelf: 'flex-start',
  },
  dialButtonText: {
    color: COLORS.textWhite,
    fontWeight: '700',
    fontSize: 15,
  },
});
