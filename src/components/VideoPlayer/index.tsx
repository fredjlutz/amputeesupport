import React, {useState} from 'react';
import {View, Text, TouchableOpacity, StyleSheet, ActivityIndicator} from 'react-native';

interface VideoPlayerProps {
  /** Local file URI (bundled asset or downloaded for offline use). */
  source: string;
  title?: string;
  /** Language of the audio track currently loaded. */
  audioLanguage?: string;
  /** Available language audio tracks for this video. Same video, different audio. */
  availableLanguages?: string[];
  onLanguageChange?: (language: string) => void;
}

/**
 * Offline Video Player
 *
 * Plays locally cached video files with swappable language audio tracks.
 * Per the content strategy: same video, different dubbed audio tracks for each language.
 * All video content is pre-downloaded during onboarding for offline use.
 *
 * Uses react-native-video for playback.
 * Touch targets min 48dp (Principle 12 — one-handed operation).
 * Aggressively compressed media for low-storage devices (Principle 15).
 *
 * TODO: Wire up react-native-video in the actual implementation.
 * This component provides the UI shell and interface contract.
 */
export default function VideoPlayer({
  source,
  title,
  audioLanguage = 'English',
  availableLanguages = ['English', 'isiZulu', 'isiXhosa', 'Afrikaans'],
  onLanguageChange,
}: VideoPlayerProps): React.JSX.Element {
  const [playing, setPlaying] = useState(false);
  const [loading, setLoading] = useState(false);

  function togglePlay() {
    // TODO: integrate react-native-video
    setPlaying(p => !p);
  }

  return (
    <View style={styles.container}>
      {/* Video surface */}
      <View style={styles.videoSurface}>
        {loading && <ActivityIndicator size="large" color="#FFFFFF" />}
        {!loading && (
          <TouchableOpacity
            style={styles.playOverlay}
            onPress={togglePlay}
            accessibilityLabel={playing ? 'Pause video' : 'Play video'}
            accessibilityRole="button">
            {!playing && <Text style={styles.playIcon}>▶</Text>}
          </TouchableOpacity>
        )}
      </View>

      {/* Meta */}
      <View style={styles.meta}>
        {title && <Text style={styles.title}>{title}</Text>}

        {/* Language switcher */}
        {availableLanguages.length > 1 && (
          <View style={styles.languageRow}>
            <Text style={styles.languageLabel}>Audio: </Text>
            {availableLanguages.map(lang => (
              <TouchableOpacity
                key={lang}
                style={[
                  styles.langButton,
                  lang === audioLanguage && styles.langButtonActive,
                ]}
                onPress={() => onLanguageChange?.(lang)}
                accessibilityLabel={`Switch audio to ${lang}`}>
                <Text
                  style={[
                    styles.langText,
                    lang === audioLanguage && styles.langTextActive,
                  ]}>
                  {lang}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 12,
    overflow: 'hidden',
    marginVertical: 8,
    backgroundColor: '#000',
  },
  videoSurface: {
    width: '100%',
    aspectRatio: 16 / 9,
    backgroundColor: '#111',
    justifyContent: 'center',
    alignItems: 'center',
  },
  playOverlay: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  playIcon: {
    fontSize: 48,
    color: '#FFFFFF',
    opacity: 0.9,
  },
  meta: {
    backgroundColor: '#1A1A1A',
    padding: 12,
  },
  title: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  languageRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 6,
  },
  languageLabel: {
    fontSize: 12,
    color: '#AAA',
  },
  langButton: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
    backgroundColor: '#333',
  },
  langButtonActive: {
    backgroundColor: '#2C3E8C',
  },
  langText: {
    fontSize: 12,
    color: '#CCC',
  },
  langTextActive: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
});
