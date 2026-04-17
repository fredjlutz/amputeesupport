import React, {useEffect, useState} from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import TrackPlayer, {
  Capability,
  State,
  usePlaybackState,
  useProgress,
} from 'react-native-track-player';

let _playerSetup = false;

async function ensurePlayer(): Promise<void> {
  if (_playerSetup) return;
  await TrackPlayer.setupPlayer({autoHandleInterruptions: true});
  await TrackPlayer.updateOptions({
    capabilities: [Capability.Play, Capability.Pause, Capability.Stop],
    compactCapabilities: [Capability.Play, Capability.Pause],
  });
  _playerSetup = true;
}

interface AudioPlayerProps {
  source: string;
  title?: string;
  language?: string;
}

export default function AudioPlayer({source, title, language}: AudioPlayerProps): React.JSX.Element {
  const playbackState = usePlaybackState();
  const {position, duration} = useProgress();
  const [loaded, setLoaded] = useState(false);

  const isPlaying = playbackState.state === State.Playing;

  useEffect(() => {
    if (!source) return;
    let cancelled = false;
    ensurePlayer()
      .then(() => TrackPlayer.reset())
      .then(() => TrackPlayer.add({id: 'audio', url: source, title: title ?? 'Audio'}))
      .then(() => { if (!cancelled) setLoaded(true); })
      .catch(err => console.warn('[AudioPlayer]', err));
    return () => {
      cancelled = true;
      TrackPlayer.reset().catch(() => {});
    };
  }, [source, title]);

  async function togglePlay() {
    if (!loaded) return;
    if (isPlaying) {
      await TrackPlayer.pause();
    } else {
      await TrackPlayer.play();
    }
  }

  function formatTime(s: number): string {
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60);
    return `${m}:${sec.toString().padStart(2, '0')}`;
  }

  if (!source) {
    return (
      <View style={styles.container}>
        {title && <Text style={styles.title}>{title}</Text>}
        <View style={styles.comingSoon}>
          <Text style={styles.comingSoonText}>🎙 Audio coming soon</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {title && <Text style={styles.title}>{title}</Text>}
      {language && <Text style={styles.language}>{language}</Text>}

      <View style={styles.progressBar}>
        <View
          style={[
            styles.progressFill,
            {width: duration > 0 ? `${(position / duration) * 100}%` : '0%'},
          ]}
        />
      </View>

      <View style={styles.controls}>
        <Text style={styles.time}>{formatTime(position)}</Text>
        <TouchableOpacity
          style={[styles.playButton, !loaded && styles.playButtonDisabled]}
          onPress={togglePlay}
          accessibilityLabel={isPlaying ? 'Pause audio' : 'Play audio'}
          accessibilityRole="button"
          disabled={!loaded}>
          <Text style={styles.playIcon}>{isPlaying ? '⏸' : '▶'}</Text>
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
  playButtonDisabled: {
    opacity: 0.5,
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
  comingSoon: {
    paddingVertical: 16,
    alignItems: 'center',
  },
  comingSoonText: {
    fontSize: 14,
    color: '#888',
    fontStyle: 'italic',
  },
});
