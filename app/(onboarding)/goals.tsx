import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { Button } from '../../src/components/ui/Button';
import { colors } from '../../src/theme/colors';
import { useUserStore } from '../../src/store/useUserStore';
import { GoalCategory } from '../../src/types';

const goalOptions: { value: GoalCategory; label: string; icon: string; color: string }[] = [
  { value: 'fitness', label: 'Fitness', icon: '💪', color: '#FF6B6B' },
  { value: 'productivity', label: 'Productivity', icon: '⚡', color: '#4DA6FF' },
  { value: 'career', label: 'Career', icon: '🚀', color: '#00D26A' },
  { value: 'confidence', label: 'Confidence', icon: '👑', color: '#FFB347' },
  { value: 'discipline', label: 'Discipline', icon: '🎯', color: '#A855F7' },
  { value: 'mental-health', label: 'Mental Health', icon: '🧠', color: '#FF69B4' },
];

export default function GoalsScreen() {
  const router = useRouter();
  const { setProfile, completeOnboarding, addXP } = useUserStore();
  const [selected, setSelected] = useState<GoalCategory[]>([]);

  const toggleGoal = (goal: GoalCategory) => {
    setSelected((prev) =>
      prev.includes(goal) ? prev.filter((g) => g !== goal) : [...prev, goal]
    );
  };

  const handleComplete = () => {
    if (selected.length > 0) {
      setProfile({ goals: selected });
      completeOnboarding();
      addXP(50);
      router.replace('/(tabs)');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.progress}>
        <View style={[styles.progressFill, { width: '100%' }]} />
      </View>

      <Animated.View entering={FadeInDown.delay(200).duration(500)} style={styles.header}>
        <Text style={styles.step}>Step 4 of 4</Text>
        <Text style={styles.title}>What are your goals?</Text>
        <Text style={styles.subtitle}>Select all that apply — you can change these later</Text>
      </Animated.View>

      <View style={styles.grid}>
        {goalOptions.map((goal, index) => (
          <Animated.View
            key={goal.value}
            entering={FadeInUp.delay(300 + index * 80).duration(400)}
            style={styles.gridItem}
          >
            <TouchableOpacity
              style={[
                styles.goalCard,
                selected.includes(goal.value) && {
                  borderColor: goal.color,
                  backgroundColor: `${goal.color}12`,
                },
              ]}
              onPress={() => toggleGoal(goal.value)}
              activeOpacity={0.7}
            >
              <View style={[styles.goalIcon, { backgroundColor: `${goal.color}20` }]}>
                <Text style={{ fontSize: 32 }}>{goal.icon}</Text>
              </View>
              <Text
                style={[
                  styles.goalLabel,
                  selected.includes(goal.value) && { color: goal.color },
                ]}
              >
                {goal.label}
              </Text>
              {selected.includes(goal.value) && (
                <View style={[styles.checkmark, { backgroundColor: goal.color }]}>
                  <Text style={styles.checkmarkText}>✓</Text>
                </View>
              )}
            </TouchableOpacity>
          </Animated.View>
        ))}
      </View>

      <View style={styles.footer}>
        <Button
          title={`Start Your Journey${selected.length > 0 ? ` (${selected.length} selected)` : ''}`}
          onPress={handleComplete}
          size="lg"
          fullWidth
          disabled={selected.length === 0}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  progress: {
    height: 3,
    backgroundColor: colors.card,
    marginHorizontal: 24,
    marginTop: 8,
    borderRadius: 2,
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: 2,
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 48,
    paddingBottom: 24,
  },
  step: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.primary,
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    marginBottom: 12,
  },
  title: {
    fontSize: 34,
    fontWeight: '800',
    color: colors.text,
    letterSpacing: -0.5,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: colors.textSecondary,
  },
  grid: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 20,
    gap: 12,
  },
  gridItem: {
    width: '47%',
  },
  goalCard: {
    padding: 20,
    borderRadius: 20,
    backgroundColor: colors.card,
    borderWidth: 1.5,
    borderColor: colors.cardBorder,
    alignItems: 'center',
    gap: 10,
    position: 'relative',
  },
  goalIcon: {
    width: 64,
    height: 64,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  goalLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.text,
  },
  checkmark: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkmarkText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '700',
  },
  footer: {
    paddingHorizontal: 24,
    paddingBottom: 24,
    paddingTop: 12,
  },
});
