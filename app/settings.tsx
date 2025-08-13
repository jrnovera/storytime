import React, { useEffect, useState } from 'react';
import { SafeAreaView, StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { colors, radius, spacing } from '@/constants/theme';
import { useRouter } from 'expo-router';

const SOUND_KEY = 'settings.soundEnabled';

export default function SettingsScreen() {
  const [soundEnabled, setSoundEnabled] = useState(true);
  const router = useRouter();

  useEffect(() => {
    (async () => {
      const raw = await AsyncStorage.getItem(SOUND_KEY);
      if (raw !== null) setSoundEnabled(raw === 'true');
    })();
  }, []);

  const toggle = async () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    await AsyncStorage.setItem(SOUND_KEY, String(next));
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Settings</Text>
      <View style={styles.row}>
        <Text style={styles.rowLabel}>Sound</Text>
        <Switch value={soundEnabled} onValueChange={toggle} thumbColor="#fff" trackColor={{ true: colors.grass, false: '#ccc' }} />
      </View>

      <TouchableOpacity style={[styles.row, styles.homeRow]} onPress={() => router.back()}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
          <Ionicons name="home" size={22} color={colors.panelRed} />
          <Text style={styles.rowLabel}>Home</Text>
        </View>
        <Ionicons name="chevron-forward" size={20} color={colors.gray} />
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.sky, paddingTop: spacing.xl },
  title: { textAlign: 'center', fontSize: 32, fontWeight: '800', color: '#fff', marginBottom: spacing.lg },
  row: {
    backgroundColor: '#fff',
    marginHorizontal: spacing.xl,
    padding: spacing.lg,
    borderRadius: radius.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  rowLabel: { fontWeight: '700', color: colors.textDark },
  homeRow: { marginTop: spacing.lg },
});
