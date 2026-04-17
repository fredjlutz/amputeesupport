import React, {useState} from 'react';
import {
  ScrollView,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Share,
  View,
} from 'react-native';
import {useTranslation} from 'react-i18next';
import {useNavigation} from '@react-navigation/native';
import {useAppStore} from '../../store';
import {SUPPORTED_LANGUAGES, SupportedLanguageCode} from '../../i18n';
import {PHASES, Phase} from '../../constants/phases';
import {clearAllUserData, exportUserData} from '../../services/storage';
import {
  scheduleExerciseReminder,
  scheduleSkinCheckReminder,
  scheduleWeeklyMoodCheck,
} from '../../services/notifications';
import {COLORS} from '../../constants/colors';

/**
 * Settings Screen
 *
 * Language selection, phase setting, notification preferences,
 * data export and deletion (POPIA compliance).
 *
 * POPIA requirements:
 * - User can export all their health data
 * - User can delete all their health data (irreversible, confirmed)
 * - Plain-language privacy explanation
 */

export default function SettingsScreen(): React.JSX.Element {
  const {t} = useTranslation();
  const navigation = useNavigation();
  const {
    language,
    phase,
    exerciseReminderHour,
    skinCheckReminderHour,
    setLanguage,
    setPhase,
    setExerciseReminder,
    setSkinCheckReminder,
  } = useAppStore();

  function handleDeleteData() {
    Alert.alert(
      t('settings.data'),
      t('settings.deleteConfirm'),
      [
        {text: t('settings.cancel'), style: 'cancel'},
        {
          text: t('settings.deleteConfirmButton'),
          style: 'destructive',
          onPress: () => {
            clearAllUserData();
            Alert.alert('Done', 'All your health data has been deleted.');
          },
        },
      ],
    );
  }

  async function handleExportData() {
    const data = exportUserData();
    await Share.share({
      message: data,
      title: 'My NAVU health data',
    });
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.heading}>{t('settings.title')}</Text>

      {/* Language */}
      <Text style={styles.sectionLabel}>{t('settings.language')}</Text>
      <View style={styles.optionGroup}>
        {SUPPORTED_LANGUAGES.map(lang => (
          <TouchableOpacity
            key={lang.code}
            style={[styles.option, language === lang.code && styles.optionActive]}
            onPress={() => setLanguage(lang.code as SupportedLanguageCode)}
            accessibilityLabel={`Set language to ${lang.label}`}
            accessibilityRole="radio"
            accessibilityState={{checked: language === lang.code}}>
            <Text style={[styles.optionText, language === lang.code && styles.optionTextActive]}>
              {lang.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Phase */}
      <Text style={styles.sectionLabel}>{t('settings.phase')}</Text>
      <View style={styles.optionGroup}>
        {(Object.keys(PHASES) as Phase[]).map(p => (
          <TouchableOpacity
            key={p}
            style={[styles.phaseOption, phase === p && styles.phaseOptionActive]}
            onPress={() => setPhase(p)}
            accessibilityLabel={`Set stage to ${PHASES[p].label}`}
            accessibilityRole="radio"
            accessibilityState={{checked: phase === p}}>
            <Text style={[styles.optionText, phase === p && styles.optionTextActive]}>
              {PHASES[p].label}
            </Text>
            <Text style={styles.phaseDesc}>{PHASES[p].description}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Notifications */}
      <Text style={styles.sectionLabel}>{t('settings.notifications')}</Text>

      <Text style={styles.reminderLabel}>{t('settings.exerciseReminder')}</Text>
      <View style={styles.timeRow}>
        {[6, 7, 8, 9, 10].map(hour => (
          <TouchableOpacity
            key={hour}
            style={[styles.timePill, exerciseReminderHour === hour && styles.timePillActive]}
            onPress={() => {
              setExerciseReminder(hour, 0);
              scheduleExerciseReminder(hour, 0);
            }}
            accessibilityLabel={`Set exercise reminder to ${hour}:00 AM`}
            accessibilityRole="radio"
            accessibilityState={{checked: exerciseReminderHour === hour}}>
            <Text style={[styles.timePillText, exerciseReminderHour === hour && styles.timePillTextActive]}>
              {hour}:00
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={[styles.reminderLabel, {marginTop: 16}]}>{t('settings.skinCheckReminder')}</Text>
      <View style={styles.timeRow}>
        {[7, 8, 9, 10, 11].map(hour => (
          <TouchableOpacity
            key={hour}
            style={[styles.timePill, skinCheckReminderHour === hour && styles.timePillActive]}
            onPress={() => {
              setSkinCheckReminder(hour, 0);
              scheduleSkinCheckReminder(hour, 0);
            }}
            accessibilityLabel={`Set skin check reminder to ${hour}:00 AM`}
            accessibilityRole="radio"
            accessibilityState={{checked: skinCheckReminderHour === hour}}>
            <Text style={[styles.timePillText, skinCheckReminderHour === hour && styles.timePillTextActive]}>
              {hour}:00
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Caregiver mode */}
      <TouchableOpacity
        style={[styles.actionButton, styles.actionButtonAlt]}
        onPress={() => (navigation as any).navigate('Caregiver')}
        accessibilityLabel={t('settings.caregiverMode')}>
        <Text style={styles.actionButtonText}>{t('settings.caregiverMode')}</Text>
      </TouchableOpacity>

      {/* Data */}
      <Text style={styles.sectionLabel}>{t('settings.data')}</Text>
      <Text style={styles.dataNote}>
        Your health data is stored only on this device, encrypted with AES-256.
        It is never shared without your explicit consent.
      </Text>
      <TouchableOpacity
        style={styles.actionButton}
        onPress={handleExportData}
        accessibilityLabel={t('settings.export')}>
        <Text style={styles.actionButtonText}>{t('settings.export')}</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={[styles.actionButton, styles.destructiveButton]}
        onPress={handleDeleteData}
        accessibilityLabel={t('settings.delete')}>
        <Text style={[styles.actionButtonText, styles.destructiveText]}>
          {t('settings.delete')}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: COLORS.bg},
  content: {padding: 20, paddingBottom: 100},
  heading: {fontSize: 28, fontWeight: '700', color: COLORS.text, marginBottom: 24},
  sectionLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.primary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 10,
    marginTop: 20,
  },
  optionGroup: {flexDirection: 'row', flexWrap: 'wrap', gap: 8},
  option: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: COLORS.borderLight,
    minHeight: 48,
    justifyContent: 'center',
  },
  optionActive: {backgroundColor: COLORS.primary},
  optionText: {fontSize: 15, color: COLORS.textSecondary, fontWeight: '600'},
  optionTextActive: {color: COLORS.textWhite},
  phaseOption: {
    width: '100%',
    padding: 14,
    borderRadius: 12,
    backgroundColor: COLORS.borderLight,
    marginBottom: 6,
  },
  phaseOptionActive: {backgroundColor: COLORS.primary},
  phaseDesc: {fontSize: 12, color: COLORS.textFaint, marginTop: 2},
  actionButton: {
    backgroundColor: COLORS.card,
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    minHeight: 52,
    justifyContent: 'center',
  },
  actionButtonAlt: {borderColor: COLORS.primary},
  actionButtonText: {fontSize: 15, color: COLORS.text, fontWeight: '600'},
  dataNote: {
    fontSize: 13,
    color: COLORS.textMuted,
    marginBottom: 12,
    lineHeight: 18,
  },
  destructiveButton: {borderColor: COLORS.danger},
  destructiveText: {color: COLORS.danger},

  // Notification time picker
  reminderLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textSecondary,
    marginBottom: 10,
  },
  timeRow: {flexDirection: 'row', gap: 8, flexWrap: 'wrap'},
  timePill: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 20,
    backgroundColor: COLORS.borderLight,
    minHeight: 48,
    minWidth: 64,
    justifyContent: 'center',
    alignItems: 'center',
  },
  timePillActive: {backgroundColor: COLORS.primary},
  timePillText: {fontSize: 15, fontWeight: '600', color: COLORS.textSecondary},
  timePillTextActive: {color: COLORS.textWhite},
});
