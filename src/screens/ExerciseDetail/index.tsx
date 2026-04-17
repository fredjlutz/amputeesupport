import React from 'react';
import {ScrollView, Text, View, StyleSheet} from 'react-native';
import type {RouteProp} from '@react-navigation/native';
import VideoPlayer from '../../components/VideoPlayer';
import {COLORS} from '../../constants/colors';
import type {RootStackParamList} from '../../navigation/AppNavigator';

interface Props {
  route: RouteProp<RootStackParamList, 'ExerciseDetail'>;
}

export default function ExerciseDetailScreen({route}: Props): React.JSX.Element {
  const {title, why, durationMinutes, videoSource} = route.params;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.heading}>{title}</Text>
        <View style={styles.durationBadge}>
          <Text style={styles.durationText}>{durationMinutes} min</Text>
        </View>
      </View>

      <VideoPlayer
        source={videoSource ?? ''}
        title={`${title} demonstration`}
        availableLanguages={['English', 'isiZulu', 'isiXhosa', 'Afrikaans']}
      />

      <View style={styles.section}>
        <Text style={styles.sectionHeading}>Why this exercise</Text>
        <Text style={styles.body}>{why}</Text>
      </View>

      <View style={styles.clinicalNote}>
        <Text style={styles.clinicalNoteText}>
          Content reviewed by a registered South African physiotherapist.
          Follow your own health team's guidance where it differs.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: COLORS.bg},
  content: {padding: 20, paddingBottom: 80},
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 16,
    gap: 12,
  },
  heading: {
    flex: 1,
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.text,
  },
  durationBadge: {
    backgroundColor: COLORS.primaryLight,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 5,
    flexShrink: 0,
  },
  durationText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.primary,
  },
  section: {
    marginTop: 20,
    marginBottom: 16,
  },
  sectionHeading: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 8,
  },
  body: {
    fontSize: 15,
    color: COLORS.textSecondary,
    lineHeight: 24,
  },
  clinicalNote: {
    backgroundColor: COLORS.primaryLight,
    borderRadius: 10,
    padding: 14,
    marginTop: 8,
  },
  clinicalNoteText: {
    fontSize: 13,
    color: COLORS.primary,
    lineHeight: 20,
    fontStyle: 'italic',
  },
});
