import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Button } from '../../src/components/ui/Button';
import { Chip } from '../../src/components/ui/Chip';
import { colors } from '../../src/theme/colors';
import { useUserStore } from '../../src/store/useUserStore';

const ages = Array.from({ length: 63 }, (_, i) => i + 13);

export default function AgeScreen() {
  const router = useRouter();
  const setProfile = useUserStore((s) => s.setProfile);
  const [selectedAge, setSelectedAge] = useState<number | null>(null);

  const handleNext = () => {
    if (selectedAge) {
      setProfile({ age: selectedAge });
      router.push('/(onboarding)/gender');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.progress}>
        <View style={[styles.progressFill, { width: '50%' }]} />
      </View>

      <Animated.View entering={FadeInDown.delay(200).duration(500)} style={styles.header}>
        <Text style={styles.step}>Step 2 of 4</Text>
        <Text style={styles.title}>How old are you?</Text>
        <Text style={styles.subtitle}>This helps us personalize your journey</Text>
      </Animated.View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.agesGrid}
        showsVerticalScrollIndicator={false}
      >
        {ages.map((age) => (
          <Chip
            key={age}
            label={age.toString()}
            selected={selectedAge === age}
            onPress={() => setSelectedAge(age)}
            style={styles.ageChip}
          />
        ))}
      </ScrollView>

      <View style={styles.footer}>
        <Button
          title="Continue"
          onPress={handleNext}
          size="lg"
          fullWidth
          disabled={!selectedAge}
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
  scrollView: {
    flex: 1,
  },
  agesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 24,
    gap: 10,
    paddingBottom: 24,
  },
  ageChip: {
    minWidth: 56,
    alignItems: 'center',
    justifyContent: 'center',
  },
  footer: {
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
});
