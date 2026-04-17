import React, {useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  StyleSheet,
  Linking,
  Alert,
} from 'react-native';
import {CRISIS} from '../../constants/crisis';
import {COLORS} from '../../constants/colors';

/**
 * CrisisButton — persistent on every screen.
 *
 * Renders as a floating button anchored to the bottom-right of the screen.
 * On tap it opens a modal showing all crisis resources.
 * One-tap dialling via Linking.openURL('tel:...').
 *
 * CRITICAL RULES:
 * - Numbers come from src/constants/crisis.ts (hardcoded, never fetched)
 * - This component is rendered in App.tsx above the navigator so it overlays every screen
 * - Do not add any conditional rendering that could hide this button
 * - Verify numbers are correct before every release
 */
export default function CrisisButton(): React.JSX.Element {
  const [visible, setVisible] = useState(false);

  function dial(phone: string, label: string) {
    Linking.openURL(`tel:${phone}`).catch(() => {
      Alert.alert(
        'Cannot open dialler',
        `Please call ${label} manually: ${phone}`,
      );
    });
  }

  function sendSms(number: string) {
    Linking.openURL(`sms:${number}`).catch(() => {
      Alert.alert(
        'Cannot open SMS',
        `Please send an SMS to ${number}`,
      );
    });
  }

  return (
    <>
      {/* Floating trigger button */}
      <View style={styles.floatingContainer} pointerEvents="box-none">
        <TouchableOpacity
          style={styles.button}
          onPress={() => setVisible(true)}
          accessibilityLabel="I need help now — open crisis resources"
          accessibilityRole="button"
          hitSlop={{top: 8, bottom: 8, left: 8, right: 8}}>
          <Text style={styles.buttonText}>Help</Text>
        </TouchableOpacity>
      </View>

      {/* Crisis modal */}
      <Modal
        visible={visible}
        transparent
        animationType="slide"
        onRequestClose={() => setVisible(false)}>
        <View style={styles.overlay}>
          <View style={styles.modal}>
            <Text style={styles.title}>I need help now</Text>
            <Text style={styles.subtitle}>
              These are free, confidential lines — available 24/7.
            </Text>

            <TouchableOpacity
              style={styles.resource}
              onPress={() => dial(CRISIS.sadag.phone, CRISIS.sadag.label)}
              accessibilityLabel={`Call ${CRISIS.sadag.label} ${CRISIS.sadag.displayPhone}`}>
              <Text style={styles.resourceLabel}>{CRISIS.sadag.label}</Text>
              <Text style={styles.resourcePhone}>{CRISIS.sadag.displayPhone}</Text>
              <Text style={styles.resourceDesc}>{CRISIS.sadag.description}</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.resource}
              onPress={() => dial(CRISIS.lifeline.phone, CRISIS.lifeline.label)}
              accessibilityLabel={`Call ${CRISIS.lifeline.label} ${CRISIS.lifeline.displayPhone}`}>
              <Text style={styles.resourceLabel}>{CRISIS.lifeline.label}</Text>
              <Text style={styles.resourcePhone}>{CRISIS.lifeline.displayPhone}</Text>
              <Text style={styles.resourceDesc}>{CRISIS.lifeline.description}</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.resource}
              onPress={() => sendSms(CRISIS.sms.number)}
              accessibilityLabel={`Send SMS to ${CRISIS.sms.displayNumber}`}>
              <Text style={styles.resourceLabel}>{CRISIS.sms.label}</Text>
              <Text style={styles.resourcePhone}>{CRISIS.sms.displayNumber}</Text>
              <Text style={styles.resourceDesc}>{CRISIS.sms.description}</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setVisible(false)}
              accessibilityLabel="Close crisis resources">
              <Text style={styles.closeText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  floatingContainer: {
    position: 'absolute',
    bottom: 80,
    right: 16,
    zIndex: 999,
  },
  button: {
    backgroundColor: COLORS.danger,
    borderRadius: 28,
    width: 56,
    height: 56,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 6,
    shadowColor: COLORS.blackOverlay,
    shadowOffset: {width: 0, height: 3},
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  buttonText: {
    color: COLORS.textWhite,
    fontSize: 12,
    fontWeight: '700',
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'flex-end',
  },
  modal: {
    backgroundColor: COLORS.card,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 24,
    paddingBottom: 36,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.danger,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: '#555',
    marginBottom: 20,
  },
  resource: {
    backgroundColor: COLORS.bg,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.danger,
  },
  resourceLabel: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.text,
  },
  resourcePhone: {
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.danger,
    marginVertical: 2,
  },
  resourceDesc: {
    fontSize: 12,
    color: COLORS.textMuted,
  },
  closeButton: {
    marginTop: 8,
    alignItems: 'center',
    paddingVertical: 14,
  },
  closeText: {
    fontSize: 16,
    color: '#555',
  },
});
