import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { colors } from '../../src/theme/colors';
import { useUserStore } from '../../src/store/useUserStore';
import { GlassCard } from '../../src/components/ui/GlassCard';
import { ProgressRing } from '../../src/components/ui/ProgressRing';
import { Badge } from '../../src/components/ui/Badge';
import { calculateLevel } from '../../src/types';
import { achievements } from '../../src/data/achievements';

export default function LevelsScreen() {
  const { totalXP, unlockedAchievements } = useUserStore();
  const level = calculateLevel(totalXP);
  const progress = level.currentXP / level.requiredXP;

  const unlockedList = achievements.filter(a => unlockedAchievements.includes(a.id));
  const lockedList = achievements.filter(a => !unlockedAchievements.includes(a.id));

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        <Animated.View entering={FadeInDown.delay(100).duration(500)}>
          <Text style={styles.title}>Leveling</Text>
          <Text style={styles.subtitle}>Your RPG progression</Text>
        </Animated.View>

        {/* Level Card */}
        <Animated.View entering={FadeInDown.delay(200).duration(500)}>
          <GlassCard style={styles.levelCard}>
            <LinearGradient
              colors={['rgba(255,179,71,0.1)', 'rgba(255,214,153,0.03)']}
              style={StyleSheet.absoluteFill}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            />
            <ProgressRing progress={progress} size={160} strokeWidth={14} color={colors.primary}>
              <Text style={styles.levelNumber}>{level.level}</Text>
              <Text style={styles.levelLabel}>LEVEL</Text>
            </ProgressRing>
            <Text style={styles.levelTitle}>{level.title}</Text>
            <Text style={styles.xpText}>{level.currentXP} / {level.requiredXP} XP to next level</Text>
            <View style={styles.totalXP}>
              <Text style={styles.totalXPText}>⚡ {totalXP} Total XP</Text>
            </View>
          </GlassCard>
        </Animated.View>

        {/* Level Roadmap */}
        <Animated.View entering={FadeInDown.delay(300).duration(500)}>
          <Text style={styles.sectionTitle}>Level Roadmap</Text>
          <GlassCard style={styles.roadmapCard}>
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(lvl => {
              const titles: Record<number, string> = {
                1: 'Beginner', 2: 'Apprentice', 3: 'Explorer', 4: 'Achiever', 5: 'Warrior',
                6: 'Champion', 7: 'Master', 8: 'Legend', 9: 'Mythic', 10: 'Transcendent',
              };
              const isUnlocked = level.level >= lvl;
              const isCurrent = level.level === lvl;
              return (
                <View key={lvl} style={styles.roadmapItem}>
                  <View style={[styles.roadmapDot, isUnlocked && styles.roadmapDotUnlocked, isCurrent && styles.roadmapDotCurrent]}>
                    <Text style={styles.roadmapDotText}>{isUnlocked ? '✓' : lvl}</Text>
                  </View>
                  <View style={styles.roadmapInfo}>
                    <Text style={[styles.roadmapTitle, isUnlocked && { color: colors.text }]}>{titles[lvl]}</Text>
                    <Text style={styles.roadmapXP}>{(lvl - 1) * 500} XP</Text>
                  </View>
                  {isCurrent && (
                    <View style={styles.currentBadge}>
                      <Text style={styles.currentBadgeText}>YOU</Text>
                    </View>
                  )}
                </View>
              );
            })}
          </GlassCard>
        </Animated.View>

        {/* Achievements */}
        <Animated.View entering={FadeInDown.delay(400).duration(500)}>
          <Text style={styles.sectionTitle}>Achievements ({unlockedList.length}/{achievements.length})</Text>
          {unlockedList.length > 0 && (
            <>
              <Text style={styles.subSectionTitle}>🏆 Unlocked</Text>
              <View style={styles.badgeGrid}>
                {unlockedList.map(a => (
                  <Badge key={a.id} icon={a.icon} title={a.title} unlocked size="md" />
                ))}
              </View>
            </>
          )}
          <Text style={[styles.subSectionTitle, { marginTop: 16 }]}>🔒 Locked</Text>
          <View style={styles.badgeGrid}>
            {lockedList.slice(0, 12).map(a => (
              <Badge key={a.id} icon={a.icon} title={a.title} unlocked={false} size="md" />
            ))}
          </View>
        </Animated.View>

        <View style={{ height: 24 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  scroll: { paddingHorizontal: 20, paddingBottom: 20 },
  title: { fontSize: 28, fontWeight: '800', color: colors.text, marginTop: 8, letterSpacing: -0.5 },
  subtitle: { fontSize: 15, color: colors.textSecondary, marginBottom: 20, marginTop: 4 },
  levelCard: { padding: 32, alignItems: 'center', marginBottom: 24, overflow: 'hidden' },
  levelNumber: { fontSize: 48, fontWeight: '800', color: colors.primary },
  levelLabel: { fontSize: 12, fontWeight: '700', color: colors.textSecondary, letterSpacing: 2 },
  levelTitle: { fontSize: 24, fontWeight: '800', color: colors.text, marginTop: 16 },
  xpText: { fontSize: 14, color: colors.textSecondary, marginTop: 4 },
  totalXP: { marginTop: 12, backgroundColor: colors.accentSoft, paddingHorizontal: 16, paddingVertical: 6, borderRadius: 8 },
  totalXPText: { fontSize: 14, fontWeight: '700', color: colors.primary },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: colors.text, marginBottom: 12 },
  subSectionTitle: { fontSize: 14, fontWeight: '600', color: colors.textSecondary, marginBottom: 12 },
  roadmapCard: { padding: 16, marginBottom: 24 },
  roadmapItem: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 8 },
  roadmapDot: {
    width: 32, height: 32, borderRadius: 16, backgroundColor: colors.cardBorder,
    alignItems: 'center', justifyContent: 'center',
  },
  roadmapDotUnlocked: { backgroundColor: colors.success },
  roadmapDotCurrent: { backgroundColor: colors.primary, borderWidth: 2, borderColor: colors.accent },
  roadmapDotText: { fontSize: 12, fontWeight: '700', color: '#fff' },
  roadmapInfo: { flex: 1 },
  roadmapTitle: { fontSize: 15, fontWeight: '600', color: colors.textMuted },
  roadmapXP: { fontSize: 11, color: colors.textTertiary },
  currentBadge: { backgroundColor: colors.primary, paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6 },
  currentBadgeText: { fontSize: 10, fontWeight: '800', color: '#000' },
  badgeGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
});
