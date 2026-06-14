import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Modal, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { colors } from '../../src/theme/colors';
import { useGoalStore } from '../../src/store/useGoalStore';
import { useUserStore } from '../../src/store/useUserStore';
import { GlassCard } from '../../src/components/ui/GlassCard';
import { Button } from '../../src/components/ui/Button';
import { LifeArea } from '../../src/types';

const areaOptions: { value: LifeArea; label: string; icon: string; color: string }[] = [
  { value: 'fitness', label: 'Fitness', icon: '💪', color: '#FF6B6B' },
  { value: 'career', label: 'Career', icon: '🚀', color: '#4DA6FF' },
  { value: 'relationships', label: 'Relationships', icon: '💝', color: '#FF69B4' },
  { value: 'money', label: 'Money', icon: '💰', color: '#00D26A' },
  { value: 'health', label: 'Health', icon: '🧘', color: '#A855F7' },
  { value: 'mindset', label: 'Mindset', icon: '🧠', color: '#FFB347' },
];

export default function GoalsScreen() {
  const { goals, addGoal, toggleMilestone, deleteGoal } = useGoalStore();
  const { addXP } = useUserStore();
  const [showModal, setShowModal] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [area, setArea] = useState<LifeArea>('mindset');
  const [milestones, setMilestones] = useState('');

  const handleCreate = () => {
    if (title.trim()) {
      const ms = milestones.split('\n').filter(m => m.trim());
      addGoal(title.trim(), description.trim(), area, ms);
      addXP(25);
      setShowModal(false);
      setTitle('');
      setDescription('');
      setMilestones('');
    }
  };

  const handleToggleMilestone = (goalId: string, milestoneId: string) => {
    toggleMilestone(goalId, milestoneId);
    addXP(30);
  };

  const activeGoals = goals.filter(g => !g.completedAt);
  const completedGoals = goals.filter(g => g.completedAt);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        <Animated.View entering={FadeInDown.delay(100).duration(500)} style={styles.header}>
          <View>
            <Text style={styles.title}>Goals</Text>
            <Text style={styles.subtitle}>Set and achieve your goals</Text>
          </View>
          <TouchableOpacity style={styles.addBtn} onPress={() => setShowModal(true)}>
            <Text style={styles.addBtnText}>+ New</Text>
          </TouchableOpacity>
        </Animated.View>

        {activeGoals.length > 0 ? (
          <>
            <Text style={styles.sectionTitle}>Active Goals</Text>
            {activeGoals.map((goal, index) => {
              const areaInfo = areaOptions.find(a => a.value === goal.area);
              return (
                <Animated.View key={goal.id} entering={FadeInDown.delay(200 + index * 60).duration(400)}>
                  <View style={styles.goalCard}>
                    <View style={styles.goalHeader}>
                      <View style={[styles.goalArea, { backgroundColor: `${areaInfo?.color}20` }]}>
                        <Text>{areaInfo?.icon}</Text>
                        <Text style={[styles.goalAreaText, { color: areaInfo?.color }]}>{areaInfo?.label}</Text>
                      </View>
                      <TouchableOpacity onPress={() => deleteGoal(goal.id)}>
                        <Text style={styles.deleteText}>✕</Text>
                      </TouchableOpacity>
                    </View>
                    <Text style={styles.goalTitle}>{goal.title}</Text>
                    {goal.description ? <Text style={styles.goalDesc}>{goal.description}</Text> : null}

                    <View style={styles.goalProgressBg}>
                      <LinearGradient
                        colors={[areaInfo?.color || colors.primary, `${areaInfo?.color}80`]}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                        style={[styles.goalProgressFill, { width: `${goal.progress * 100}%` }]}
                      />
                    </View>
                    <Text style={styles.goalPercent}>{Math.round(goal.progress * 100)}% complete</Text>

                    {goal.milestones.length > 0 && (
                      <View style={styles.milestones}>
                        {goal.milestones.map(m => (
                          <TouchableOpacity
                            key={m.id}
                            style={styles.milestone}
                            onPress={() => handleToggleMilestone(goal.id, m.id)}
                          >
                            <View style={[styles.msCheck, m.completed && { backgroundColor: colors.success, borderColor: colors.success }]}>
                              {m.completed && <Text style={styles.msCheckText}>✓</Text>}
                            </View>
                            <Text style={[styles.msTitle, m.completed && styles.msTitleDone]}>{m.title}</Text>
                          </TouchableOpacity>
                        ))}
                      </View>
                    )}
                  </View>
                </Animated.View>
              );
            })}
          </>
        ) : (
          <GlassCard style={styles.emptyCard}>
            <Text style={styles.emptyIcon}>🎯</Text>
            <Text style={styles.emptyTitle}>Set Your First Goal</Text>
            <Text style={styles.emptyDesc}>Break down big dreams into achievable milestones</Text>
            <Button title="Create Goal" onPress={() => setShowModal(true)} style={{ marginTop: 16 }} />
          </GlassCard>
        )}

        {completedGoals.length > 0 && (
          <>
            <Text style={[styles.sectionTitle, { marginTop: 24 }]}>Completed 🏆</Text>
            {completedGoals.map(goal => {
              const areaInfo = areaOptions.find(a => a.value === goal.area);
              return (
                <View key={goal.id} style={[styles.goalCard, { borderColor: colors.success, opacity: 0.7 }]}>
                  <View style={styles.goalHeader}>
                    <Text>{areaInfo?.icon} {goal.title}</Text>
                    <Text style={{ color: colors.success, fontWeight: '700' }}>✓ Done</Text>
                  </View>
                </View>
              );
            })}
          </>
        )}
      </ScrollView>

      {/* Create Goal Modal */}
      <Modal visible={showModal} animationType="slide" presentationStyle="pageSheet">
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.modalContainer}>
          <SafeAreaView style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <TouchableOpacity onPress={() => setShowModal(false)}>
                <Text style={styles.modalCancel}>Cancel</Text>
              </TouchableOpacity>
              <Text style={styles.modalTitle}>New Goal</Text>
              <TouchableOpacity onPress={handleCreate} disabled={!title.trim()}>
                <Text style={[styles.modalSave, !title.trim() && { opacity: 0.3 }]}>Create</Text>
              </TouchableOpacity>
            </View>
            <ScrollView style={styles.modalScroll}>
              <Text style={styles.modalLabel}>Goal Title</Text>
              <TextInput style={styles.input} placeholder="e.g., Run a marathon" placeholderTextColor={colors.textMuted} value={title} onChangeText={setTitle} />

              <Text style={styles.modalLabel}>Description (optional)</Text>
              <TextInput style={styles.input} placeholder="Describe your goal..." placeholderTextColor={colors.textMuted} value={description} onChangeText={setDescription} multiline />

              <Text style={styles.modalLabel}>Life Area</Text>
              <View style={styles.areaGrid}>
                {areaOptions.map(a => (
                  <TouchableOpacity
                    key={a.value}
                    style={[styles.areaChip, area === a.value && { borderColor: a.color, backgroundColor: `${a.color}15` }]}
                    onPress={() => setArea(a.value)}
                  >
                    <Text>{a.icon}</Text>
                    <Text style={[styles.areaChipText, area === a.value && { color: a.color }]}>{a.label}</Text>
                  </TouchableOpacity>
                ))}
              </View>

              <Text style={styles.modalLabel}>Milestones (one per line)</Text>
              <TextInput
                style={[styles.input, { minHeight: 100 }]}
                placeholder={"Week 1: Start training\nWeek 4: Run 5km\nWeek 8: Run 10km"}
                placeholderTextColor={colors.textMuted}
                value={milestones}
                onChangeText={setMilestones}
                multiline
                textAlignVertical="top"
              />
            </ScrollView>
          </SafeAreaView>
        </KeyboardAvoidingView>
      </Modal>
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
  goalCard: {
    padding: 18, backgroundColor: colors.card, borderRadius: 16,
    borderWidth: 1, borderColor: colors.cardBorder, marginBottom: 12,
  },
  goalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  goalArea: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  goalAreaText: { fontSize: 12, fontWeight: '600' },
  deleteText: { fontSize: 16, color: colors.textMuted, padding: 4 },
  goalTitle: { fontSize: 18, fontWeight: '700', color: colors.text, marginBottom: 4 },
  goalDesc: { fontSize: 13, color: colors.textSecondary, marginBottom: 12 },
  goalProgressBg: { height: 8, backgroundColor: colors.cardBorder, borderRadius: 4, overflow: 'hidden', marginBottom: 6 },
  goalProgressFill: { height: '100%', borderRadius: 4 },
  goalPercent: { fontSize: 12, color: colors.textTertiary, marginBottom: 12 },
  milestones: { gap: 8 },
  milestone: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  msCheck: { width: 22, height: 22, borderRadius: 6, borderWidth: 2, borderColor: colors.textMuted, alignItems: 'center', justifyContent: 'center' },
  msCheckText: { color: '#fff', fontSize: 12, fontWeight: '700' },
  msTitle: { fontSize: 14, color: colors.text },
  msTitleDone: { textDecorationLine: 'line-through', color: colors.textTertiary },
  emptyCard: { padding: 40, alignItems: 'center' },
  emptyIcon: { fontSize: 48, marginBottom: 12 },
  emptyTitle: { fontSize: 20, fontWeight: '700', color: colors.text, marginBottom: 8 },
  emptyDesc: { fontSize: 14, color: colors.textSecondary, textAlign: 'center' },
  // Modal
  modalContainer: { flex: 1, backgroundColor: colors.background },
  modalHeader: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 20, paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: colors.cardBorder,
  },
  modalCancel: { fontSize: 16, color: colors.textSecondary },
  modalTitle: { fontSize: 17, fontWeight: '700', color: colors.text },
  modalSave: { fontSize: 16, fontWeight: '700', color: colors.primary },
  modalScroll: { padding: 20 },
  modalLabel: { fontSize: 16, fontWeight: '600', color: colors.text, marginBottom: 8, marginTop: 16 },
  input: {
    backgroundColor: colors.card, borderRadius: 12, padding: 14,
    fontSize: 15, color: colors.text, borderWidth: 1, borderColor: colors.cardBorder,
  },
  areaGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  areaChip: {
    flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 14, paddingVertical: 8,
    borderRadius: 10, backgroundColor: colors.card, borderWidth: 1.5, borderColor: colors.cardBorder,
  },
  areaChipText: { fontSize: 13, fontWeight: '600', color: colors.textSecondary },
});
