import React, {useState, useEffect} from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';

interface AudioPlayerProps {
  /** Local file URI (bundled asset or downloaded for offline use). */
  source: string;
  title?: string;
  language?: string;
}

/**
 * Offline Audio Player
 *
 * Plays locally cached audio files (voice memos, narration tracks).
 * All audio content is pre-downloaded during onboarding for offline use.
 *
 * Uses react-native-track-player for background-capable audio.
 * Touch targets are min 48dp for one-handed operation (Principle 12).
 *
 * TODO: Wire up react-native-track-player in the actual implementation.
 * This component currently provides the UI shell and interface contract.
 */
export default function AudioPlayer({
  source,
  title,
  language,
}: AudioPlayerProps): React.JSX.Element {
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);

  function formatTime(seconds: number): string {
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${s.toString().padStart(2, '0')}`;
  }

  function togglePlay() {
    // TODO: integrate react-native-track-player
    setPlaying(p => !p);
  }

  return (
    <View style={styles.container}>
      {title && <Text style={styles.title}>{title}</Text>}
      {language && <Text style={styles.language}>{language}</Text>}

      {/* Progress bar */}
      <View style={styles.progressBar}>
        <View
          style={[
            styles.progressFill,
            {width: duration > 0 ? `${(progress / duration) * 100}%` : '0%'},
          ]}
        />
      </View>

      <View style={styles.controls}>
        <Text style={styles.time}>{formatTime(progress)}</Text>

        <TouchableOpacity
          style={styles.playButton}
          onPress={togglePlay}
          accessibilityLabel={playing ? 'Pause audio' : 'Play audio'}
          accessibilityRole="button">
          <Text style={styles.playIcon}>{playing ? '⏸' : '▶'}</Text>
        </TouchableOpacity>

        <Text style={styles.time}>{formatTime(duration)}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    padding: 16,
    marginVertical: 8,
  },
  title: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 2,
  },
  language: {
    fontSize: 12,
    color: '#888',
    marginBottom: 12,
  },
  progressBar: {
    height: 4,
    backgroundColor: '#DDD',
    borderRadius: 2,
    marginBottom: 12,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#2C3E8C',
    borderRadius: 2,
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  playButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#2C3E8C',
    justifyContent: 'center',
    alignItems: 'center',
  },
  playIcon: {
    fontSize: 20,
    color: '#FFFFFF',
  },
  time: {
    fontSize: 13,
    color: '#666',
    minWidth: 36,
    textAlign: 'center',
  },
});
