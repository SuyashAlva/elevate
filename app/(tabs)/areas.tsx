import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { colors } from '../../src/theme/colors';
import { useTaskStore } from '../../src/store/useTaskStore';
import { useHabitStore } from '../../src/store/useHabitStore';
import { useGoalStore } from '../../src/store/useGoalStore';
import { AreaData, LifeArea } from '../../src/types';

const areas: AreaData[] = [
  { id: 'fitness', title: 'Fitness', icon: '💪', color: '#FF6B6B', progress: 0, tasksCompleted: 0, totalTasks: 5, achievements: 0 },
  { id: 'career', title: 'Career', icon: '🚀', color: '#4DA6FF', progress: 0, tasksCompleted: 0, totalTasks: 5, achievements: 0 },
  { id: 'relationships', title: 'Relationships', icon: '💝', color: '#FF69B4', progress: 0, tasksCompleted: 0, totalTasks: 5, achievements: 0 },
  { id: 'money', title: 'Money', icon: '💰', color: '#00D26A', progress: 0, tasksCompleted: 0, totalTasks: 5, achievements: 0 },
  { id: 'health', title: 'Health', icon: '🧘', color: '#A855F7', progress: 0, tasksCompleted: 0, totalTasks: 5, achievements: 0 },
  { id: 'mindset', title: 'Mindset', icon: '🧠', color: '#FFB347', progress: 0, tasksCompleted: 0, totalTasks: 5, achievements: 0 },
];

export default function AreasScreen() {
  const router = useRouter();
  const { tasks } = useTaskStore();
  const { habits } = useHabitStore();
  const { goals } = useGoalStore();

  const getAreaProgress = (areaId: LifeArea): number => {
    const areaHabits = habits.filter(h => h.area === areaId);
    const areaGoals = goals.filter(g => g.area === areaId);
    const areaTasks = tasks.filter(t => t.area === areaId);

    let total = 0, done = 0;
    areaTasks.forEach(t => { total++; if (t.completed) done++; });
    areaGoals.forEach(g => { total++; done += g.progress; });
    areaHabits.forEach(h => { total++; if (h.streak > 0) done += 0.5; });

    return total > 0 ? Math.min(done / total, 1) : 0;
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        <Animated.View entering={FadeInDown.delay(100).duration(500)}>
          <Text style={styles.title}>Life Areas</Text>
          <Text style={styles.subtitle}>Track progress across all areas of your life</Text>
        </Animated.View>

        <View style={styles.grid}>
          {areas.map((area, index) => {
            const progress = getAreaProgress(area.id);
            const areaHabits = habits.filter(h => h.area === area.id).length;
            const areaGoals = goals.filter(g => g.area === area.id).length;

            return (
              <Animated.View
                key={area.id}
                entering={FadeInDown.delay(200 + index * 80).duration(400)}
                style={styles.gridItem}
              >
                <TouchableOpacity
                  style={styles.areaCard}
                  activeOpacity={0.7}
                  onPress={() => router.push('/(tabs)/goals')}
                >
                  <LinearGradient
                    colors={[`${area.color}15`, `${area.color}05`]}
                    style={StyleSheet.absoluteFill}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                  />
                  <View style={[styles.areaIconContainer, { backgroundColor: `${area.color}20` }]}>
                    <Text style={{ fontSize: 32 }}>{area.icon}</Text>
                  </View>
                  <Text style={styles.areaTitle}>{area.title}</Text>

                  {/* Progress bar */}
                  <View style={styles.areaProgressBg}>
                    <View style={[styles.areaProgressFill, { width: `${progress * 100}%`, backgroundColor: area.color }]} />
                  </View>
                  <Text style={[styles.areaPercent, { color: area.color }]}>{Math.round(progress * 100)}%</Text>

                  <View style={styles.areaStats}>
                    <Text style={styles.areaStat}>{areaHabits} habits</Text>
                    <Text style={styles.areaStat}>{areaGoals} goals</Text>
                  </View>
                </TouchableOpacity>
              </Animated.View>
            );
          })}
        </View>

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
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  gridItem: { width: '47%' },
  areaCard: {
    padding: 20, borderRadius: 20, backgroundColor: colors.card,
    borderWidth: 1, borderColor: colors.cardBorder, alignItems: 'center',
    gap: 8, overflow: 'hidden',
  },
  areaIconContainer: {
    width: 64, height: 64, borderRadius: 20,
    alignItems: 'center', justifyContent: 'center',
  },
  areaTitle: { fontSize: 16, fontWeight: '700', color: colors.text },
  areaProgressBg: {
    width: '100%', height: 6, backgroundColor: colors.cardBorder,
    borderRadius: 3, overflow: 'hidden',
  },
  areaProgressFill: { height: '100%', borderRadius: 3 },
  areaPercent: { fontSize: 14, fontWeight: '700' },
  areaStats: { flexDirection: 'row', gap: 8 },
  areaStat: { fontSize: 11, color: colors.textTertiary },
});
