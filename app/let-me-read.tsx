import React, { useEffect, useMemo, useState } from 'react';
import { SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors, radius, spacing } from '@/constants/theme';
import storiesData from '@/assets/data/stories.json';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

interface StoryItem { id: string; title: string; locked?: boolean; cover?: string }

const PROGRESS_KEY = 'letMeRead.progress'; // { [id]: 'not-started' | 'watching' | 'finished' }

export default function LetMeReadScreen() {
  const [index, setIndex] = useState(0);
  const [progress, setProgress] = useState<Record<string, 'not-started' | 'watching' | 'finished'>>({});
  const router = useRouter();

  const items = useMemo(() => storiesData as StoryItem[], []);

  useEffect(() => {
    (async () => {
      const raw = await AsyncStorage.getItem(PROGRESS_KEY);
      if (raw) setProgress(JSON.parse(raw));
    })();
  }, []);

  const current = items[index];
  const isLocked = current.locked && progress[current.id] !== 'finished';

  const saveProgress = async (id: string, state: 'not-started' | 'watching' | 'finished') => {
    const next = { ...progress, [id]: state };
    setProgress(next);
    await AsyncStorage.setItem(PROGRESS_KEY, JSON.stringify(next));
  };

  const mockWatchVideo = async () => {
    // Simulate watching a short video; replace with real player if needed.
    await saveProgress(current.id, 'watching');
    setTimeout(() => {
      saveProgress(current.id, 'finished');
    }, 2500); // 2.5s mock
  };

  const goLeft = () => setIndex((i) => Math.max(0, i - 1));
  const goRight = () => setIndex((i) => Math.min(items.length - 1, i + 1));

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Let Me Read</Text>

      <View style={styles.carouselRow}>
        <TouchableOpacity onPress={goLeft} disabled={index === 0} style={[styles.arrowBtn, index === 0 && styles.arrowDisabled]}>
          <Ionicons name="chevron-back" size={28} color="#fff" />
        </TouchableOpacity>

        <View style={styles.cardFrame}>
          <View style={styles.cover} />
          {isLocked && (
            <View style={styles.lockWrap}>
              <View style={styles.lockBody} />
            </View>
          )}
        </View>
        <TouchableOpacity onPress={goRight} disabled={index === items.length - 1} style={[styles.arrowBtn, index === items.length - 1 && styles.arrowDisabled]}>
          <Ionicons name="chevron-forward" size={28} color="#fff" />
        </TouchableOpacity>
      </View>

      <View style={styles.captionWrap}>
        <Text style={styles.caption}>{current.title}</Text>
      </View>

      <View style={{ height: spacing.lg }} />
      {isLocked ? (
        <TouchableOpacity style={[styles.cta, { backgroundColor: colors.panelYellow }]} onPress={mockWatchVideo}>
          <Text style={styles.ctaText}>Watch video to unlock</Text>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity style={[styles.cta, { backgroundColor: colors.panelBlue }]} onPress={() => {}}>
          <Text style={styles.ctaText}>Read</Text>
        </TouchableOpacity>
      )}

      <TouchableOpacity style={styles.homeBtn} onPress={() => router.back()}>
        <Ionicons name="home" size={18} color="#fff" />
        <Text style={styles.homeBtnText}>Home</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.sky, paddingTop: spacing.xl, alignItems: 'center' },
  title: { fontSize: 32, fontWeight: '800', color: '#fff', marginBottom: spacing.lg },
  carouselRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  arrowBtn: {
    width: 40,
    height: 40,
    borderRadius: radius.pill,
    backgroundColor: colors.panelYellow,
    alignItems: 'center',
    justifyContent: 'center',
  },
  arrowDisabled: { opacity: 0.4 },
  cardFrame: {
    width: 280,
    height: 200,
    borderRadius: radius.lg,
    borderWidth: 8,
    borderColor: colors.panelYellow,
    backgroundColor: '#fff',
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cover: { width: '100%', height: '100%', backgroundColor: '#f4f4f4' },
  lockWrap: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.15)',
  },
  lockBody: { width: 100, height: 100, backgroundColor: colors.panelYellow, borderRadius: radius.md },
  captionWrap: {
    marginTop: spacing.md,
    backgroundColor: '#5F747A',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.sm,
    borderRadius: radius.lg,
  },
  caption: { color: '#fff', fontWeight: '800' },
  cta: { paddingHorizontal: spacing.xl, paddingVertical: spacing.sm, borderRadius: radius.pill },
  ctaText: { color: '#fff', fontWeight: '800' },
  homeBtn: { position: 'absolute', right: spacing.xl, bottom: spacing.xl, backgroundColor: colors.panelRed, paddingHorizontal: spacing.lg, paddingVertical: spacing.sm, borderRadius: radius.pill, flexDirection: 'row', alignItems: 'center', gap: 6 },
  homeBtnText: { color: '#fff', fontWeight: '800' },
});
