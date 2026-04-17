import React, {useState} from 'react';
import {View, Text, TouchableOpacity, StyleSheet, ActivityIndicator} from 'react-native';
import Video from 'react-native-video';

interface VideoPlayerProps {
  source: string;
  title?: string;
  audioLanguage?: string;
  availableLanguages?: string[];
  onLanguageChange?: (language: string) => void;
}

export default function VideoPlayer({
  source,
  title,
  audioLanguage = 'English',
  availableLanguages = ['English', 'isiZulu', 'isiXhosa', 'Afrikaans'],
  onLanguageChange,
}: VideoPlayerProps): React.JSX.Element {
  const [paused, setPaused] = useState(true);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  if (!source) {
    return (
      <View style={styles.container}>
        <View style={styles.videoSurface}>
          <Text style={styles.comingSoonIcon}>▶</Text>
          <Text style={styles.comingSoonText}>Video coming soon</Text>
        </View>
        {title && (
          <View style={styles.meta}>
            <Text style={styles.title}>{title}</Text>
          </View>
        )}
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.container}>
        <View style={styles.videoSurface}>
          <Text style={styles.comingSoonText}>Could not load video</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.videoSurface}>
        <Video
          source={{uri: source}}
          style={StyleSheet.absoluteFill}
          paused={paused}
          resizeMode="contain"
          onLoad={() => setLoading(false)}
          onError={() => { setLoading(false); setError(true); }}
        />

        {loading && <ActivityIndicator size="large" color="#FFFFFF" />}

        {!loading && (
          <TouchableOpacity
            style={styles.playOverlay}
            onPress={() => setPaused(p => !p)}
            accessibilityLabel={paused ? 'Play video' : 'Pause video'}
            accessibilityRole="button">
            {paused && <Text style={styles.playIcon}>▶</Text>}
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.meta}>
        {title && <Text style={styles.title}>{title}</Text>}

        {availableLanguages.length > 1 && (
          <View style={styles.languageRow}>
            <Text style={styles.languageLabel}>Audio: </Text>
            {availableLanguages.map(lang => (
              <TouchableOpacity
                key={lang}
                style={[styles.langButton, lang === audioLanguage && styles.langButtonActive]}
                onPress={() => onLanguageChange?.(lang)}
                accessibilityLabel={`Switch audio to ${lang}`}>
                <Text style={[styles.langText, lang === audioLanguage && styles.langTextActive]}>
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
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
  },
  playIcon: {
    fontSize: 48,
    color: '#FFFFFF',
    opacity: 0.9,
  },
  comingSoonIcon: {
    fontSize: 32,
    color: '#333',
    marginBottom: 8,
  },
  comingSoonText: {
    fontSize: 14,
    color: '#555',
    fontStyle: 'italic',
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
