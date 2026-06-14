import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Button } from '../../src/components/ui/Button';
import { colors } from '../../src/theme/colors';
import { useUserStore } from '../../src/store/useUserStore';
import { Gender } from '../../src/types';
import { TouchableOpacity } from 'react-native';

const genders: { value: Gender; label: string; icon: string }[] = [
  { value: 'male', label: 'Male', icon: '👨' },
  { value: 'female', label: 'Female', icon: '👩' },
  { value: 'non-binary', label: 'Non-binary', icon: '🧑' },
  { value: 'prefer-not-to-say', label: 'Prefer not to say', icon: '🤐' },
];

export default function GenderScreen() {
  const router = useRouter();
  const setProfile = useUserStore((s) => s.setProfile);
  const [selected, setSelected] = useState<Gender | null>(null);

  const handleNext = () => {
    if (selected) {
      setProfile({ gender: selected });
      router.push('/(onboarding)/goals');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.progress}>
        <View style={[styles.progressFill, { width: '75%' }]} />
      </View>

      <Animated.View entering={FadeInDown.delay(200).duration(500)} style={styles.header}>
        <Text style={styles.step}>Step 3 of 4</Text>
        <Text style={styles.title}>How do you identify?</Text>
        <Text style={styles.subtitle}>This helps us customize your experience</Text>
      </Animated.View>

      <View style={styles.options}>
        {genders.map((g, index) => (
          <Animated.View key={g.value} entering={FadeInDown.delay(300 + index * 80).duration(400)}>
            <TouchableOpacity
              style={[
                styles.option,
                selected === g.value && styles.optionSelected,
              ]}
              onPress={() => setSelected(g.value)}
              activeOpacity={0.7}
            >
              <Text style={styles.optionIcon}>{g.icon}</Text>
              <Text style={[
                styles.optionLabel,
                selected === g.value && styles.optionLabelSelected,
              ]}>
                {g.label}
              </Text>
              <View style={[
                styles.radio,
                selected === g.value && styles.radioSelected,
              ]}>
                {selected === g.value && <View style={styles.radioInner} />}
              </View>
            </TouchableOpacity>
          </Animated.View>
        ))}
      </View>

      <View style={styles.footer}>
        <Button
          title="Continue"
          onPress={handleNext}
          size="lg"
          fullWidth
          disabled={!selected}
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
    paddingBottom: 32,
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
  options: {
    flex: 1,
    paddingHorizontal: 24,
    gap: 12,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 18,
    borderRadius: 16,
    backgroundColor: colors.card,
    borderWidth: 1.5,
    borderColor: colors.cardBorder,
    gap: 14,
  },
  optionSelected: {
    borderColor: colors.primary,
    backgroundColor: `${colors.primary}10`,
  },
  optionIcon: {
    fontSize: 28,
  },
  optionLabel: {
    flex: 1,
    fontSize: 17,
    fontWeight: '600',
    color: colors.text,
  },
  optionLabelSelected: {
    color: colors.primary,
  },
  radio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: colors.textMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioSelected: {
    borderColor: colors.primary,
  },
  radioInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.primary,
  },
  footer: {
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
});
