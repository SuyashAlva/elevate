import React from 'react';
import { View, Text, StyleSheet, ScrollView, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { colors } from '../../src/theme/colors';
import { useUserStore } from '../../src/store/useUserStore';
import { useTaskStore } from '../../src/store/useTaskStore';
import { useHabitStore } from '../../src/store/useHabitStore';
import { useJournalStore } from '../../src/store/useJournalStore';
import { useGoalStore } from '../../src/store/useGoalStore';
import { GlassCard } from '../../src/components/ui/GlassCard';
import { getLastNDays } from '../../src/utils/dates';
import { calculateLevel } from '../../src/types';

const { width } = Dimensions.get('window');
const CHART_WIDTH = width - 80;

export default function AnalyticsScreen() {
  const { streak, totalXP } = useUserStore();
  const { totalCompleted } = useTaskStore();
  const { habits, getTotalCompletions } = useHabitStore();
  const { entries } = useJournalStore();
  const { goals, getCompletedGoalCount, getActiveGoalCount } = useGoalStore();
  const level = calculateLevel(totalXP);

  const last7Days = getLastNDays(7);
  const habitCompletionData = last7Days.map(date => {
    const completed = habits.filter(h => h.completions[date]).length;
    return { date, value: habits.length > 0 ? completed / habits.length : 0 };
  });

  const maxBarHeight = 100;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        <Animated.View entering={FadeInDown.delay(100).duration(500)}>
          <Text style={styles.title}>Analytics</Text>
          <Text style={styles.subtitle}>Your growth at a glance</Text>
        </Animated.View>

        {/* Stats Overview */}
        <Animated.View entering={FadeInDown.delay(200).duration(500)} style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statIcon}>🔥</Text>
            <Text style={styles.statValue}>{streak}</Text>
            <Text style={styles.statLabel}>Day Streak</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statIcon}>⚡</Text>
            <Text style={styles.statValue}>{totalXP}</Text>
            <Text style={styles.statLabel}>Total XP</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statIcon}>⭐</Text>
            <Text style={styles.statValue}>{level.level}</Text>
            <Text style={styles.statLabel}>Level</Text>
          </View>
        </Animated.View>

        {/* Overview Cards */}
        <Animated.View entering={FadeInDown.delay(300).duration(500)}>
          <GlassCard style={styles.overviewCard}>
            <Text style={styles.sectionTitle}>Summary</Text>
            <View style={styles.overviewGrid}>
              <View style={styles.overviewItem}>
                <Text style={styles.overviewValue}>{totalCompleted}</Text>
                <Text style={styles.overviewLabel}>Tasks Completed</Text>
              </View>
              <View style={styles.overviewItem}>
                <Text style={styles.overviewValue}>{getTotalCompletions()}</Text>
                <Text style={styles.overviewLabel}>Habit Check-ins</Text>
              </View>
              <View style={styles.overviewItem}>
                <Text style={styles.overviewValue}>{entries.length}</Text>
                <Text style={styles.overviewLabel}>Journal Entries</Text>
              </View>
              <View style={styles.overviewItem}>
                <Text style={styles.overviewValue}>{getCompletedGoalCount()}</Text>
                <Text style={styles.overviewLabel}>Goals Done</Text>
              </View>
            </View>
          </GlassCard>
        </Animated.View>

        {/* Habit Completion Chart */}
        <Animated.View entering={FadeInDown.delay(400).duration(500)}>
          <Text style={styles.sectionTitle}>Habit Completion (7 Days)</Text>
          <GlassCard style={styles.chartCard}>
            <View style={styles.chart}>
              {habitCompletionData.map((data, index) => {
                const dayName = new Date(data.date).toLocaleDateString('en', { weekday: 'short' });
                const barHeight = Math.max(data.value * maxBarHeight, 4);
                return (
                  <View key={data.date} style={styles.barContainer}>
                    <View style={styles.barWrapper}>
                      <LinearGradient
                        colors={data.value > 0 ? [colors.primary, colors.accent] : [colors.cardBorder, colors.cardBorder]}
                        style={[styles.bar, { height: barHeight }]}
                      />
                    </View>
                    <Text style={styles.barLabel}>{dayName}</Text>
                    <Text style={styles.barPercent}>{Math.round(data.value * 100)}%</Text>
                  </View>
                );
              })}
            </View>
          </GlassCard>
        </Animated.View>

        {/* Productivity Score */}
        <Animated.View entering={FadeInDown.delay(500).duration(500)}>
          <Text style={styles.sectionTitle}>Productivity Score</Text>
          <GlassCard style={styles.productivityCard}>
            <View style={styles.productivityRow}>
              <View style={styles.productivityItem}>
                <View style={[styles.prodDot, { backgroundColor: colors.success }]} />
                <Text style={styles.prodLabel}>Tasks</Text>
                <Text style={styles.prodValue}>{totalCompleted}</Text>
              </View>
              <View style={styles.productivityItem}>
                <View style={[styles.prodDot, { backgroundColor: colors.primary }]} />
                <Text style={styles.prodLabel}>Habits</Text>
                <Text style={styles.prodValue}>{habits.length}</Text>
              </View>
              <View style={styles.productivityItem}>
                <View style={[styles.prodDot, { backgroundColor: '#A855F7' }]} />
                <Text style={styles.prodLabel}>Goals</Text>
                <Text style={styles.prodValue}>{getActiveGoalCount()}</Text>
              </View>
              <View style={styles.productivityItem}>
                <View style={[styles.prodDot, { backgroundColor: '#FF69B4' }]} />
                <Text style={styles.prodLabel}>Journal</Text>
                <Text style={styles.prodValue}>{entries.length}</Text>
              </View>
            </View>
          </GlassCard>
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
  statsRow: { flexDirection: 'row', gap: 10, marginBottom: 20 },
  statCard: {
    flex: 1, padding: 16, backgroundColor: colors.card, borderRadius: 16,
    borderWidth: 1, borderColor: colors.cardBorder, alignItems: 'center', gap: 4,
  },
  statIcon: { fontSize: 24 },
  statValue: { fontSize: 24, fontWeight: '800', color: colors.text },
  statLabel: { fontSize: 11, color: colors.textSecondary, fontWeight: '500' },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: colors.text, marginBottom: 12 },
  overviewCard: { padding: 18, marginBottom: 20 },
  overviewGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  overviewItem: { width: '46%', padding: 12, backgroundColor: colors.background, borderRadius: 12 },
  overviewValue: { fontSize: 24, fontWeight: '800', color: colors.text },
  overviewLabel: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
  chartCard: { padding: 18, marginBottom: 20 },
  chart: { flexDirection: 'row', justifyContent: 'space-around', alignItems: 'flex-end' },
  barContainer: { alignItems: 'center', gap: 4 },
  barWrapper: { height: 100, justifyContent: 'flex-end' },
  bar: { width: 28, borderRadius: 6 },
  barLabel: { fontSize: 11, color: colors.textSecondary },
  barPercent: { fontSize: 10, color: colors.textTertiary },
  productivityCard: { padding: 18, marginBottom: 20 },
  productivityRow: { flexDirection: 'row', justifyContent: 'space-between' },
  productivityItem: { alignItems: 'center', gap: 6 },
  prodDot: { width: 12, height: 12, borderRadius: 6 },
  prodLabel: { fontSize: 12, color: colors.textSecondary },
  prodValue: { fontSize: 20, fontWeight: '800', color: colors.text },
});
