import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeInDown, FadeInRight } from 'react-native-reanimated';
import { useRouter } from 'expo-router';
import { colors } from '../../src/theme/colors';
import { useUserStore } from '../../src/store/useUserStore';
import { useTaskStore } from '../../src/store/useTaskStore';
import { useHabitStore } from '../../src/store/useHabitStore';
import { useStockStore } from '../../src/store/useStockStore';
import { ProgressRing } from '../../src/components/ui/ProgressRing';
import { GlassCard } from '../../src/components/ui/GlassCard';
import { getDailyQuote } from '../../src/data/quotes';
import { getGreeting } from '../../src/utils/dates';
import { calculateLevel } from '../../src/types';

const { width } = Dimensions.get('window');

export default function DashboardScreen() {
  const router = useRouter();
  const { profile, streak, totalXP, updateStreak } = useUserStore();
  const { tasks, loadTodayTasks, getTodayProgress } = useTaskStore();
  const { habits, getTodayCompletedCount } = useHabitStore();
  const { updateStock } = useStockStore();

  const quote = getDailyQuote();
  const level = calculateLevel(totalXP);
  const progress = getTodayProgress();
  const greeting = getGreeting();

  useEffect(() => {
    loadTodayTasks();
    updateStreak();
    updateStock();
  }, []);

  const completedTasks = tasks.filter((t) => t.completed).length;
  const completedHabits = getTodayCompletedCount();

  const quickLinks = [
    { icon: '📖', label: 'Journal', route: '/(tabs)/journal' },
    { icon: '🎯', label: 'Goals', route: '/(tabs)/goals' },
    { icon: '📊', label: 'Analytics', route: '/(tabs)/analytics' },
    { icon: '🤖', label: 'AI Coach', route: '/(tabs)/coach' },
    { icon: '📈', label: 'Stock', route: '/(tabs)/stock' },
    { icon: '⭐', label: 'Levels', route: '/(tabs)/levels' },
    { icon: '💡', label: 'Motivate', route: '/(tabs)/motivation' },
  ];

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <Animated.View entering={FadeInDown.delay(100).duration(500)} style={styles.header}>
          <View>
            <Text style={styles.greeting}>{greeting}</Text>
            <Text style={styles.name}>{profile?.name || 'Champion'} 👋</Text>
          </View>
          <TouchableOpacity onPress={() => router.push('/(tabs)/levels')} style={styles.levelBadge}>
            <LinearGradient
              colors={colors.gradient.primary}
              style={styles.levelBadgeGradient}
            >
              <Text style={styles.levelText}>Lvl {level.level}</Text>
            </LinearGradient>
          </TouchableOpacity>
        </Animated.View>

        {/* Progress Hero */}
        <Animated.View entering={FadeInDown.delay(200).duration(500)}>
          <GlassCard style={styles.heroCard}>
            <LinearGradient
              colors={['rgba(255,179,71,0.08)', 'rgba(255,214,153,0.03)']}
              style={StyleSheet.absoluteFill}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            />
            <View style={styles.heroContent}>
              <ProgressRing progress={progress} size={140} strokeWidth={12} color={colors.primary}>
                <Text style={styles.progressPercent}>
                  {Math.round(progress * 100)}%
                </Text>
                <Text style={styles.progressLabel}>Today</Text>
              </ProgressRing>

              <View style={styles.heroStats}>
                <View style={styles.statItem}>
                  <Text style={styles.statValue}>🔥 {streak}</Text>
                  <Text style={styles.statLabel}>Day Streak</Text>
                </View>
                <View style={styles.statDivider} />
                <View style={styles.statItem}>
                  <Text style={styles.statValue}>⚡ {totalXP}</Text>
                  <Text style={styles.statLabel}>Total XP</Text>
                </View>
                <View style={styles.statDivider} />
                <View style={styles.statItem}>
                  <Text style={styles.statValue}>✅ {completedTasks}/{tasks.length}</Text>
                  <Text style={styles.statLabel}>Tasks</Text>
                </View>
              </View>
            </View>
          </GlassCard>
        </Animated.View>

        {/* XP Bar */}
        <Animated.View entering={FadeInDown.delay(300).duration(500)}>
          <GlassCard style={styles.xpCard}>
            <View style={styles.xpHeader}>
              <Text style={styles.xpTitle}>{level.title}</Text>
              <Text style={styles.xpValue}>{level.currentXP}/{level.requiredXP} XP</Text>
            </View>
            <View style={styles.xpBarBg}>
              <LinearGradient
                colors={colors.gradient.primary}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={[styles.xpBarFill, { width: `${(level.currentXP / level.requiredXP) * 100}%` }]}
              />
            </View>
          </GlassCard>
        </Animated.View>

        {/* Daily Quote */}
        <Animated.View entering={FadeInDown.delay(400).duration(500)}>
          <GlassCard style={styles.quoteCard}>
            <Text style={styles.quoteIcon}>💭</Text>
            <Text style={styles.quoteText}>"{quote.text}"</Text>
            <Text style={styles.quoteAuthor}>— {quote.author}</Text>
          </GlassCard>
        </Animated.View>

        {/* Quick Stats Grid */}
        <Animated.View entering={FadeInDown.delay(500).duration(500)} style={styles.statsGrid}>
          <TouchableOpacity style={styles.miniCard} onPress={() => router.push('/(tabs)/tasks')}>
            <Text style={styles.miniIcon}>✅</Text>
            <Text style={styles.miniValue}>{completedTasks}</Text>
            <Text style={styles.miniLabel}>Tasks Done</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.miniCard} onPress={() => router.push('/(tabs)/habits')}>
            <Text style={styles.miniIcon}>🔥</Text>
            <Text style={styles.miniValue}>{completedHabits}</Text>
            <Text style={styles.miniLabel}>Habits</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.miniCard} onPress={() => router.push('/(tabs)/levels')}>
            <Text style={styles.miniIcon}>⭐</Text>
            <Text style={styles.miniValue}>{level.level}</Text>
            <Text style={styles.miniLabel}>Level</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.miniCard} onPress={() => router.push('/(tabs)/areas')}>
            <Text style={styles.miniIcon}>🎯</Text>
            <Text style={styles.miniValue}>6</Text>
            <Text style={styles.miniLabel}>Areas</Text>
          </TouchableOpacity>
        </Animated.View>

        {/* Quick Links */}
        <Animated.View entering={FadeInDown.delay(600).duration(500)}>
          <Text style={styles.sectionTitle}>Quick Access</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.quickLinks}>
            {quickLinks.map((link, index) => (
              <TouchableOpacity
                key={index}
                style={styles.quickLink}
                onPress={() => router.push(link.route as any)}
              >
                <View style={styles.quickLinkIcon}>
                  <Text style={{ fontSize: 24 }}>{link.icon}</Text>
                </View>
                <Text style={styles.quickLinkLabel}>{link.label}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </Animated.View>

        <View style={{ height: 24 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
    marginTop: 8,
  },
  greeting: {
    fontSize: 15,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  name: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.text,
    letterSpacing: -0.5,
  },
  levelBadge: {
    borderRadius: 14,
    overflow: 'hidden',
  },
  levelBadgeGradient: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 14,
  },
  levelText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#000',
  },
  heroCard: {
    marginBottom: 16,
    padding: 24,
    overflow: 'hidden',
  },
  heroContent: {
    alignItems: 'center',
    gap: 24,
  },
  progressPercent: {
    fontSize: 32,
    fontWeight: '800',
    color: colors.text,
  },
  progressLabel: {
    fontSize: 13,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  heroStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
  },
  statItem: {
    alignItems: 'center',
    gap: 4,
  },
  statValue: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
  },
  statLabel: {
    fontSize: 12,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  statDivider: {
    width: 1,
    backgroundColor: colors.glassBorder,
  },
  xpCard: {
    marginBottom: 16,
    padding: 16,
  },
  xpHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  xpTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.primary,
  },
  xpValue: {
    fontSize: 13,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  xpBarBg: {
    height: 8,
    backgroundColor: colors.cardBorder,
    borderRadius: 4,
    overflow: 'hidden',
  },
  xpBarFill: {
    height: '100%',
    borderRadius: 4,
  },
  quoteCard: {
    marginBottom: 16,
    padding: 20,
    alignItems: 'center',
  },
  quoteIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  quoteText: {
    fontSize: 15,
    color: colors.text,
    fontWeight: '500',
    textAlign: 'center',
    lineHeight: 22,
    fontStyle: 'italic',
    marginBottom: 8,
  },
  quoteAuthor: {
    fontSize: 13,
    color: colors.textTertiary,
    fontWeight: '500',
  },
  statsGrid: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 24,
  },
  miniCard: {
    flex: 1,
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 14,
    alignItems: 'center',
    gap: 4,
    borderWidth: 1,
    borderColor: colors.cardBorder,
  },
  miniIcon: {
    fontSize: 22,
  },
  miniValue: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.text,
  },
  miniLabel: {
    fontSize: 10,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 14,
  },
  quickLinks: {
    marginBottom: 8,
  },
  quickLink: {
    alignItems: 'center',
    marginRight: 16,
    gap: 6,
  },
  quickLinkIcon: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quickLinkLabel: {
    fontSize: 11,
    color: colors.textSecondary,
    fontWeight: '500',
  },
});
