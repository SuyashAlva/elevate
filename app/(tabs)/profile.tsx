import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { colors } from '../../src/theme/colors';
import { useUserStore } from '../../src/store/useUserStore';
import { useHabitStore } from '../../src/store/useHabitStore';
import { useTaskStore } from '../../src/store/useTaskStore';
import { useJournalStore } from '../../src/store/useJournalStore';
import { useGoalStore } from '../../src/store/useGoalStore';
import { GlassCard } from '../../src/components/ui/GlassCard';
import { ProgressRing } from '../../src/components/ui/ProgressRing';
import { calculateLevel } from '../../src/types';
import { clearAllData } from '../../src/utils/storage';

export default function ProfileScreen() {
  const router = useRouter();
  const { profile, streak, totalXP, unlockedAchievements, resetProfile } = useUserStore();
  const { habits } = useHabitStore();
  const { totalCompleted } = useTaskStore();
  const { entries } = useJournalStore();
  const { goals } = useGoalStore();
  const level = calculateLevel(totalXP);

  const handleReset = () => {
    Alert.alert(
      'Reset All Data',
      'This will permanently delete all your progress. Are you sure?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: async () => {
            await clearAllData();
            resetProfile();
            router.replace('/');
          },
        },
      ]
    );
  };

  const menuItems = [
    { icon: '📖', title: 'Journal', desc: `${entries.length} entries`, route: '/(tabs)/journal' },
    { icon: '🎯', title: 'Goals', desc: `${goals.length} goals`, route: '/(tabs)/goals' },
    { icon: '📊', title: 'Analytics', desc: 'View your stats', route: '/(tabs)/analytics' },
    { icon: '🤖', title: 'AI Coach', desc: 'Get guidance', route: '/(tabs)/coach' },
    { icon: '📈', title: 'Life Stock', desc: 'Growth portfolio', route: '/(tabs)/stock' },
    { icon: '⭐', title: 'Levels & Achievements', desc: `${unlockedAchievements.length} unlocked`, route: '/(tabs)/levels' },
    { icon: '💡', title: 'Motivation', desc: 'Quotes & tips', route: '/(tabs)/motivation' },
  ];

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        {/* Profile Header */}
        <Animated.View entering={FadeInDown.delay(100).duration(500)}>
          <GlassCard style={styles.profileCard}>
            <LinearGradient
              colors={['rgba(255,179,71,0.1)', 'rgba(255,214,153,0.03)']}
              style={StyleSheet.absoluteFill}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            />
            <View style={styles.avatarContainer}>
              <LinearGradient colors={colors.gradient.primary} style={styles.avatar}>
                <Text style={styles.avatarText}>
                  {profile?.name ? profile.name[0].toUpperCase() : '?'}
                </Text>
              </LinearGradient>
            </View>
            <Text style={styles.profileName}>{profile?.name || 'User'}</Text>
            <Text style={styles.profileLevel}>Level {level.level} • {level.title}</Text>

            <View style={styles.profileStats}>
              <View style={styles.profileStat}>
                <Text style={styles.profileStatValue}>{streak}</Text>
                <Text style={styles.profileStatLabel}>Streak</Text>
              </View>
              <View style={styles.profileStatDivider} />
              <View style={styles.profileStat}>
                <Text style={styles.profileStatValue}>{totalXP}</Text>
                <Text style={styles.profileStatLabel}>XP</Text>
              </View>
              <View style={styles.profileStatDivider} />
              <View style={styles.profileStat}>
                <Text style={styles.profileStatValue}>{totalCompleted}</Text>
                <Text style={styles.profileStatLabel}>Tasks</Text>
              </View>
              <View style={styles.profileStatDivider} />
              <View style={styles.profileStat}>
                <Text style={styles.profileStatValue}>{habits.length}</Text>
                <Text style={styles.profileStatLabel}>Habits</Text>
              </View>
            </View>
          </GlassCard>
        </Animated.View>

        {/* Level Progress */}
        <Animated.View entering={FadeInDown.delay(200).duration(500)}>
          <GlassCard style={styles.levelProgressCard}>
            <View style={styles.levelRow}>
              <ProgressRing
                progress={level.currentXP / level.requiredXP}
                size={64}
                strokeWidth={6}
                color={colors.primary}
              >
                <Text style={styles.levelSmall}>{level.level}</Text>
              </ProgressRing>
              <View style={styles.levelInfo}>
                <Text style={styles.levelTitle}>{level.title}</Text>
                <Text style={styles.levelXP}>{level.currentXP} / {level.requiredXP} XP to Level {level.level + 1}</Text>
                <View style={styles.levelBarBg}>
                  <LinearGradient
                    colors={colors.gradient.primary}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={[styles.levelBarFill, { width: `${(level.currentXP / level.requiredXP) * 100}%` }]}
                  />
                </View>
              </View>
            </View>
          </GlassCard>
        </Animated.View>

        {/* Menu */}
        <Animated.View entering={FadeInDown.delay(300).duration(500)}>
          <Text style={styles.sectionTitle}>Menu</Text>
          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.menuItem}
              onPress={() => router.push(item.route as any)}
              activeOpacity={0.7}
            >
              <View style={styles.menuIcon}>
                <Text style={{ fontSize: 22 }}>{item.icon}</Text>
              </View>
              <View style={styles.menuInfo}>
                <Text style={styles.menuTitle}>{item.title}</Text>
                <Text style={styles.menuDesc}>{item.desc}</Text>
              </View>
              <Text style={styles.menuArrow}>›</Text>
            </TouchableOpacity>
          ))}
        </Animated.View>

        {/* Settings */}
        <Animated.View entering={FadeInDown.delay(400).duration(500)}>
          <Text style={[styles.sectionTitle, { marginTop: 24 }]}>Settings</Text>
          <TouchableOpacity style={[styles.menuItem, { borderColor: colors.error }]} onPress={handleReset}>
            <View style={[styles.menuIcon, { backgroundColor: colors.errorSoft }]}>
              <Text style={{ fontSize: 22 }}>🗑️</Text>
            </View>
            <View style={styles.menuInfo}>
              <Text style={[styles.menuTitle, { color: colors.error }]}>Reset All Data</Text>
              <Text style={styles.menuDesc}>Delete all progress and start fresh</Text>
            </View>
          </TouchableOpacity>
        </Animated.View>

        {/* App Info */}
        <View style={styles.appInfo}>
          <Text style={styles.appName}>Cupi Reset v1.0.0</Text>
          <Text style={styles.appDesc}>Level Up Your Life</Text>
          <Text style={styles.appDesc}>Made with ❤️</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  scroll: { paddingHorizontal: 20, paddingBottom: 40 },
  profileCard: { padding: 28, alignItems: 'center', marginTop: 8, marginBottom: 16, overflow: 'hidden' },
  avatarContainer: { marginBottom: 12 },
  avatar: {
    width: 80, height: 80, borderRadius: 40,
    alignItems: 'center', justifyContent: 'center',
  },
  avatarText: { fontSize: 36, fontWeight: '800', color: '#000' },
  profileName: { fontSize: 24, fontWeight: '800', color: colors.text },
  profileLevel: { fontSize: 14, color: colors.primary, fontWeight: '600', marginTop: 4 },
  profileStats: { flexDirection: 'row', marginTop: 20, gap: 0 },
  profileStat: { flex: 1, alignItems: 'center' },
  profileStatValue: { fontSize: 20, fontWeight: '800', color: colors.text },
  profileStatLabel: { fontSize: 11, color: colors.textSecondary, marginTop: 2 },
  profileStatDivider: { width: 1, backgroundColor: colors.glassBorder },
  levelProgressCard: { padding: 18, marginBottom: 24 },
  levelRow: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  levelInfo: { flex: 1 },
  levelSmall: { fontSize: 18, fontWeight: '800', color: colors.primary },
  levelTitle: { fontSize: 17, fontWeight: '700', color: colors.text },
  levelXP: { fontSize: 12, color: colors.textSecondary, marginTop: 2, marginBottom: 8 },
  levelBarBg: { height: 6, backgroundColor: colors.cardBorder, borderRadius: 3, overflow: 'hidden' },
  levelBarFill: { height: '100%', borderRadius: 3 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: colors.text, marginBottom: 12 },
  menuItem: {
    flexDirection: 'row', alignItems: 'center', gap: 14, padding: 14,
    backgroundColor: colors.card, borderRadius: 14, borderWidth: 1, borderColor: colors.cardBorder, marginBottom: 8,
  },
  menuIcon: {
    width: 44, height: 44, borderRadius: 12, backgroundColor: colors.glass,
    alignItems: 'center', justifyContent: 'center',
  },
  menuInfo: { flex: 1 },
  menuTitle: { fontSize: 15, fontWeight: '600', color: colors.text },
  menuDesc: { fontSize: 12, color: colors.textSecondary, marginTop: 1 },
  menuArrow: { fontSize: 24, color: colors.textMuted },
  appInfo: { alignItems: 'center', marginTop: 32, gap: 4 },
  appName: { fontSize: 14, fontWeight: '600', color: colors.textMuted },
  appDesc: { fontSize: 12, color: colors.textTertiary },
});
