import React, { useEffect, useRef, useState } from 'react';
import { Alert, FlatList, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Audio } from 'expo-av';
import { colors, radius, spacing } from '@/constants/theme';

// Provide a placeholder list; add your own local mp3s under assets/audio/music and wire them here.
// Example once you add a file: { id: 'bahay-kubo', title: 'Bahay Kubo', file: require('../assets/audio/music/bahay-kubo.mp3') }
const songs: { id: string; title: string; file?: any }[] = [
  { id: 'placeholder', title: 'Add your MP3s to assets/audio/music', file: undefined },
];

export default function MusicScreen() {
  const [currentId, setCurrentId] = useState<string | null>(null);
  const sound = useRef<Audio.Sound | null>(null);

  useEffect(() => {
    return () => {
      sound.current?.unloadAsync();
    };
  }, []);

  const play = async (id: string, file: any) => {
    if (!file) {
      Alert.alert('No audio', 'Place an MP3 in assets/audio/music and update the list in app/music.tsx');
      return;
    }
    setCurrentId(id);
    await sound.current?.unloadAsync();
    const { sound: s } = await Audio.Sound.createAsync(file);
    sound.current = s;
    await s.playAsync();
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>My Music</Text>
      <FlatList
        data={songs}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Text style={styles.trackTitle}>{item.title}</Text>
            <TouchableOpacity style={styles.playBtn} onPress={() => play(item.id, item.file)}>
              <Text style={{ color: '#fff', fontWeight: '700' }}>{currentId === item.id ? 'Replay' : 'Play'}</Text>
            </TouchableOpacity>
          </View>
        )}
        ItemSeparatorComponent={() => <View style={{ height: spacing.sm }} />}
        contentContainerStyle={{ padding: spacing.xl }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.sky, paddingTop: spacing.xl },
  title: { textAlign: 'center', fontSize: 32, fontWeight: '800', color: '#fff', marginBottom: spacing.lg },
  row: {
    backgroundColor: '#fff',
    marginHorizontal: spacing.xl,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.md,
    borderRadius: radius.lg,
  },
  trackTitle: { fontWeight: '700', color: colors.textDark },
  playBtn: { backgroundColor: colors.panelBlue, paddingHorizontal: spacing.lg, paddingVertical: spacing.sm, borderRadius: radius.pill },
});
