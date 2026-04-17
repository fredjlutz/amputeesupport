import React from 'react';
import {ScrollView, Text, StyleSheet} from 'react-native';
import {useTranslation} from 'react-i18next';
import TrafficLight from '../../components/TrafficLight';
import {COLORS} from '../../constants/colors';

/**
 * Clinical Escalation Screen
 *
 * Every piece of symptom or discomfort content routes to one of three levels.
 * Visual, icon-driven. Works offline. No ambiguous middle ground.
 *
 * Green  → Self-manage with app guidance
 * Amber  → Contact your prosthetist within 24–48 hours
 * Red    → Seek immediate medical attention — specific emergency number displayed
 *
 * The app never positions itself as a substitute for professional care.
 * This screen is the safety net for every symptom mentioned in the app.
 *
 * Legal review of red-flag thresholds recommended before publication.
 * All content reviewed by registered SA physiotherapist and prosthetist.
 */

export default function EscalationScreen(): React.JSX.Element {
  const {t} = useTranslation();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.heading}>{t('escalation.title')}</Text>
      <Text style={styles.subtitle}>
        Use this guide when you are unsure whether something needs attention.
        When in doubt, contact your clinic.
      </Text>

      {/* ── Skin and Wound ─────────────────────────────────────────────────── */}
      <Text style={styles.sectionHeading}>Skin and wound</Text>
      <TrafficLight
        level="green"
        title="Skin a bit red where the socket sits"
        instruction="Remove the prosthesis and rest for 30 minutes. If the redness fades: it's normal pressure. Build back wearing time slowly."
      />
      <TrafficLight
        level="green"
        title="Skin dry or flaky"
        instruction="Wash with mild unscented soap. Apply a small amount of unscented moisturiser. Avoid alcohol-based products."
      />
      <TrafficLight
        level="amber"
        title="Redness that stays red for more than 30 minutes after removing the prosthesis"
        instruction="The socket is rubbing in a way that needs attention. Do not push through it. Contact your prosthetist within 48 hours."
      />
      <TrafficLight
        level="amber"
        title="A blister forming"
        instruction="Do not burst it. Cover with a thin clean dressing. Contact your prosthetist. If it bursts on its own, keep clean and dry."
      />
      <TrafficLight
        level="amber"
        title="A sore or skin breakdown not improving after 2–3 days"
        instruction="A slow-healing area needs professional attention before it gets worse. Contact your prosthetist or clinic."
      />
      <TrafficLight
        level="red"
        title="Signs of infection: spreading redness, warmth, swelling, discharge, fever above 38°C"
        instruction="This can escalate to sepsis. Seek emergency medical care today. If you have diabetes — do not wait."
        emergencyNumber="10177"
      />

      {/* ── Phantom Limb Pain ──────────────────────────────────────────────── */}
      <Text style={styles.sectionHeading}>Phantom limb pain</Text>
      <TrafficLight
        level="green"
        title="Mild phantom sensations (tingling, pressure, temperature)"
        instruction="Common and normal. Try mirror therapy (see Mirror Therapy section). Gentle massage, distraction, and position change also help."
      />
      <TrafficLight
        level="amber"
        title="Phantom pain happening most days and interrupting sleep"
        instruction="There are effective treatments. Speak to your health team at your next appointment — you do not have to manage this alone."
      />
      <TrafficLight
        level="amber"
        title="Phantom pain that has been getting worse over the past month"
        instruction="Escalating pain should be discussed with your health team. Do not wait until your next scheduled appointment."
      />
      <TrafficLight
        level="red"
        title="Severe phantom pain not responding to anything, or accompanied by stump changes"
        instruction="If the pain is severe and constant and nothing reduces it — or if the stump is swelling or changing colour — contact your health team today."
        emergencyNumber="10177"
      />

      {/* ── Mental Health ──────────────────────────────────────────────────── */}
      <Text style={styles.sectionHeading}>Mental health</Text>
      <TrafficLight
        level="green"
        title="Feeling sad, anxious, or angry at times"
        instruction="Normal and completely expected after what you have been through. The Wellbeing section has resources that may help."
      />
      <TrafficLight
        level="green"
        title="Bad days mixed in with better days"
        instruction="Normal. Recovery is not linear. Check in with the weekly mood screening in the Wellbeing section."
      />
      <TrafficLight
        level="amber"
        title="Feeling very low for more than two weeks without a break"
        instruction="This needs attention. Tell someone you trust. Consider calling SADAG: 0800 567 567 (free, 24/7)."
      />
      <TrafficLight
        level="amber"
        title="Stopped doing things that used to give you any pleasure — for more than two weeks"
        instruction="A sign your mental health needs support. SADAG: 0800 567 567 (free, 24 hours). You can call when things are just more than you can manage alone."
      />
      <TrafficLight
        level="red"
        title="Thoughts about not wanting to be alive — even small ones"
        instruction="You do not have to be at the worst point to call. SADAG is free and confidential, available 24 hours."
        emergencyNumber="0800567567"
      />

      {/* ── Socket and Prosthesis ──────────────────────────────────────────── */}
      <Text style={styles.sectionHeading}>Socket and prosthesis</Text>
      <TrafficLight
        level="green"
        title="Socket feels loose — add more socks"
        instruction="Your stump changes size throughout the day. Adding sock layers (called ply) is normal. Add one layer at a time."
      />
      <TrafficLight
        level="green"
        title="Clicking sounds when walking"
        instruction="Often the suspension system adjusting. If it resolves within a day or two and causes no pain or instability: monitor. If it continues, contact your prosthetist."
      />
      <TrafficLight
        level="amber"
        title="Adding 4 or more sock layers and it still feels loose"
        instruction="Your stump has changed significantly. The socket needs professional review. Contact your prosthetist."
      />
      <TrafficLight
        level="amber"
        title="Prosthesis feels unstable when you put weight through it"
        instruction="Safety risk. Do not continue walking on an unstable prosthesis. Contact your prosthetist within 48 hours."
      />
      <TrafficLight
        level="amber"
        title="Any part of the prosthesis looks cracked, worn, or damaged"
        instruction="Do not continue using a damaged device. Contact your prosthetist."
      />
      <TrafficLight
        level="red"
        title="Prosthesis will not stay on or keeps falling off mid-step"
        instruction="This is a serious fall risk. Stop wearing it until it has been assessed. Contact your prosthetist today."
        emergencyNumber="10177"
      />

      <Text style={styles.disclaimer}>
        This guidance is for self-monitoring only. It does not replace clinical assessment.
        If you are unsure, contact your clinic or go to your nearest emergency facility.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: COLORS.bg},
  content: {padding: 20, paddingBottom: 100},
  heading: {fontSize: 28, fontWeight: '700', color: COLORS.text, marginBottom: 6},
  subtitle: {fontSize: 15, color: COLORS.textMuted, marginBottom: 20, lineHeight: 22},
  sectionHeading: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.text,
    marginTop: 16,
    marginBottom: 4,
  },
  disclaimer: {
    fontSize: 12,
    color: COLORS.textFaint,
    textAlign: 'center',
    marginTop: 20,
    fontStyle: 'italic',
    lineHeight: 18,
  },
});
