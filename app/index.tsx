import { Link, useRouter } from 'expo-router';
import React from 'react';
import { SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, spacing } from '@/constants/theme';

export default function HomeScreen() {
  const router = useRouter();
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.sky} />
      <View style={styles.grass} />

      <Text style={styles.title}>StoryTime</Text>
      <View style={styles.gradeBadge}>
        <Text style={styles.gradeText}>GRADE 1</Text>
      </View>

      <View style={styles.grid}>
        <MenuCard
          color={colors.panelYellow}
          title="Read to Me"
          onPress={() => router.push('/read-to-me')}
          icon={<Ionicons name="book-outline" size={40} color="#fff" />}
        />
        <MenuCard
          color={colors.panelPurple}
          title="Let Me Read"
          onPress={() => router.push('/let-me-read')}
          icon={<Ionicons name="volume-high-outline" size={40} color="#fff" />}
        />
        <MenuCard
          color={colors.panelBlue}
          title="My Music"
          onPress={() => router.push('/music')}
          icon={<Ionicons name="musical-notes-outline" size={40} color="#fff" />}
        />
        <MenuCard
          color={colors.panelRed}
          title="Settings"
          onPress={() => router.push('/settings')}
          icon={<Ionicons name="settings-outline" size={40} color="#fff" />}
        />
      </View>
    </SafeAreaView>
  );
}

function MenuCard({ title, onPress, color, icon }: { title: string; onPress: () => void; color: string; icon?: React.ReactNode }) {
  return (
    <TouchableOpacity style={[styles.card, { backgroundColor: color }]} onPress={onPress} activeOpacity={0.9}>
      <View style={styles.cardIcon}>{icon}</View>
      <Text style={styles.cardTitle}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.sky },
  sky: { position: 'absolute', top: 0, left: 0, right: 0, height: '70%', backgroundColor: colors.sky },
  grass: { position: 'absolute', bottom: 0, left: 0, right: 0, height: '30%', backgroundColor: colors.grass },
  title: {
    textAlign: 'center',
    marginTop: spacing.xl,
    fontSize: 36,
    fontWeight: '800',
    color: colors.textLight,
    textShadowColor: 'rgba(0,0,0,0.2)',
    textShadowOffset: { width: 0, height: 3 },
    textShadowRadius: 6,
  },
  gradeBadge: {
    alignSelf: 'center',
    backgroundColor: colors.panelYellow,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: radius.lg,
    marginTop: spacing.sm,
  },
  gradeText: { fontWeight: '800', color: colors.textDark },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.lg,
    justifyContent: 'center',
    padding: spacing.xl,
  },
  card: {
    width: '42%',
    aspectRatio: 1,
    borderRadius: radius.lg,
    padding: spacing.lg,
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 12,
    elevation: 4,
  },
  cardIcon: {
    width: 64,
    height: 64,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: radius.lg,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardTitle: { textAlign: 'center', fontWeight: '700', color: colors.textLight, fontSize: 18 },
});
