import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Button } from '../../src/components/ui/Button';
import { colors } from '../../src/theme/colors';
import { useUserStore } from '../../src/store/useUserStore';

export default function NameScreen() {
  const router = useRouter();
  const setProfile = useUserStore((s) => s.setProfile);
  const [name, setName] = useState('');

  const handleNext = () => {
    if (name.trim()) {
      setProfile({ name: name.trim() });
      router.push('/(onboarding)/age');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <View style={styles.progress}>
          <View style={styles.progressFill} />
        </View>

        <Animated.View entering={FadeInDown.delay(200).duration(500)} style={styles.content}>
          <Text style={styles.step}>Step 1 of 4</Text>
          <Text style={styles.title}>What's your name?</Text>
          <Text style={styles.subtitle}>
            Let's personalize your experience
          </Text>

          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="Enter your name"
              placeholderTextColor={colors.textMuted}
              value={name}
              onChangeText={setName}
              autoFocus
              returnKeyType="next"
              onSubmitEditing={handleNext}
              maxLength={30}
            />
          </View>
        </Animated.View>

        <View style={styles.footer}>
          <Button
            title="Continue"
            onPress={handleNext}
            size="lg"
            fullWidth
            disabled={!name.trim()}
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  keyboardView: {
    flex: 1,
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
    width: '25%',
    backgroundColor: colors.primary,
    borderRadius: 2,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 48,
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
    marginBottom: 40,
  },
  inputContainer: {
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    paddingHorizontal: 20,
    paddingVertical: 4,
  },
  input: {
    fontSize: 18,
    color: colors.text,
    paddingVertical: 16,
    fontWeight: '500',
  },
  footer: {
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
});
