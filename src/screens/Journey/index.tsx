import React, {useState} from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import {useTranslation} from 'react-i18next';
import {COLORS} from '../../constants/colors';
import {JOURNEY_MOMENTS, JourneyMoment, ContentBlock} from './content';

/**
 * Journey Section
 *
 * Real amputees tell their story across nine moments from pre-amputation
 * to years later. Three formats: video, voice memo, written piece.
 *
 * The app curates and sequences — it does not instruct or interpret.
 * Story first. No clinical guidance. Safety review only.
 *
 * State machine: selectedId null → list view, number → detail view.
 * No navigation changes — keeps the tab bar always accessible.
 */

export default function JourneyScreen(): React.JSX.Element {
  const {t} = useTranslation();
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const selected = selectedId !== null
    ? JOURNEY_MOMENTS.find(m => m.id === selectedId) ?? null
    : null;

  if (selected !== null) {
    return <StoryDetailView moment={selected} onBack={() => setSelectedId(null)} t={t} />;
  }

  return (
    <ScrollView style={s.container} contentContainerStyle={s.content}>
      <Text style={s.heading}>{t('journey.title')}</Text>
      <Text style={s.subtitle}>{t('journey.subtitle')}</Text>

      {JOURNEY_MOMENTS.map(moment => (
        <MomentCard
          key={moment.id}
          moment={moment}
          title={t(`journey.moments.${moment.id}`)}
          onPress={() => moment.story ? setSelectedId(moment.id) : null}
        />
      ))}
    </ScrollView>
  );
}

// ─── MomentCard ───────────────────────────────────────────────────────────────

function MomentCard({
  moment,
  title,
  onPress,
}: {
  moment: JourneyMoment;
  title: string;
  onPress: () => void;
}) {
  const hasStory = !!moment.story;

  return (
    <TouchableOpacity
      style={[s.card, !hasStory && s.cardMuted]}
      onPress={hasStory ? onPress : undefined}
      activeOpacity={hasStory ? 0.7 : 1}
      accessibilityLabel={`Moment ${moment.id}: ${title}${hasStory ? ' — tap to read' : ' — coming soon'}`}
      accessibilityRole={hasStory ? 'button' : 'text'}>
      <View style={[s.numberCircle, !hasStory && s.numberCircleMuted]}>
        <Text style={s.numberText}>{moment.id}</Text>
      </View>
      <View style={s.cardBody}>
        <Text style={[s.cardTitle, !hasStory && s.cardTitleMuted]}>{title}</Text>
        <Text style={s.cardTagline} numberOfLines={2}>{moment.tagline}</Text>
        {hasStory ? (
          <View style={s.badge}>
            <Text style={s.badgeText}>Read story →</Text>
          </View>
        ) : (
          <View style={s.badgeMuted}>
            <Text style={s.badgeMutedText}>
              {moment.comingSoonFormat ?? 'Coming soon'}
            </Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
}

// ─── StoryDetailView ──────────────────────────────────────────────────────────

function StoryDetailView({
  moment,
  onBack,
  t,
}: {
  moment: JourneyMoment;
  onBack: () => void;
  t: (key: string) => string;
}) {
  const {story} = moment;
  if (!story) return null;

  return (
    <ScrollView style={s.container} contentContainerStyle={s.detailContent}>
      {/* Back */}
      <TouchableOpacity
        onPress={onBack}
        style={s.backBtn}
        accessibilityLabel="Back to journey list"
        accessibilityRole="button">
        <Text style={s.backBtnText}>← {t('common.back')}</Text>
      </TouchableOpacity>

      {/* Moment label */}
      <Text style={s.momentLabel}>
        Moment {moment.id} — {t(`journey.moments.${moment.id}`)}
      </Text>

      {/* Headline */}
      <Text style={s.storyHeadline}>"{story.headline}"</Text>

      {/* Contributor */}
      <Text style={s.contributor}>{story.contributor}</Text>

      {/* Divider */}
      <View style={s.divider} />

      {/* Content blocks */}
      {story.content.map((block, i) => (
        <ContentBlockView key={i} block={block} />
      ))}

      {/* Bottom attribution */}
      <View style={s.attributionBox}>
        <Text style={s.attributionText}>
          A real person's story. Names may be changed at contributor's request.
          Dialect and phrasing preserved as written.
        </Text>
      </View>
    </ScrollView>
  );
}

function ContentBlockView({block}: {block: ContentBlock}) {
  if (block.heading) {
    return <Text style={s.blockHeading}>{block.heading}</Text>;
  }
  if (block.text) {
    return <Text style={s.blockText}>{block.text}</Text>;
  }
  return null;
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const s = StyleSheet.create({
  container: {flex: 1, backgroundColor: COLORS.bg},
  content: {padding: 20, paddingBottom: 100},
  detailContent: {padding: 20, paddingBottom: 80},

  // List view
  heading: {fontSize: 28, fontWeight: '700', color: COLORS.text, marginBottom: 6},
  subtitle: {fontSize: 15, color: COLORS.textMuted, marginBottom: 24, lineHeight: 22},

  card: {
    flexDirection: 'row',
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
  cardMuted: {
    opacity: 0.6,
  },
  numberCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
    flexShrink: 0,
  },
  numberCircleMuted: {
    backgroundColor: COLORS.textDisabled,
  },
  numberText: {color: COLORS.textWhite, fontSize: 18, fontWeight: '700'},
  cardBody: {flex: 1},
  cardTitle: {fontSize: 16, fontWeight: '600', color: COLORS.text, marginBottom: 4},
  cardTitleMuted: {color: COLORS.textMuted},
  cardTagline: {fontSize: 13, color: COLORS.textFaint, lineHeight: 18, marginBottom: 8},
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.primaryLight,
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  badgeText: {fontSize: 12, color: COLORS.primary, fontWeight: '600'},
  badgeMuted: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.borderLight,
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  badgeMutedText: {fontSize: 12, color: COLORS.textDisabled, fontWeight: '600'},

  // Detail view
  backBtn: {marginBottom: 16},
  backBtnText: {fontSize: 15, color: COLORS.primary, fontWeight: '600'},
  momentLabel: {
    fontSize: 12,
    color: COLORS.textPlaceholder,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 8,
  },
  storyHeadline: {
    fontSize: 26,
    fontWeight: '700',
    color: COLORS.text,
    lineHeight: 33,
    marginBottom: 8,
  },
  contributor: {
    fontSize: 13,
    color: COLORS.textMuted,
    fontStyle: 'italic',
    marginBottom: 20,
    lineHeight: 18,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginBottom: 20,
  },
  blockHeading: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.text,
    marginTop: 8,
    marginBottom: 8,
  },
  blockText: {
    fontSize: 16,
    color: COLORS.textSecondary,
    lineHeight: 26,
    marginBottom: 16,
  },
  attributionBox: {
    backgroundColor: COLORS.primaryLight,
    borderRadius: 10,
    padding: 14,
    marginTop: 8,
  },
  attributionText: {
    fontSize: 12,
    color: COLORS.textMuted,
    lineHeight: 18,
    fontStyle: 'italic',
  },
});
