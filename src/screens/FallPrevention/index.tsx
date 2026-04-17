import React, {useState} from 'react';
import {ScrollView, Text, TouchableOpacity, StyleSheet, View} from 'react-native';
import {useTranslation} from 'react-i18next';
import {COLORS} from '../../constants/colors';

/**
 * Fall Prevention
 *
 * Over 50% of lower-limb prosthesis users fall at least once per year —
 * double the rate of the general older adult population.
 *
 * Content:
 * - Making your home safer (video — in production)
 * - Safe footwear (video — in production)
 * - Wet floors and uneven ground (video — in production)
 * - What to do if you fall (text — from narration-scripts.md Exercise 5)
 *
 * All video topics are flagged as "in production" with the key safety
 * text available immediately.
 */

interface ContentBlock {
  heading?: string;
  text?: string;
  bullets?: string[];
  notice?: string;
}

interface Topic {
  id: string;
  title: string;
  desc: string;
  format: 'Video' | 'Guide';
  inProduction?: boolean;
  content: ContentBlock[];
}

const TOPICS: Topic[] = [
  {
    id: 'home-hazards',
    title: 'Making your home safer',
    desc: 'A walkthrough of common hazards and how to address them.',
    format: 'Video',
    inProduction: true,
    content: [
      {
        notice:
          'A video demonstration is in production, filmed in a home setting. The written guide below covers the key changes.',
      },
      {heading: 'Before they come home'},
      {
        bullets: [
          'Remove loose rugs — the most common trip hazard for someone on crutches or a new prosthesis',
          'Clear the path between bedroom, bathroom, and kitchen',
          'Move frequently used items to a reachable height — not requiring bending or stretching',
          'Put a stable chair near the front door for putting on and removing the prosthesis',
        ],
      },
      {heading: 'Bathroom'},
      {
        bullets: [
          'A shower chair or bath seat removes the need to stand for extended periods',
          'A grab rail near the toilet and in the shower — can be fitted for under R200 at most hardware stores',
          'Non-slip mat in the shower — keep it clean, as mould makes it slippery',
        ],
      },
      {heading: 'Stairs and outdoor paths'},
      {
        bullets: [
          'A banister on both sides of stairs makes a significant difference',
          'Check the path from the gate to the front door for loose paving, steps, or uneven surfaces',
          'Outdoor lighting matters — falls happen more at night and in low light',
        ],
      },
    ],
  },

  {
    id: 'footwear',
    title: 'Safe footwear',
    desc: 'What to wear and what to avoid when using a prosthesis.',
    format: 'Video',
    inProduction: true,
    content: [
      {
        notice:
          'A video covering safe footwear with a prosthesis is in production. Key principles below.',
      },
      {heading: 'What works'},
      {
        bullets: [
          'Flat, closed shoes with a firm sole — the same heel height the prosthesis was set up for',
          'Shoes that fasten securely — laces, velcro, or a buckle',
          'A non-slip rubber sole',
        ],
      },
      {heading: 'What to avoid'},
      {
        bullets: [
          'High heels or wedges — these change your balance and the prosthesis is not aligned for them',
          'Loose slippers or sandals — no ankle support',
          'Thick cushioned soles — reduce ground feedback, making it harder to feel where the prosthetic foot is',
          'Shoes with a different heel height from what your prosthesis was set up for — even 1cm changes alignment',
        ],
      },
      {
        text:
          'If you want to change heel height, talk to your prosthetist first. The prosthesis can sometimes be adjusted — this is a clinical decision, not a trial-and-error one.',
      },
    ],
  },

  {
    id: 'wet-surfaces',
    title: 'Wet floors and uneven ground',
    desc: 'Technique for navigating difficult surfaces safely.',
    format: 'Video',
    inProduction: true,
    content: [
      {
        notice:
          'A video demonstrating technique on wet and uneven surfaces is in production.',
      },
      {heading: 'General principles'},
      {
        bullets: [
          'Slow down. The extra second of caution is worth it.',
          'Widen your stance slightly on uncertain surfaces',
          'Look ahead at the surface — not at your feet. Your prosthetic foot will follow your body',
          'On slopes, go across rather than straight down where possible',
        ],
      },
      {heading: 'Wet floors'},
      {
        bullets: [
          'The prosthetic foot may have less grip than your intact foot — treat wet floors as you would on ice',
          'Dry the prosthetic foot with a cloth after walking in rain or wet areas',
          'If your liner gets wet inside the socket, remove and dry it — a wet liner causes skin breakdown',
        ],
      },
      {heading: 'Uneven ground'},
      {
        bullets: [
          'Gravel, grass, and uneven paving require slower, more deliberate steps',
          'Test the ground with your intact foot first when stepping onto unknown surfaces',
          'A walking stick on uneven ground is not a step back — it is a sensible tool',
        ],
      },
    ],
  },

  {
    id: 'peer-fall',
    title: 'What to do if you fall',
    desc: 'Step-by-step guide for getting up safely after a fall.',
    format: 'Guide',
    content: [
      {
        text:
          'Falling is common for people using a prosthetic limb, especially in the early months. Over half of prosthetic users fall at least once in their first year. Knowing what to do when you fall — so you do not panic, so you do not hurt yourself further — is as important as learning not to fall.',
      },
      {text: 'This is not about shame. This is about being prepared.'},
      {heading: 'Step 1 — Stay still for a moment'},
      {
        text:
          'When you fall, the first thing is: do not rush to get up. Take a breath. Check for pain — not the shock of the fall, but actual injury. Is anything sharply painful? Does anything feel wrong in a new way?',
      },
      {
        text:
          'If you suspect you have broken something, injured your stump, or hit your head — do not try to get up. Call for help.',
      },
      {
        text:
          'If you are shaken but not injured — you can get up. Here is how.',
      },
      {heading: 'Step 2 — Roll onto your strongest side'},
      {
        text:
          'Roll onto the side of your intact limb. Slowly. Use your arms to help.',
      },
      {heading: 'Step 3 — Get onto hands and knees'},
      {
        text:
          'Push yourself up onto your hands and the knee of your intact leg. Take a moment in this position before moving further.',
      },
      {heading: 'Step 4 — Find a stable surface'},
      {
        text:
          'Look for something solid nearby — a chair, a wall, a step. Move toward it slowly.',
      },
      {heading: 'Step 5 — Use the surface to stand'},
      {
        text:
          'Put both hands on the surface. Push through your arms and your intact leg to stand. Take your time.',
      },
      {
        text:
          'If you are wearing your prosthesis — once you are standing, check the socket is properly seated before you put weight through it.',
      },
      {heading: 'When to tell your health team'},
      {
        bullets: [
          'If you fall more than once in a week',
          'If you fell in circumstances that surprised you — on flat ground, in good conditions',
          'If the fall happened while doing something you have done safely before',
        ],
      },
      {
        text:
          'Frequent falls can sometimes indicate the prosthesis needs adjustment, or that a specific exercise would help with balance. Your health team can assess this.',
      },
      {
        notice:
          'Falling does not mean you are failing. It means you are using a new limb in a complicated world. Know what to do. Get up. Keep going.',
      },
    ],
  },
];

// ─── Main component ───────────────────────────────────────────────────────────

export default function FallPreventionScreen(): React.JSX.Element {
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
      <Text style={styles.heading}>{t('fallPrevention.title')}</Text>
      <Text style={styles.subtitle}>
        Falls are common — and most can be prevented. These guides cover the
        situations where falls are most likely.
      </Text>

      {TOPICS.map(topic => (
        <TouchableOpacity
          key={topic.id}
          style={styles.card}
          onPress={() => setSelectedId(topic.id)}
          accessibilityLabel={`${topic.title}${topic.inProduction ? ' — includes video in production' : ''}`}
          accessibilityRole="button">
          <View style={styles.cardHeader}>
            <View
              style={[
                styles.formatBadge,
                topic.inProduction && styles.formatBadgeMuted,
              ]}>
              <Text
                style={[
                  styles.formatText,
                  topic.inProduction && styles.formatTextMuted,
                ]}>
                {topic.inProduction ? `${topic.format} — in production` : topic.format}
              </Text>
            </View>
          </View>
          <Text style={styles.cardTitle}>{topic.title}</Text>
          <Text style={styles.cardDesc}>{topic.desc}</Text>
          <Text style={styles.cardArrow}>Read →</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

// ─── DetailView ───────────────────────────────────────────────────────────────

function DetailView({topic, onBack}: {topic: Topic; onBack: () => void}) {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.detailContent}>
      <TouchableOpacity
        style={styles.backRow}
        onPress={onBack}
        accessibilityLabel="Back to fall prevention"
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
        if (block.notice) {
          return (
            <View key={i} style={styles.noticeBlock}>
              <Text style={styles.noticeBlockText}>{block.notice}</Text>
            </View>
          );
        }
        return null;
      })}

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
  cardHeader: {marginBottom: 6},
  formatBadge: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.primaryLight,
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  formatBadgeMuted: {backgroundColor: COLORS.borderLight},
  formatText: {fontSize: 11, fontWeight: '700', color: COLORS.primary, textTransform: 'uppercase', letterSpacing: 0.5},
  formatTextMuted: {color: COLORS.textDisabled},
  cardTitle: {fontSize: 16, fontWeight: '600', color: COLORS.text, marginBottom: 4},
  cardDesc: {fontSize: 13, color: COLORS.textMuted, lineHeight: 18, marginBottom: 8},
  cardArrow: {fontSize: 13, color: COLORS.primary, fontWeight: '600'},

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
  noticeBlock: {
    backgroundColor: COLORS.primaryLight,
    borderRadius: 10,
    padding: 14,
    marginVertical: 8,
  },
  noticeBlockText: {fontSize: 13, color: COLORS.primary, lineHeight: 20},
  doneBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: 14,
    paddingVertical: 18,
    alignItems: 'center',
    marginTop: 16,
  },
  doneBtnText: {color: COLORS.textWhite, fontSize: 17, fontWeight: '700'},
});
