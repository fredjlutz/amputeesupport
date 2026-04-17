import React, {useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import {useAppStore} from '../../store';
import {SUPPORTED_LANGUAGES, SupportedLanguageCode} from '../../i18n';
import {PHASES, Phase} from '../../constants/phases';
import {CRISIS} from '../../constants/crisis';
import notifee, {AuthorizationStatus} from '@notifee/react-native';
import {scheduleWeeklyMoodCheck} from '../../services/notifications';
import {COLORS} from '../../constants/colors';

/**
 * Onboarding flow — shown on first launch only.
 *
 * Three steps:
 *   1. Welcome — language selection
 *   2. Your data — POPIA disclosure in plain language
 *   3. Your stage — phase selection + explicit consent
 *
 * POPIA Section 26 (special personal information) requires:
 * - Plain-language disclosure of what is collected and why
 * - Explicit informed consent before collection begins
 * - Statement of user rights (access, export, deletion)
 *
 * No data is written to storage before the user taps "Get started"
 * on step 3 and consent is recorded with a timestamp.
 */

type OnboardingStep = 'welcome' | 'data' | 'stage';

export default function OnboardingScreen(): React.JSX.Element {
  const {setLanguage, setPhase, completeOnboarding, giveConsent} = useAppStore();
  const [step, setStep] = useState<OnboardingStep>('welcome');
  const [selectedLanguage, setSelectedLanguage] = useState<SupportedLanguageCode>('en');
  const [selectedPhase, setSelectedPhase] = useState<Phase>('pre_prosthetic');

  function handleLanguageSelect(code: SupportedLanguageCode) {
    setSelectedLanguage(code);
    setLanguage(code); // updates i18n immediately so step 2+ text changes
  }

  async function handleGetStarted() {
    setPhase(selectedPhase);
    giveConsent();
    completeOnboarding();

    // Request notification permission after consent is recorded.
    // Notifications are local-only — no network dependency.
    const settings = await notifee.requestPermission();
    if (settings.authorizationStatus >= AuthorizationStatus.AUTHORIZED) {
      scheduleWeeklyMoodCheck();
    }
  }

  // ── Step 1: Welcome + Language ────────────────────────────────────────────

  if (step === 'welcome') {
    return (
      <View style={s.screen}>
        <ScrollView contentContainerStyle={s.scrollContent}>
          <View style={s.logoBlock}>
            <Text style={s.appName}>NAVU</Text>
            <Text style={s.tagline}>Support for life after amputation.</Text>
          </View>

          <Text style={s.body}>
            This app is for people who have had an above-knee amputation — and
            the people supporting them.
          </Text>
          <Text style={s.body}>
            All content works fully offline. Your health information stays on
            this phone.
          </Text>

          <Text style={s.sectionLabel}>Choose your language</Text>
          <View style={s.optionRow}>
            {SUPPORTED_LANGUAGES.map(lang => (
              <TouchableOpacity
                key={lang.code}
                style={[
                  s.pill,
                  selectedLanguage === lang.code && s.pillActive,
                ]}
                onPress={() => handleLanguageSelect(lang.code as SupportedLanguageCode)}
                accessibilityLabel={`Select language: ${lang.label}`}
                accessibilityRole="radio"
                accessibilityState={{checked: selectedLanguage === lang.code}}>
                <Text
                  style={[
                    s.pillText,
                    selectedLanguage === lang.code && s.pillTextActive,
                  ]}>
                  {lang.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={s.noticeCard}>
            <Text style={s.noticeText}>
              isiZulu, isiXhosa, and Afrikaans content is being added with
              mother-tongue contributors. English is available now.
            </Text>
          </View>
        </ScrollView>

        <View style={s.footer}>
          <TouchableOpacity
            style={s.primaryBtn}
            onPress={() => setStep('data')}
            accessibilityLabel="Next — about your data">
            <Text style={s.primaryBtnText}>Next →</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  // ── Step 2: Data disclosure (POPIA) ──────────────────────────────────────

  if (step === 'data') {
    return (
      <View style={s.screen}>
        <ScrollView contentContainerStyle={s.scrollContent}>
          <Text style={s.stepLabel}>Your information</Text>
          <Text style={s.heading}>What this app stores</Text>

          <Text style={s.body}>
            This app asks you to log your pain levels, socket comfort, skin
            checks, and mood each day. It also offers a weekly mental health
            check-in.
          </Text>

          <View style={s.disclosureCard}>
            <Text style={s.disclosureHeading}>Where your data goes</Text>
            <DisclosureRow icon="✓" text="Stored only on this phone" />
            <DisclosureRow icon="✓" text="Encrypted with AES-256" />
            <DisclosureRow icon="✓" text="Never shared without your permission" />
            <DisclosureRow icon="✓" text="You can download or delete it at any time in Settings" />
          </View>

          <Text style={s.body}>
            Under the Protection of Personal Information Act (POPIA), your health
            information is classified as sensitive data. We only collect it to
            help you track your own recovery. Nothing is shared with clinicians,
            insurers, or any third party without your explicit consent.
          </Text>

          <View style={s.rightsCard}>
            <Text style={s.rightsHeading}>Your POPIA rights</Text>
            <Text style={s.rightsBody}>
              You have the right to access all your data, correct it, and delete
              it permanently at any time. Use Settings → My data.
            </Text>
          </View>

          <Text style={s.crisisNote}>
            The crisis line numbers in this app (SADAG {CRISIS.sadag.displayPhone})
            are hardcoded and never loaded from the internet — they are always
            available even with no signal.
          </Text>
        </ScrollView>

        <View style={s.footer}>
          <TouchableOpacity
            style={s.primaryBtn}
            onPress={() => setStep('stage')}
            accessibilityLabel="I understand — next">
            <Text style={s.primaryBtnText}>I understand →</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={s.ghostBtn}
            onPress={() => setStep('welcome')}
            accessibilityLabel="Back">
            <Text style={s.ghostBtnText}>← Back</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  // ── Step 3: Stage + Consent ───────────────────────────────────────────────

  return (
    <View style={s.screen}>
      <ScrollView contentContainerStyle={s.scrollContent}>
        <Text style={s.stepLabel}>Almost done</Text>
        <Text style={s.heading}>What stage are you at?</Text>
        <Text style={s.body}>
          This helps the app show you the right exercises and content. You can
          change this at any time in Settings.
        </Text>

        <View style={s.phaseOptions}>
          {(Object.keys(PHASES) as Phase[]).map(p => (
            <TouchableOpacity
              key={p}
              style={[s.phaseOption, selectedPhase === p && s.phaseOptionActive]}
              onPress={() => setSelectedPhase(p)}
              accessibilityLabel={PHASES[p].label}
              accessibilityRole="radio"
              accessibilityState={{checked: selectedPhase === p}}>
              <Text
                style={[
                  s.phaseOptionLabel,
                  selectedPhase === p && s.phaseOptionLabelActive,
                ]}>
                {PHASES[p].label}
              </Text>
              <Text
                style={[
                  s.phaseOptionDesc,
                  selectedPhase === p && s.phaseOptionDescActive,
                ]}>
                {PHASES[p].description}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={s.consentCard}>
          <Text style={s.consentText}>
            By tapping "Get started", you agree to store your health check-in
            data on this device. This data is encrypted and stays on your phone.
            You can delete it at any time.
          </Text>
        </View>
      </ScrollView>

      <View style={s.footer}>
        <TouchableOpacity
          style={s.primaryBtn}
          onPress={handleGetStarted}
          accessibilityLabel="Get started">
          <Text style={s.primaryBtnText}>Get started</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={s.ghostBtn}
          onPress={() => setStep('data')}
          accessibilityLabel="Back">
          <Text style={s.ghostBtnText}>← Back</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

// ─── DisclosureRow ────────────────────────────────────────────────────────────

function DisclosureRow({icon, text}: {icon: string; text: string}) {
  return (
    <View style={s.disclosureRow}>
      <Text style={s.disclosureIcon}>{icon}</Text>
      <Text style={s.disclosureText}>{text}</Text>
    </View>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const s = StyleSheet.create({
  screen: {flex: 1, backgroundColor: COLORS.bg},
  scrollContent: {padding: 24, paddingBottom: 20},

  logoBlock: {alignItems: 'center', paddingVertical: 40},
  appName: {fontSize: 48, fontWeight: '800', color: COLORS.primary, letterSpacing: 2},
  tagline: {fontSize: 16, color: COLORS.textMuted, marginTop: 6},

  stepLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.primary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 8,
  },
  heading: {fontSize: 26, fontWeight: '700', color: COLORS.text, marginBottom: 16},
  body: {fontSize: 16, color: COLORS.textSecondary, lineHeight: 24, marginBottom: 14},

  sectionLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.text,
    marginTop: 8,
    marginBottom: 12,
  },
  optionRow: {flexDirection: 'row', flexWrap: 'wrap', gap: 10},
  pill: {
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 24,
    backgroundColor: COLORS.borderLight,
    minHeight: 48,
    justifyContent: 'center',
  },
  pillActive: {backgroundColor: COLORS.primary},
  pillText: {fontSize: 15, fontWeight: '600', color: COLORS.textSecondary},
  pillTextActive: {color: COLORS.textWhite},

  noticeCard: {
    backgroundColor: COLORS.primaryLight,
    borderRadius: 10,
    padding: 14,
    marginTop: 16,
  },
  noticeText: {fontSize: 13, color: COLORS.primary, lineHeight: 18},

  // POPIA disclosure
  disclosureCard: {
    backgroundColor: COLORS.successBg,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  disclosureHeading: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.success,
    marginBottom: 10,
  },
  disclosureRow: {flexDirection: 'row', alignItems: 'flex-start', marginBottom: 8},
  disclosureIcon: {fontSize: 15, color: COLORS.success, marginRight: 10, lineHeight: 22},
  disclosureText: {flex: 1, fontSize: 15, color: COLORS.textSecondary, lineHeight: 22},

  rightsCard: {
    backgroundColor: COLORS.primaryFaint,
    borderRadius: 10,
    padding: 14,
    marginBottom: 16,
  },
  rightsHeading: {fontSize: 14, fontWeight: '700', color: COLORS.primary, marginBottom: 6},
  rightsBody: {fontSize: 14, color: COLORS.textMuted, lineHeight: 20},

  crisisNote: {fontSize: 12, color: COLORS.textFaint, lineHeight: 18, fontStyle: 'italic'},

  // Phase selection
  phaseOptions: {gap: 10, marginBottom: 20},
  phaseOption: {
    backgroundColor: COLORS.card,
    borderRadius: 12,
    padding: 16,
    borderWidth: 2,
    borderColor: 'transparent',
    elevation: 1,
    shadowColor: COLORS.blackOverlay,
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.06,
    shadowRadius: 3,
  },
  phaseOptionActive: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primaryLight,
  },
  phaseOptionLabel: {fontSize: 16, fontWeight: '600', color: COLORS.text, marginBottom: 2},
  phaseOptionLabelActive: {color: COLORS.primary},
  phaseOptionDesc: {fontSize: 13, color: COLORS.textMuted, lineHeight: 18},
  phaseOptionDescActive: {color: COLORS.primary},

  consentCard: {
    backgroundColor: COLORS.borderLight,
    borderRadius: 10,
    padding: 14,
  },
  consentText: {fontSize: 13, color: COLORS.textMuted, lineHeight: 18},

  // Footer
  footer: {padding: 20, paddingBottom: 36, gap: 8},
  primaryBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: 14,
    paddingVertical: 18,
    alignItems: 'center',
  },
  primaryBtnText: {color: COLORS.textWhite, fontSize: 17, fontWeight: '700'},
  ghostBtn: {alignItems: 'center', paddingVertical: 10},
  ghostBtnText: {fontSize: 15, color: COLORS.textFaint},
});
