import React, {useState} from 'react';
import {ScrollView, Text, TouchableOpacity, StyleSheet, View} from 'react-native';
import {useTranslation} from 'react-i18next';
import {useNavigation} from '@react-navigation/native';
import {CRISIS} from '../../constants/crisis';
import {COLORS} from '../../constants/colors';

/**
 * Caregiver Section
 *
 * A separate mode within the app. Role-specific content for the person
 * supporting the amputee. Not an afterthought — a parallel experience.
 *
 * 82%+ of lower-limb amputation caregivers are female. Cape Town study:
 * most worked full-time, earned <R1,001/month. Caregiver support significantly
 * predicts amputee life satisfaction and depression outcomes.
 *
 * Feature absent from every benchmarked app globally.
 *
 * State machine: selectedId null → list view, string → detail view.
 */

// ─── Content types ────────────────────────────────────────────────────────────

interface ContentBlock {
  heading?: string;
  text?: string;
  bullets?: string[];
  /** Shown as a distinct notice card */
  notice?: string;
}

interface Section {
  id: string;
  title: string;
  desc: string;
  content: ContentBlock[];
}

// ─── Section content (from content.md) ───────────────────────────────────────

const SECTIONS: Section[] = [
  {
    id: 'emotional',
    title: 'What your person is going through',
    desc: "Grief, anger, the waves — and what helps vs what doesn't.",
    content: [
      {
        text:
          'Your person has lost a part of their body. That sounds obvious when you say it, but we sometimes move past it too quickly because we\'re focused on the practical things — the wound care, the appointments, the prosthesis.',
      },
      {text: 'Underneath all of that, they are grieving.'},
      {
        text:
          'Grief after amputation is real and documented. It\'s not weakness. It\'s not giving up. It\'s a completely normal response to a significant loss. And grief doesn\'t follow a schedule — it can come in waves, long after you think the hardest time has passed.',
      },
      {heading: 'What this might look like'},
      {
        text:
          'Some days they will seem fine — engaged, managing, even cheerful. Other days they may be quiet, withdrawn, irritable, or sad. This is not inconsistency. This is how grief works.',
      },
      {
        text:
          'They may be angry — at their body, at the situation, at the disease, sometimes at you. This is not personal, even when it feels personal. The anger needs somewhere to go and sometimes it goes sideways.',
      },
      {
        text:
          'They may resist help on days when they seem to be struggling, and ask for help on days when they seem to be managing. What\'s happening is that they\'re fighting to maintain control over a situation where they\'ve lost a lot of control. Let them lead on what they need.',
      },
      {
        text:
          'They may not want to talk about how they feel. Some people process through action, through doing, through movement. That is valid.',
      },
      {heading: 'What helps'},
      {
        bullets: [
          'Being present without hovering. Being nearby without constant checking. Sitting together in comfortable silence.',
          'Asking "what do you need today?" instead of assuming. Some days the answer is "just leave me alone for a bit." That\'s okay too.',
          'Not comparing them to other people or to how they used to be.',
          'Celebrating small things without making them feel like you\'re surprised they could do them.',
        ],
      },
      {heading: 'What you need too'},
      {
        text:
          'You are also going through something. You watched your person go through surgery and recovery. You\'re adjusting your life. You may be carrying more than before. You are allowed to find this hard.',
      },
      {
        text:
          'Find someone to talk to. Not instead of supporting them — alongside it. You cannot give from empty.',
      },
    ],
  },

  {
    id: 'self-care',
    title: 'Looking after yourself',
    desc: 'Caregiver burnout is real. This section is for you.',
    content: [
      {
        text:
          'This message is for you. Not for the person you\'re looking after — for you.',
      },
      {
        text:
          'Caring for someone after an amputation is not a small thing. You may be managing wound care, transport, household tasks that weren\'t yours before, emotional support, all while managing your own life on top of it. If you\'re working as well — many caregivers in South Africa are — you are carrying an enormous amount.',
      },
      {
        text:
          'Caregiver burnout shows up as exhaustion that sleep doesn\'t fix. Feeling irritable or resentful, then guilty for those feelings. Losing interest in things you used to care about. Feeling like nothing you do is enough.',
      },
      {
        text:
          'If any of those sound familiar — you\'re not failing. You\'re a person with limits.',
      },
      {heading: 'Some things that help'},
      {
        bullets: [
          'Name it. Say out loud: "I\'m struggling." Not necessarily to ask for help — just to acknowledge it.',
          'Take small breaks consistently — not one big break after months of not stopping. Small regular ones.',
          'Accept help when it\'s offered. If it\'s not offered, ask specifically: "I need someone to sit with him on Tuesday afternoon."',
          'Know that resentment doesn\'t make you a bad person. It means you\'ve been giving more than you have for too long. You need something too.',
        ],
      },
      {
        notice: `SADAG supports caregivers too — not only the person being cared for.\n${CRISIS.sadag.displayPhone} · Free · 24/7`,
      },
      {
        text:
          'You matter in this. Not only because looking after yourself means you can look after them better — though that\'s true. But because you matter in your own right.',
      },
    ],
  },

  {
    id: 'peer-voice',
    title: "Another caregiver's story",
    desc: 'What I had to figure out myself — and what eventually helped.',
    content: [
      {
        text:
          'I want to tell you some things I tried that didn\'t help. Because I think we\'re sometimes only shown the right ways to do things, and we feel worse when we do it wrong and don\'t understand why.',
      },
      {heading: 'I tried to take away all the difficult things'},
      {
        text:
          'I thought my job was to make his life as easy as possible while he healed. So I did everything. I brought him his meals. I handed him things before he needed to ask.',
      },
      {
        text:
          'What I didn\'t understand: when I took away every challenge, I also took away every small victory. The victories are important. They\'re how he rebuilt his confidence. I was preventing the very thing he needed most.',
      },
      {
        text:
          'He told me eventually. He said: "I feel like you think I can\'t do anything." That was hard to hear. He was right.',
      },
      {heading: 'I tried to always be positive'},
      {
        text:
          'I thought my job was to be the cheerful one. To always say "you\'re doing so well" and "it\'s going to be fine." I didn\'t let myself be scared or sad in front of him.',
      },
      {
        text:
          'What happened: he couldn\'t be honest with me about how hard it was. He was protecting me from his real feelings because he could see I couldn\'t handle it.',
      },
      {
        text:
          'We found a better rhythm eventually. I was honest when I was scared. He was honest when he was struggling. It was harder and it was better.',
      },
      {heading: 'I tried not to ask for help for myself'},
      {
        text:
          'I thought needing support for myself was a distraction from him. So I managed. For months I just managed.',
      },
      {
        text:
          'By the time I admitted I was struggling, I was very depleted. It took longer to recover from than if I\'d asked earlier.',
      },
      {
        text:
          'The lesson I keep learning: looking after myself is not separate from looking after him. It\'s part of the same thing. When I\'m running empty, I\'m not actually there for him. I\'m physically present and emotionally absent.',
      },
      {
        text:
          'None of this makes me a bad carer. It makes me someone who was doing their best without enough information. Which is what most caregivers are.',
      },
    ],
  },

  {
    id: 'transfers',
    title: 'Safe transfers',
    desc: 'Helping someone move safely from bed to chair to standing.',
    content: [
      {
        text:
          'This section covers how to help someone move safely — from a bed to a chair, or from a chair to standing. Getting this right protects both of you.',
      },
      {
        text:
          'The main rule: always let the person do as much as they can themselves. Your job is support and safety, not lifting.',
      },
      {heading: 'Bed to seated'},
      {
        bullets: [
          'Ask them to move to the edge of the bed themselves if they\'re able. Don\'t pull — wait.',
          'Stand on the side of their intact leg. This is the strong side.',
          'They push up with their arms and intact leg. Place one hand on their upper back — not grabbing, just present.',
          'Let them lead the movement. Your hands move with them, not before them.',
        ],
      },
      {heading: 'Seated to standing'},
      {
        bullets: [
          'Chair height matters: roughly knee height of the intact leg. Too low makes standing much harder.',
          'They lean forward until nose is over toes — this shifts weight forward before they stand.',
          'They push through arms and intact leg to rise. You\'re to the side, hand on their back or forearm, steadying without lifting.',
          'Never lift from under the armpits unless they\'re falling — this can hurt the shoulder and removes their sense of control.',
        ],
      },
      {heading: 'If they\'re wearing the prosthesis'},
      {
        text:
          'Check that the socket is properly seated before they put weight through it. They\'ll know if it feels wrong — ask them. The prosthetic leg does not give feedback the way the intact leg does. They need to think about where it\'s placed before they step onto it.',
      },
      {
        text:
          'Transfers will get easier as they build strength and confidence. Your role will reduce over time. Let it reduce. The goal is their independence.',
      },
      {
        notice:
          'A demonstration video is in production. Clinical review by a physiotherapist required before publication.',
      },
    ],
  },

  {
    id: 'stump-care',
    title: 'Stump care',
    desc: 'How to help with wound care and skin checks without taking over.',
    content: [
      {
        text:
          'Helping with stump care is one of the most practical things you can do in the early weeks. The key principle is the same as with everything else: support the person to do as much as they can themselves. Your role is backup and safety, not replacement.',
      },
      {heading: 'What caregivers typically help with'},
      {
        bullets: [
          'Helping to check the areas of the stump they cannot easily see themselves — the back and underside.',
          'Preparing the materials — clean dressings, mild unscented soap, moisturiser — so they can do the care themselves.',
          'Being present in case something looks unusual, without taking over.',
        ],
      },
      {heading: 'Signs to watch for together'},
      {
        bullets: [
          'Redness that stays more than 30 minutes after removing the prosthesis',
          'A blister forming — do not burst it, cover with a thin clean dressing',
          'Any area that looks wet, broken, or not healing',
          'Spreading redness, warmth, swelling, or discharge — seek medical care same day',
        ],
      },
      {
        notice:
          'Full skin and stump care guidance is in the Skin & Stump Care section of the main app. The same guidance applies — your role is to support, not substitute.',
      },
    ],
  },

  {
    id: 'fall-prevention',
    title: 'Fall prevention at home',
    desc: 'Setting up the home environment before they come home.',
    content: [
      {
        text:
          'Over half of prosthetic users fall at least once in their first year. Setting up the home before they arrive back can reduce that risk significantly. Most changes are low-cost or free.',
      },
      {heading: 'Before they come home'},
      {
        bullets: [
          'Remove loose rugs — they are a major trip hazard for someone on crutches or a new prosthesis.',
          'Clear the path between bedroom, bathroom, and kitchen. Move furniture or objects from walkways.',
          'Move frequently used items to a reachable height — not requiring bending or stretching.',
          'Put a stable chair near the front door for putting on/removing the prosthesis.',
        ],
      },
      {heading: 'Bathroom'},
      {
        bullets: [
          'A shower chair or bath seat removes the need to stand for extended periods.',
          'A grab rail near the toilet and in the shower can be fitted for under R200 at most hardware stores.',
          'Non-slip mat in the shower. Keep it clean — mould makes it slippery.',
        ],
      },
      {heading: 'Outside'},
      {
        bullets: [
          'Check the path from the gate to the front door for loose paving, steps, or uneven surfaces.',
          'Outdoor lighting matters — falls happen more at night and in low light.',
        ],
      },
      {
        notice:
          'Detailed fall prevention guidance for the person themselves is in the Fall Prevention section of the main app.',
      },
    ],
  },
];

// ─── Main component ───────────────────────────────────────────────────────────

export default function CaregiverScreen(): React.JSX.Element {
  const {t} = useTranslation();
  const navigation = useNavigation();
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const selected = selectedId !== null
    ? SECTIONS.find(s => s.id === selectedId) ?? null
    : null;

  if (selected !== null) {
    return (
      <DetailView
        section={selected}
        onBack={() => setSelectedId(null)}
      />
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
          accessibilityLabel="Back to main app"
          accessibilityRole="button">
          <Text style={styles.backText}>← Main app</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.heading}>{t('caregiver.title')}</Text>
      <Text style={styles.subtitle}>{t('caregiver.subtitle')}</Text>

      {SECTIONS.map(section => (
        <TouchableOpacity
          key={section.id}
          style={styles.card}
          onPress={() => setSelectedId(section.id)}
          accessibilityLabel={section.title}
          accessibilityRole="button">
          <Text style={styles.cardTitle}>{section.title}</Text>
          <Text style={styles.cardDesc}>{section.desc}</Text>
          <Text style={styles.cardArrow}>Read →</Text>
        </TouchableOpacity>
      ))}

      <View style={styles.notice}>
        <Text style={styles.noticeText}>
          If you or the person you are caring for needs urgent mental health support:{'\n'}
          SADAG {CRISIS.sadag.displayPhone} (free, 24/7)
        </Text>
      </View>
    </ScrollView>
  );
}

// ─── DetailView ───────────────────────────────────────────────────────────────

function DetailView({
  section,
  onBack,
}: {
  section: Section;
  onBack: () => void;
}) {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.detailContent}>
      <TouchableOpacity
        style={styles.backRow}
        onPress={onBack}
        accessibilityLabel="Back to caregiver home"
        accessibilityRole="button">
        <Text style={styles.backRowText}>← Back</Text>
      </TouchableOpacity>

      <Text style={styles.detailHeading}>{section.title}</Text>
      <View style={styles.divider} />

      {section.content.map((block, i) => {
        if (block.heading) {
          return (
            <Text key={i} style={styles.blockHeading}>{block.heading}</Text>
          );
        }
        if (block.text) {
          return (
            <Text key={i} style={styles.blockText}>{block.text}</Text>
          );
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

  // List view
  header: {marginBottom: 16},
  backButton: {paddingVertical: 8},
  backText: {fontSize: 15, color: COLORS.primary, fontWeight: '600'},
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
  notice: {
    backgroundColor: COLORS.primaryLight,
    borderRadius: 10,
    padding: 14,
    marginTop: 8,
  },
  noticeText: {fontSize: 13, color: COLORS.primary, lineHeight: 20},

  // Detail view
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
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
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
