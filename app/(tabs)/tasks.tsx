import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeInDown, FadeInUp, useSharedValue, useAnimatedStyle, withSpring, withTiming } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { colors } from '../../src/theme/colors';
import { useTaskStore } from '../../src/store/useTaskStore';
import { useUserStore } from '../../src/store/useUserStore';
import { GlassCard } from '../../src/components/ui/GlassCard';
import { ConfettiOverlay } from '../../src/components/ui/ConfettiOverlay';

export default function TasksScreen() {
  const { tasks, loadTodayTasks, toggleTask, getTodayProgress } = useTaskStore();
  const { addXP } = useUserStore();
  const [showConfetti, setShowConfetti] = useState(false);
  const progress = getTodayProgress();

  useEffect(() => {
    loadTodayTasks();
  }, []);

  const handleToggle = (taskId: string) => {
    const task = tasks.find((t) => t.id === taskId);
    if (task && !task.completed) {
      addXP(task.xpReward);
      toggleTask(taskId);
      const newCompleted = tasks.filter(t => t.completed).length + 1;
      if (newCompleted === tasks.length) {
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 3000);
      }
    } else {
      toggleTask(taskId);
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ConfettiOverlay visible={showConfetti} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        <Animated.View entering={FadeInDown.delay(100).duration(500)}>
          <Text style={styles.title}>Daily Missions</Text>
          <Text style={styles.subtitle}>Complete tasks to earn XP and level up</Text>
        </Animated.View>

        {/* Progress Bar */}
        <Animated.View entering={FadeInDown.delay(200).duration(500)}>
          <GlassCard style={styles.progressCard}>
            <View style={styles.progressHeader}>
              <Text style={styles.progressTitle}>Today's Progress</Text>
              <Text style={styles.progressPercent}>{Math.round(progress * 100)}%</Text>
            </View>
            <View style={styles.progressBarBg}>
              <LinearGradient
                colors={colors.gradient.primary}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={[styles.progressBarFill, { width: `${progress * 100}%` }]}
              />
            </View>
            <Text style={styles.progressSub}>
              {tasks.filter(t => t.completed).length} of {tasks.length} completed
            </Text>
          </GlassCard>
        </Animated.View>

        {/* Tasks */}
        <View style={styles.taskList}>
          {tasks.map((task, index) => (
            <Animated.View key={task.id} entering={FadeInUp.delay(300 + index * 60).duration(400)}>
              <TouchableOpacity
                style={[styles.taskCard, task.completed && styles.taskCompleted]}
                onPress={() => handleToggle(task.id)}
                activeOpacity={0.7}
              >
                <View style={[styles.checkbox, task.completed && styles.checkboxDone]}>
                  {task.completed && <Text style={styles.checkText}>✓</Text>}
                </View>
                <View style={styles.taskContent}>
                  <View style={styles.taskHeader}>
                    <Text style={styles.taskIcon}>{task.icon}</Text>
                    <Text style={[styles.taskTitle, task.completed && styles.taskTitleDone]}>
                      {task.title}
                    </Text>
                  </View>
                  <Text style={styles.taskDesc}>{task.description}</Text>
                </View>
                <View style={[styles.xpBadge, task.completed && styles.xpBadgeDone]}>
                  <Text style={[styles.xpText, task.completed && styles.xpTextDone]}>
                    +{task.xpReward} XP
                  </Text>
                </View>
              </TouchableOpacity>
            </Animated.View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  scroll: { paddingHorizontal: 20, paddingBottom: 20 },
  title: { fontSize: 28, fontWeight: '800', color: colors.text, marginTop: 8, letterSpacing: -0.5 },
  subtitle: { fontSize: 15, color: colors.textSecondary, marginBottom: 20, marginTop: 4 },
  progressCard: { marginBottom: 20, padding: 18 },
  progressHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  progressTitle: { fontSize: 15, fontWeight: '600', color: colors.text },
  progressPercent: { fontSize: 15, fontWeight: '700', color: colors.primary },
  progressBarBg: { height: 10, backgroundColor: colors.cardBorder, borderRadius: 5, overflow: 'hidden' },
  progressBarFill: { height: '100%', borderRadius: 5 },
  progressSub: { fontSize: 12, color: colors.textTertiary, marginTop: 8 },
  taskList: { gap: 10 },
  taskCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    gap: 12,
  },
  taskCompleted: { borderColor: colors.success, backgroundColor: `${colors.success}08` },
  checkbox: {
    width: 28,
    height: 28,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: colors.textMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxDone: { borderColor: colors.success, backgroundColor: colors.success },
  checkText: { color: '#fff', fontSize: 14, fontWeight: '700' },
  taskContent: { flex: 1 },
  taskHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 2 },
  taskIcon: { fontSize: 18 },
  taskTitle: { fontSize: 15, fontWeight: '600', color: colors.text },
  taskTitleDone: { textDecorationLine: 'line-through', color: colors.textTertiary },
  taskDesc: { fontSize: 12, color: colors.textTertiary },
  xpBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    backgroundColor: colors.accentSoft,
  },
  xpBadgeDone: { backgroundColor: colors.successSoft },
  xpText: { fontSize: 12, fontWeight: '700', color: colors.primary },
  xpTextDone: { color: colors.success },
});
