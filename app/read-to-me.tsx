import React from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { colors, spacing } from '@/constants/theme';

export default function ReadToMeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Read to Me</Text>
      <View style={styles.placeholder} />
      <Text style={styles.caption}>Coming soon: narrated stories (offline audio)</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.sky, paddingTop: spacing.xl, alignItems: 'center' },
  title: { fontSize: 32, fontWeight: '800', color: '#fff', marginBottom: spacing.lg },
  placeholder: { width: '85%', height: 260, backgroundColor: '#fff', borderRadius: 16 },
  caption: { marginTop: spacing.lg, color: '#173B4B', fontWeight: '600' },
});
