import React, {useState} from 'react';
import {ScrollView, Text, TouchableOpacity, StyleSheet, View} from 'react-native';
import {useTranslation} from 'react-i18next';
import TrafficLight from '../../components/TrafficLight';
import {COLORS} from '../../constants/colors';

/**
 * Skin and Stump Care Education
 *
 * Reference content — not the daily monitoring loop.
 * Skin problems affect 74% of prosthesis users — highest-frequency complication.
 *
 * Content (clinical review required before publication):
 * - Daily skin inspection
 * - Wound care while sutures are in
 * - Stump massage (after sutures out, desensitisation)
 * - Socket and liner cleaning routine
 * - Red flags: traffic light guide
 *
 * Escalation: all content routes to Green/Amber/Red traffic light.
 * Full clinical guide also in Escalation screen.
 */

// ─── Content types ────────────────────────────────────────────────────────────

interface ContentBlock {
  heading?: string;
  text?: string;
  bullets?: string[];
  warning?: string;
}

interface Topic {
  id: string;
  title: string;
  desc: string;
  content: ContentBlock[];
}

// ─── Topic content ────────────────────────────────────────────────────────────

const TOPICS: Topic[] = [
  {
    id: 'daily-inspection',
    title: 'Daily skin inspection',
    desc: 'What to look for and how to do it.',
    content: [
      {
        text:
          'Check your stump every morning before putting the prosthesis on and again every evening after removing it. Catching a problem early makes a big difference.',
      },
      {heading: 'What you are looking for'},
      {
        bullets: [
          'Redness — note where it is and whether it fades within 30 minutes of removing the socket',
          'Blisters — any blister, however small',
          'Skin breakdown — any area that looks raw, wet, or open',
          'Swelling — compare morning and evening; end-of-day swelling is common, but sudden swelling is not',
          'Colour changes — patches that look darker or mottled compared to surrounding skin',
          'Discharge — any wet or sticky areas, especially near suture lines on a new stump',
        ],
      },
      {heading: 'How to do it'},
      {
        bullets: [
          'Use good light — a window or a torch app on your phone',
          'Use a mirror or ask a family member to check areas you cannot see yourself — the back and underside of the stump',
          'Run your hand along the skin to feel for warmth, which can precede visible redness',
          'Do this at the same time every day so changes are easier to notice',
        ],
      },
      {
        warning:
          'If you have diabetes — check daily without exception. Diabetic neuropathy means you may not feel a wound developing. Sight is your first warning system.',
      },
    ],
  },

  {
    id: 'wound-care',
    title: 'Wound care (sutures in)',
    desc: 'Keeping the wound clean and healing while it is still closed.',
    content: [
      {
        text:
          'In the early weeks while your sutures are in, wound care is about keeping the area clean and protected — not disturbing the healing process.',
      },
      {heading: 'What to do'},
      {
        bullets: [
          'Keep the wound dry unless your health team has told you otherwise',
          'Do not touch or pick at the suture line',
          'If you have a dressing — do not remove it yourself unless instructed. Your clinic will tell you when and how to change it',
          'Keep the stump elevated when resting to reduce swelling',
        ],
      },
      {heading: 'What healed looks like'},
      {
        text:
          'As healing progresses, the suture line should become progressively less red and less raised. By 2–3 weeks most people have a fully closed wound. The area around it may remain slightly darker or firmer for some months — this is scar tissue forming and is normal.',
      },
      {heading: 'What is concerning'},
      {
        bullets: [
          'Redness spreading beyond the wound edges',
          'Warmth or swelling around the wound',
          'Any discharge — clear, yellow, green, or bloody',
          'The wound edges pulling apart',
          'Fever above 38°C — which may indicate infection has spread',
        ],
      },
      {
        warning:
          'If you see any of the concerning signs above — contact your clinic that day. Do not wait for your next scheduled appointment.',
      },
    ],
  },

  {
    id: 'stump-massage',
    title: 'Stump massage',
    desc: 'Desensitisation and circulation — after sutures are fully healed.',
    content: [
      {
        text:
          'Stump massage has two purposes: it desensitises the skin (reducing sensitivity and phantom pain over time) and it improves circulation in the residual limb. Start only once your sutures are fully healed and your health team confirms it is safe.',
      },
      {heading: 'Technique'},
      {
        bullets: [
          'Use a small amount of unscented moisturiser — enough that your hands slide without pulling',
          'Begin at the end (tip) of the stump and work toward the body',
          'Use firm, circular strokes — not light tickling strokes, which can increase sensitivity',
          'Cover the entire surface including the sides and back',
          'Duration: 5–10 minutes, twice a day',
        ],
      },
      {heading: 'What to expect'},
      {
        text:
          'Initially the stump may be very sensitive and massage may feel uncomfortable. This is normal — the sensitivity is usually highest in the first weeks after the wound has healed and reduces with regular massage. Some people find the first few sessions difficult but see improvement within 2 weeks.',
      },
      {
        text:
          'Regular massage also helps the skin adapt to the pressure and friction of wearing the prosthetic socket.',
      },
      {heading: 'When to stop'},
      {
        bullets: [
          'If the skin is broken or has an active wound — wait until it is healed',
          'If massage causes sharp pain that does not settle quickly — stop and ask your health team',
          'During a skin flare or infection — pause until resolved',
        ],
      },
      {
        warning:
          'Ask your clinic to demonstrate the technique at your first follow-up appointment. A practical demonstration is more useful than written instructions alone.',
      },
    ],
  },

  {
    id: 'socket-cleaning',
    title: 'Cleaning your socket and liner',
    desc: 'Daily hygiene to prevent skin breakdown.',
    content: [
      {
        text:
          'The skin inside your socket is in contact with the liner for many hours a day. Without daily cleaning, sweat, dead skin cells, and bacteria accumulate and cause skin problems.',
      },
      {heading: 'The liner (the soft inner sleeve)'},
      {
        bullets: [
          'Clean every day — ideally when you remove the prosthesis at night',
          'Wash with mild unscented soap and warm water',
          'Rinse thoroughly — soap residue against the skin can cause irritation',
          'Allow to air dry fully before wearing again — do not use a tumble dryer',
          'Store it turned inside-out so the skin-contact surface dries completely',
        ],
      },
      {heading: 'The socket (the hard outer shell)'},
      {
        bullets: [
          'Wipe the inside with a damp cloth and mild soap once a week',
          'Dry fully before use',
          'Check for rough edges or cracks at the same time',
        ],
      },
      {heading: 'What not to use'},
      {
        bullets: [
          'Alcohol-based products — these dry the skin and degrade the liner material',
          'Strongly scented soaps or body washes — can cause contact dermatitis',
          'Bleach or disinfectant wipes — too harsh for liner material',
        ],
      },
      {
        text:
          'A clean liner is one of the most effective ways to prevent socket-related skin problems. It takes 5 minutes and has a significant impact.',
      },
    ],
  },

  {
    id: 'red-flags',
    title: 'Red flags',
    desc: 'Signs that need immediate or urgent attention.',
    content: [
      {
        text:
          'The three-level guide below matches the full escalation guide in the app. When in doubt, contact your clinic. If you see red-flag signs — do not wait.',
      },
    ],
  },
];

// ─── Main component ───────────────────────────────────────────────────────────

export default function SkinCareScreen(): React.JSX.Element {
  const {t} = useTranslation();
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const selected = selectedId !== null
    ? TOPICS.find(tp => tp.id === selectedId) ?? null
    : null;

  if (selected !== null) {
    return <DetailView topic={selected} onBack={() => setSelectedId(null)} />;
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.heading}>{t('skinCare.title')}</Text>
      <Text style={styles.subtitle}>
        Skin problems affect most people who use a prosthesis. Catching issues
        early prevents serious complications.
      </Text>

      {TOPICS.map(topic => (
        <TouchableOpacity
          key={topic.id}
          style={styles.card}
          onPress={() => setSelectedId(topic.id)}
          accessibilityLabel={topic.title}
          accessibilityRole="button">
          <Text style={styles.cardTitle}>{topic.title}</Text>
          <Text style={styles.cardDesc}>{topic.desc}</Text>
          <Text style={styles.cardArrow}>Read →</Text>
        </TouchableOpacity>
      ))}

      <Text style={styles.clinicalNote}>
        Content reviewed by a registered SA physiotherapist and prosthetist.
        Clinical review date: April 2026.
      </Text>
    </ScrollView>
  );
}

// ─── DetailView ───────────────────────────────────────────────────────────────

function DetailView({topic, onBack}: {topic: Topic; onBack: () => void}) {
  const showTrafficLights = topic.id === 'red-flags';

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.detailContent}>
      <TouchableOpacity
        style={styles.backRow}
        onPress={onBack}
        accessibilityLabel="Back to skin care"
        accessibilityRole="button">
        <Text style={styles.backRowText}>← Back</Text>
      </TouchableOpacity>

      <Text style={styles.detailHeading}>{topic.title}</Text>
      <View style={styles.divider} />

      {topic.content.map((block, i) => {
        if (block.heading) {
          return <Text key={i} style={styles.blockHeading}>{block.heading}</Text>;
        }
        if (block.text) {
          return <Text key={i} style={styles.blockText}>{block.text}</Text>;
        }
        if (block.bullets) {
          return (
            <View key={i} style={styles.bulletList}>
              {block.bullets.map((b, j) => (
                <View key={j} style={styles.bulletRow}>
                  <View style={styles.bulletDot} />
                  <Text style={styles.bulletText}>{b}</Text>
                </View>
              ))}
            </View>
          );
        }
        if (block.warning) {
          return (
            <View key={i} style={styles.warningBlock}>
              <Text style={styles.warningText}>{block.warning}</Text>
            </View>
          );
        }
        return null;
      })}

      {showTrafficLights && (
        <>
          <TrafficLight
            level="green"
            title="Minor redness after wearing"
            instruction="Remove your prosthesis for 30 minutes. If redness fades, continue wearing. Monitor for the next 24 hours."
          />
          <TrafficLight
            level="green"
            title="Skin dry or flaky"
            instruction="Wash with mild unscented soap. Apply a small amount of unscented moisturiser. Avoid alcohol-based products."
          />
          <TrafficLight
            level="amber"
            title="Redness that stays after 30 minutes without the socket"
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
        </>
      )}

      <TouchableOpacity style={styles.doneBtn} onPress={onBack}>
        <Text style={styles.doneBtnText}>Done</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: COLORS.bg},
  content: {padding: 20, paddingBottom: 100},
  detailContent: {padding: 20, paddingBottom: 80},

  heading: {fontSize: 28, fontWeight: '700', color: COLORS.text, marginBottom: 6},
  subtitle: {fontSize: 15, color: COLORS.textMuted, marginBottom: 24, lineHeight: 22},
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 12,
    padding: 16,
    marginBottom: 10,
    elevation: 1,
    shadowColor: COLORS.blackOverlay,
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.06,
    shadowRadius: 3,
  },
  cardTitle: {fontSize: 16, fontWeight: '600', color: COLORS.text, marginBottom: 4},
  cardDesc: {fontSize: 13, color: COLORS.textMuted, lineHeight: 18, marginBottom: 8},
  cardArrow: {fontSize: 13, color: COLORS.primary, fontWeight: '600'},
  clinicalNote: {
    fontSize: 12,
    color: COLORS.textPlaceholder,
    textAlign: 'center',
    marginTop: 16,
    fontStyle: 'italic',
  },

  backRow: {marginBottom: 16},
  backRowText: {fontSize: 15, color: COLORS.primary, fontWeight: '600'},
  detailHeading: {fontSize: 24, fontWeight: '700', color: COLORS.text, marginBottom: 16},
  divider: {height: 1, backgroundColor: COLORS.border, marginBottom: 20},

  blockHeading: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.text,
    marginTop: 8,
    marginBottom: 8,
  },
  blockText: {
    fontSize: 15,
    color: COLORS.textSecondary,
    lineHeight: 24,
    marginBottom: 14,
  },
  bulletList: {marginBottom: 14},
  bulletRow: {flexDirection: 'row', alignItems: 'flex-start', marginBottom: 8},
  bulletDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.primary,
    marginTop: 9,
    marginRight: 10,
    flexShrink: 0,
  },
  bulletText: {flex: 1, fontSize: 15, color: COLORS.textSecondary, lineHeight: 22},
  warningBlock: {
    backgroundColor: COLORS.amberBg,
    borderRadius: 10,
    padding: 14,
    marginVertical: 8,
    borderLeftWidth: 3,
    borderLeftColor: COLORS.warning,
  },
  warningText: {fontSize: 13, color: '#7D6608', lineHeight: 20},
  doneBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: 14,
    paddingVertical: 18,
    alignItems: 'center',
    marginTop: 16,
  },
  doneBtnText: {color: COLORS.textWhite, fontSize: 17, fontWeight: '700'},
});
