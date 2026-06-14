import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Modal } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeInDown, FadeInRight } from 'react-native-reanimated';
import { colors } from '../../src/theme/colors';
import { useHabitStore } from '../../src/store/useHabitStore';
import { useUserStore } from '../../src/store/useUserStore';
import { GlassCard } from '../../src/components/ui/GlassCard';
import { Button } from '../../src/components/ui/Button';
import { getToday, getLastNDays } from '../../src/utils/dates';
import { LifeArea } from '../../src/types';

const habitPresets = [
  { title: 'Drink Water', icon: '💧', color: '#4DA6FF', area: 'health' as LifeArea },
  { title: 'Workout', icon: '💪', color: '#FF6B6B', area: 'fitness' as LifeArea },
  { title: 'Read', icon: '📖', color: '#A855F7', area: 'mindset' as LifeArea },
  { title: 'Meditate', icon: '🧘', color: '#00D26A', area: 'health' as LifeArea },
  { title: 'Journal', icon: '📝', color: '#FFB347', area: 'mindset' as LifeArea },
  { title: 'Walk', icon: '🚶', color: '#FF69B4', area: 'fitness' as LifeArea },
  { title: 'No Social Media', icon: '📵', color: '#FF4D6A', area: 'mindset' as LifeArea },
  { title: 'Sleep 8h', icon: '😴', color: '#6366F1', area: 'health' as LifeArea },
];

export default function HabitsScreen() {
  const { habits, addHabit, toggleHabit, deleteHabit } = useHabitStore();
  const { addXP } = useUserStore();
  const [showModal, setShowModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const today = getToday();
  const last7Days = getLastNDays(7);
  const last30Days = getLastNDays(30);

  const handleToggle = (habitId: string) => {
    const habit = habits.find(h => h.id === habitId);
    if (habit && !habit.completions[today]) {
      addXP(15);
    }
    toggleHabit(habitId, today);
  };

  const handleAddPreset = (preset: typeof habitPresets[0]) => {
    addHabit(preset.title, preset.icon, preset.color, preset.area);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        <Animated.View entering={FadeInDown.delay(100).duration(500)} style={styles.header}>
          <View>
            <Text style={styles.title}>Habit Tracker</Text>
            <Text style={styles.subtitle}>Build habits that stick</Text>
          </View>
          <TouchableOpacity style={styles.addBtn} onPress={() => setShowModal(true)}>
            <Text style={styles.addBtnText}>+ Add</Text>
          </TouchableOpacity>
        </Animated.View>

        {/* Today's Habits */}
        {habits.length > 0 ? (
          <>
            <Text style={styles.sectionTitle}>Today</Text>
            {habits.map((habit, index) => (
              <Animated.View key={habit.id} entering={FadeInDown.delay(200 + index * 60).duration(400)}>
                <TouchableOpacity
                  style={[styles.habitCard, habit.completions[today] && { borderColor: habit.color, backgroundColor: `${habit.color}08` }]}
                  onPress={() => handleToggle(habit.id)}
                  onLongPress={() => deleteHabit(habit.id)}
                  activeOpacity={0.7}
                >
                  <View style={[styles.habitIcon, { backgroundColor: `${habit.color}20` }]}>
                    <Text style={{ fontSize: 24 }}>{habit.icon}</Text>
                  </View>
                  <View style={styles.habitInfo}>
                    <Text style={styles.habitTitle}>{habit.title}</Text>
                    <Text style={styles.habitStreak}>🔥 {habit.streak} day streak</Text>
                  </View>
                  <View style={[styles.habitCheck, habit.completions[today] && { backgroundColor: habit.color, borderColor: habit.color }]}>
                    {habit.completions[today] && <Text style={styles.habitCheckText}>✓</Text>}
                  </View>
                </TouchableOpacity>
              </Animated.View>
            ))}

            {/* Heatmap */}
            <Text style={[styles.sectionTitle, { marginTop: 24 }]}>Activity (Last 30 Days)</Text>
            <GlassCard style={styles.heatmapCard}>
              <View style={styles.heatmap}>
                {last30Days.map((date, i) => {
                  const completedCount = habits.filter(h => h.completions[date]).length;
                  const intensity = habits.length > 0 ? completedCount / habits.length : 0;
                  return (
                    <View
                      key={date}
                      style={[
                        styles.heatmapCell,
                        {
                          backgroundColor: intensity === 0
                            ? colors.cardBorder
                            : intensity < 0.5
                            ? `${colors.success}40`
                            : intensity < 1
                            ? `${colors.success}80`
                            : colors.success,
                        },
                      ]}
                    />
                  );
                })}
              </View>
              <View style={styles.heatmapLegend}>
                <Text style={styles.heatmapLegendText}>Less</Text>
                <View style={[styles.heatmapCell, { backgroundColor: colors.cardBorder }]} />
                <View style={[styles.heatmapCell, { backgroundColor: `${colors.success}40` }]} />
                <View style={[styles.heatmapCell, { backgroundColor: `${colors.success}80` }]} />
                <View style={[styles.heatmapCell, { backgroundColor: colors.success }]} />
                <Text style={styles.heatmapLegendText}>More</Text>
              </View>
            </GlassCard>

            {/* Weekly Stats */}
            <Text style={[styles.sectionTitle, { marginTop: 24 }]}>This Week</Text>
            <GlassCard style={styles.weekCard}>
              <View style={styles.weekRow}>
                {last7Days.map((date) => {
                  const dayName = new Date(date).toLocaleDateString('en', { weekday: 'short' });
                  const completed = habits.filter(h => h.completions[date]).length;
                  const isToday = date === today;
                  return (
                    <View key={date} style={styles.weekDay}>
                      <View style={[
                        styles.weekDot,
                        completed > 0 && { backgroundColor: colors.success },
                        isToday && { borderWidth: 2, borderColor: colors.primary },
                      ]}>
                        {completed > 0 && <Text style={styles.weekDotText}>{completed}</Text>}
                      </View>
                      <Text style={[styles.weekDayLabel, isToday && { color: colors.primary }]}>{dayName}</Text>
                    </View>
                  );
                })}
              </View>
            </GlassCard>
          </>
        ) : (
          <Animated.View entering={FadeInDown.delay(200).duration(500)}>
            <GlassCard style={styles.emptyCard}>
              <Text style={styles.emptyIcon}>🌱</Text>
              <Text style={styles.emptyTitle}>Start Building Habits</Text>
              <Text style={styles.emptyDesc}>Add your first habit to begin tracking your progress</Text>
            </GlassCard>
          </Animated.View>
        )}

        {/* Quick Add Presets */}
        <Text style={[styles.sectionTitle, { marginTop: 24 }]}>Quick Add</Text>
        <View style={styles.presetsGrid}>
          {habitPresets.filter(p => !habits.some(h => h.title === p.title)).map((preset, i) => (
            <TouchableOpacity
              key={i}
              style={styles.presetCard}
              onPress={() => handleAddPreset(preset)}
            >
              <Text style={{ fontSize: 24 }}>{preset.icon}</Text>
              <Text style={styles.presetTitle}>{preset.title}</Text>
              <Text style={styles.presetAdd}>+ Add</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={{ height: 24 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  scroll: { paddingHorizontal: 20, paddingBottom: 20 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginTop: 8, marginBottom: 20 },
  title: { fontSize: 28, fontWeight: '800', color: colors.text, letterSpacing: -0.5 },
  subtitle: { fontSize: 15, color: colors.textSecondary, marginTop: 4 },
  addBtn: { backgroundColor: colors.primary, paddingHorizontal: 16, paddingVertical: 8, borderRadius: 12 },
  addBtnText: { fontSize: 14, fontWeight: '700', color: '#000' },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: colors.text, marginBottom: 12 },
  habitCard: {
    flexDirection: 'row', alignItems: 'center', padding: 16,
    backgroundColor: colors.card, borderRadius: 16, borderWidth: 1,
    borderColor: colors.cardBorder, gap: 12, marginBottom: 10,
  },
  habitIcon: { width: 48, height: 48, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  habitInfo: { flex: 1 },
  habitTitle: { fontSize: 16, fontWeight: '600', color: colors.text },
  habitStreak: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
  habitCheck: {
    width: 28, height: 28, borderRadius: 8, borderWidth: 2,
    borderColor: colors.textMuted, alignItems: 'center', justifyContent: 'center',
  },
  habitCheckText: { color: '#fff', fontSize: 14, fontWeight: '700' },
  heatmapCard: { padding: 16 },
  heatmap: { flexDirection: 'row', flexWrap: 'wrap', gap: 4 },
  heatmapCell: { width: 16, height: 16, borderRadius: 3 },
  heatmapLegend: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 10, justifyContent: 'flex-end' },
  heatmapLegendText: { fontSize: 10, color: colors.textTertiary },
  weekCard: { padding: 16 },
  weekRow: { flexDirection: 'row', justifyContent: 'space-between' },
  weekDay: { alignItems: 'center', gap: 6 },
  weekDot: {
    width: 36, height: 36, borderRadius: 18,
    backgroundColor: colors.cardBorder, alignItems: 'center', justifyContent: 'center',
  },
  weekDotText: { fontSize: 12, fontWeight: '700', color: '#fff' },
  weekDayLabel: { fontSize: 11, color: colors.textSecondary, fontWeight: '500' },
  emptyCard: { padding: 40, alignItems: 'center' },
  emptyIcon: { fontSize: 48, marginBottom: 12 },
  emptyTitle: { fontSize: 20, fontWeight: '700', color: colors.text, marginBottom: 8 },
  emptyDesc: { fontSize: 14, color: colors.textSecondary, textAlign: 'center' },
  presetsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  presetCard: {
    width: '47%', padding: 16, backgroundColor: colors.card, borderRadius: 16,
    borderWidth: 1, borderColor: colors.cardBorder, alignItems: 'center', gap: 6,
  },
  presetTitle: { fontSize: 13, fontWeight: '600', color: colors.text },
  presetAdd: { fontSize: 11, fontWeight: '600', color: colors.primary },
});
