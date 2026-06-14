import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Modal, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { colors } from '../../src/theme/colors';
import { useJournalStore } from '../../src/store/useJournalStore';
import { useUserStore } from '../../src/store/useUserStore';
import { GlassCard } from '../../src/components/ui/GlassCard';
import { Button } from '../../src/components/ui/Button';
import { MoodType } from '../../src/types';
import { formatDate, getRelativeTime } from '../../src/utils/dates';

const moods: { type: MoodType; icon: string; label: string; color: string }[] = [
  { type: 'amazing', icon: '🤩', label: 'Amazing', color: '#00D26A' },
  { type: 'good', icon: '😊', label: 'Good', color: '#4DA6FF' },
  { type: 'okay', icon: '😐', label: 'Okay', color: '#FFB347' },
  { type: 'bad', icon: '😔', label: 'Bad', color: '#FF6B6B' },
  { type: 'terrible', icon: '😢', label: 'Terrible', color: '#A855F7' },
];

const journalPrompts = [
  "What are you grateful for today?",
  "What was the highlight of your day?",
  "What did you learn today?",
  "What challenge did you overcome?",
  "How did you take care of yourself today?",
];

export default function JournalScreen() {
  const { entries, addEntry } = useJournalStore();
  const { addXP } = useUserStore();
  const [showEditor, setShowEditor] = useState(false);
  const [selectedMood, setSelectedMood] = useState<MoodType | null>(null);
  const [content, setContent] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const prompt = journalPrompts[Math.floor(Math.random() * journalPrompts.length)];

  const handleSave = () => {
    if (selectedMood && content.trim()) {
      addEntry(selectedMood, content.trim(), [], []);
      addXP(20);
      setShowEditor(false);
      setSelectedMood(null);
      setContent('');
    }
  };

  const filteredEntries = searchQuery
    ? entries.filter(e => e.content.toLowerCase().includes(searchQuery.toLowerCase()))
    : entries;

  const moodDist = entries.reduce((acc, e) => {
    acc[e.mood] = (acc[e.mood] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        <Animated.View entering={FadeInDown.delay(100).duration(500)} style={styles.header}>
          <View>
            <Text style={styles.title}>Journal</Text>
            <Text style={styles.subtitle}>Reflect on your journey</Text>
          </View>
          <TouchableOpacity style={styles.addBtn} onPress={() => setShowEditor(true)}>
            <Text style={styles.addBtnText}>+ New</Text>
          </TouchableOpacity>
        </Animated.View>

        {/* Mood Overview */}
        {entries.length > 0 && (
          <Animated.View entering={FadeInDown.delay(200).duration(500)}>
            <GlassCard style={styles.moodCard}>
              <Text style={styles.sectionLabel}>Mood Overview</Text>
              <View style={styles.moodRow}>
                {moods.map(m => (
                  <View key={m.type} style={styles.moodItem}>
                    <Text style={{ fontSize: 24 }}>{m.icon}</Text>
                    <Text style={styles.moodCount}>{moodDist[m.type] || 0}</Text>
                  </View>
                ))}
              </View>
            </GlassCard>
          </Animated.View>
        )}

        {/* Search */}
        {entries.length > 0 && (
          <View style={styles.searchContainer}>
            <TextInput
              style={styles.searchInput}
              placeholder="Search entries..."
              placeholderTextColor={colors.textMuted}
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>
        )}

        {/* Entries */}
        {filteredEntries.length > 0 ? (
          filteredEntries.map((entry, index) => {
            const mood = moods.find(m => m.type === entry.mood);
            return (
              <Animated.View key={entry.id} entering={FadeInDown.delay(300 + index * 60).duration(400)}>
                <View style={styles.entryCard}>
                  <View style={styles.entryHeader}>
                    <View style={styles.entryMood}>
                      <Text style={{ fontSize: 20 }}>{mood?.icon}</Text>
                      <Text style={[styles.entryMoodLabel, { color: mood?.color }]}>{mood?.label}</Text>
                    </View>
                    <Text style={styles.entryDate}>{getRelativeTime(entry.createdAt)}</Text>
                  </View>
                  <Text style={styles.entryContent} numberOfLines={4}>{entry.content}</Text>
                  <Text style={styles.entryDateFull}>{formatDate(entry.date)}</Text>
                </View>
              </Animated.View>
            );
          })
        ) : (
          <GlassCard style={styles.emptyCard}>
            <Text style={styles.emptyIcon}>📝</Text>
            <Text style={styles.emptyTitle}>Start Journaling</Text>
            <Text style={styles.emptyDesc}>Write your first entry to begin tracking your thoughts and moods</Text>
            <Button title="Write Entry" onPress={() => setShowEditor(true)} style={{ marginTop: 16 }} />
          </GlassCard>
        )}
      </ScrollView>

      {/* Editor Modal */}
      <Modal visible={showEditor} animationType="slide" presentationStyle="pageSheet">
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.modalContainer}>
          <SafeAreaView style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <TouchableOpacity onPress={() => setShowEditor(false)}>
                <Text style={styles.modalCancel}>Cancel</Text>
              </TouchableOpacity>
              <Text style={styles.modalTitle}>New Entry</Text>
              <TouchableOpacity onPress={handleSave} disabled={!selectedMood || !content.trim()}>
                <Text style={[styles.modalSave, (!selectedMood || !content.trim()) && { opacity: 0.3 }]}>Save</Text>
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.modalScroll}>
              <Text style={styles.modalLabel}>How are you feeling?</Text>
              <View style={styles.moodSelector}>
                {moods.map(m => (
                  <TouchableOpacity
                    key={m.type}
                    style={[styles.moodOption, selectedMood === m.type && { borderColor: m.color, backgroundColor: `${m.color}15` }]}
                    onPress={() => setSelectedMood(m.type)}
                  >
                    <Text style={{ fontSize: 28 }}>{m.icon}</Text>
                    <Text style={[styles.moodOptionLabel, selectedMood === m.type && { color: m.color }]}>{m.label}</Text>
                  </TouchableOpacity>
                ))}
              </View>

              <Text style={styles.modalLabel}>What's on your mind?</Text>
              <Text style={styles.prompt}>{prompt}</Text>
              <TextInput
                style={styles.editor}
                placeholder="Start writing..."
                placeholderTextColor={colors.textMuted}
                value={content}
                onChangeText={setContent}
                multiline
                textAlignVertical="top"
                autoFocus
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
  sectionLabel: { fontSize: 14, fontWeight: '600', color: colors.textSecondary, marginBottom: 12 },
  moodCard: { padding: 16, marginBottom: 16 },
  moodRow: { flexDirection: 'row', justifyContent: 'space-around' },
  moodItem: { alignItems: 'center', gap: 4 },
  moodCount: { fontSize: 16, fontWeight: '700', color: colors.text },
  searchContainer: { marginBottom: 16 },
  searchInput: {
    backgroundColor: colors.card, borderRadius: 12, padding: 14,
    fontSize: 15, color: colors.text, borderWidth: 1, borderColor: colors.cardBorder,
  },
  entryCard: {
    padding: 16, backgroundColor: colors.card, borderRadius: 16,
    borderWidth: 1, borderColor: colors.cardBorder, marginBottom: 10,
  },
  entryHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  entryMood: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  entryMoodLabel: { fontSize: 14, fontWeight: '600' },
  entryDate: { fontSize: 12, color: colors.textTertiary },
  entryContent: { fontSize: 14, color: colors.textSecondary, lineHeight: 20 },
  entryDateFull: { fontSize: 11, color: colors.textMuted, marginTop: 10 },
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
  modalLabel: { fontSize: 16, fontWeight: '600', color: colors.text, marginBottom: 12, marginTop: 8 },
  moodSelector: { flexDirection: 'row', gap: 8, marginBottom: 24 },
  moodOption: {
    flex: 1, alignItems: 'center', padding: 12, borderRadius: 12,
    backgroundColor: colors.card, borderWidth: 1.5, borderColor: colors.cardBorder, gap: 4,
  },
  moodOptionLabel: { fontSize: 10, fontWeight: '600', color: colors.textSecondary },
  prompt: { fontSize: 14, color: colors.primary, fontStyle: 'italic', marginBottom: 12 },
  editor: {
    backgroundColor: colors.card, borderRadius: 16, padding: 16,
    fontSize: 16, color: colors.text, minHeight: 200, borderWidth: 1, borderColor: colors.cardBorder,
    lineHeight: 24,
  },
});
