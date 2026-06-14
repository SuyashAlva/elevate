import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Share } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { colors } from '../../src/theme/colors';
import { GlassCard } from '../../src/components/ui/GlassCard';
import { getDailyQuote, quotes } from '../../src/data/quotes';

const tips = [
  { icon: '🌅', title: 'Wake Up Early', desc: 'Early risers have 3x more productive hours before noon.' },
  { icon: '📵', title: 'Digital Detox', desc: 'Try 1 hour without your phone each morning. It transforms focus.' },
  { icon: '🧊', title: 'Cold Exposure', desc: 'Cold showers boost dopamine by 250%. Try 30 seconds.' },
  { icon: '📚', title: 'Read Daily', desc: '15 minutes a day = 20 books per year of compound knowledge.' },
  { icon: '🏋️', title: 'Move Your Body', desc: 'Exercise is the single best thing for brain performance.' },
  { icon: '🧘', title: 'Meditate', desc: '10 minutes of meditation = sharper focus for 4+ hours.' },
  { icon: '💤', title: 'Sleep 7-9 Hours', desc: 'Sleep debt reduces cognitive function by up to 40%.' },
  { icon: '🥗', title: 'Eat Clean', desc: 'Nutrition directly affects your energy, mood, and focus.' },
];

const stories = [
  { name: 'Marcus', achievement: 'Lost 30 lbs in 6 months', story: 'Started with just 10 minutes of walking. Small habits compound.' },
  { name: 'Sarah', achievement: 'Doubled income in 1 year', story: 'Dedicated 1 hour daily to learning new skills. Consistency wins.' },
  { name: 'James', achievement: '365-day meditation streak', story: 'Started with just 2 minutes. Now meditates 30 minutes daily.' },
  { name: 'Priya', achievement: 'Launched a startup', story: 'Used daily goal-setting and deep work blocks to ship in 90 days.' },
];

export default function MotivationScreen() {
  const todayQuote = getDailyQuote();
  const [currentQuoteIndex, setCurrentQuoteIndex] = useState(0);

  const handleShare = async (text: string, author: string) => {
    try {
      await Share.share({ message: `"${text}" — ${author}\n\nShared from Cupi Reset 🚀` });
    } catch {}
  };

  const randomQuote = () => {
    const idx = Math.floor(Math.random() * quotes.length);
    setCurrentQuoteIndex(idx);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        <Animated.View entering={FadeInDown.delay(100).duration(500)}>
          <Text style={styles.title}>Motivation</Text>
          <Text style={styles.subtitle}>Fuel for your journey</Text>
        </Animated.View>

        {/* Daily Quote */}
        <Animated.View entering={FadeInDown.delay(200).duration(500)}>
          <GlassCard style={styles.quoteCard}>
            <Text style={styles.quoteLabel}>✨ DAILY QUOTE</Text>
            <Text style={styles.quoteText}>"{todayQuote.text}"</Text>
            <Text style={styles.quoteAuthor}>— {todayQuote.author}</Text>
            <TouchableOpacity style={styles.shareBtn} onPress={() => handleShare(todayQuote.text, todayQuote.author)}>
              <Text style={styles.shareBtnText}>📤 Share</Text>
            </TouchableOpacity>
          </GlassCard>
        </Animated.View>

        {/* Random Quote Generator */}
        <Animated.View entering={FadeInDown.delay(300).duration(500)}>
          <GlassCard style={styles.randomCard}>
            <Text style={styles.randomQuote}>"{quotes[currentQuoteIndex].text}"</Text>
            <Text style={styles.randomAuthor}>— {quotes[currentQuoteIndex].author}</Text>
            <TouchableOpacity style={styles.newQuoteBtn} onPress={randomQuote}>
              <Text style={styles.newQuoteBtnText}>🔄 New Quote</Text>
            </TouchableOpacity>
          </GlassCard>
        </Animated.View>

        {/* Productivity Tips */}
        <Animated.View entering={FadeInDown.delay(400).duration(500)}>
          <Text style={styles.sectionTitle}>💡 Productivity Tips</Text>
          {tips.map((tip, i) => (
            <View key={i} style={styles.tipCard}>
              <Text style={{ fontSize: 28 }}>{tip.icon}</Text>
              <View style={styles.tipContent}>
                <Text style={styles.tipTitle}>{tip.title}</Text>
                <Text style={styles.tipDesc}>{tip.desc}</Text>
              </View>
            </View>
          ))}
        </Animated.View>

        {/* Success Stories */}
        <Animated.View entering={FadeInDown.delay(500).duration(500)}>
          <Text style={[styles.sectionTitle, { marginTop: 24 }]}>🌟 Success Stories</Text>
          {stories.map((story, i) => (
            <GlassCard key={i} style={styles.storyCard}>
              <View style={styles.storyHeader}>
                <View style={styles.storyAvatar}>
                  <Text style={styles.storyAvatarText}>{story.name[0]}</Text>
                </View>
                <View>
                  <Text style={styles.storyName}>{story.name}</Text>
                  <Text style={styles.storyAchievement}>{story.achievement}</Text>
                </View>
              </View>
              <Text style={styles.storyText}>"{story.story}"</Text>
            </GlassCard>
          ))}
        </Animated.View>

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
  sectionTitle: { fontSize: 18, fontWeight: '700', color: colors.text, marginBottom: 12 },
  quoteCard: { padding: 24, alignItems: 'center', marginBottom: 16 },
  quoteLabel: { fontSize: 11, fontWeight: '700', color: colors.primary, letterSpacing: 2, marginBottom: 12 },
  quoteText: { fontSize: 18, color: colors.text, fontWeight: '600', textAlign: 'center', lineHeight: 26, fontStyle: 'italic', marginBottom: 8 },
  quoteAuthor: { fontSize: 14, color: colors.textTertiary, marginBottom: 16 },
  shareBtn: { backgroundColor: colors.accentSoft, paddingHorizontal: 16, paddingVertical: 8, borderRadius: 8 },
  shareBtnText: { fontSize: 14, fontWeight: '600', color: colors.primary },
  randomCard: { padding: 20, alignItems: 'center', marginBottom: 24 },
  randomQuote: { fontSize: 15, color: colors.text, textAlign: 'center', lineHeight: 22, fontStyle: 'italic', marginBottom: 8 },
  randomAuthor: { fontSize: 13, color: colors.textTertiary, marginBottom: 12 },
  newQuoteBtn: { backgroundColor: colors.card, paddingHorizontal: 16, paddingVertical: 8, borderRadius: 8, borderWidth: 1, borderColor: colors.cardBorder },
  newQuoteBtnText: { fontSize: 13, fontWeight: '600', color: colors.text },
  tipCard: {
    flexDirection: 'row', alignItems: 'center', gap: 14, padding: 14,
    backgroundColor: colors.card, borderRadius: 14, borderWidth: 1, borderColor: colors.cardBorder, marginBottom: 8,
  },
  tipContent: { flex: 1 },
  tipTitle: { fontSize: 15, fontWeight: '600', color: colors.text },
  tipDesc: { fontSize: 12, color: colors.textSecondary, marginTop: 2, lineHeight: 17 },
  storyCard: { padding: 16, marginBottom: 12 },
  storyHeader: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 10 },
  storyAvatar: { width: 40, height: 40, borderRadius: 20, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
  storyAvatarText: { fontSize: 18, fontWeight: '700', color: '#000' },
  storyName: { fontSize: 15, fontWeight: '700', color: colors.text },
  storyAchievement: { fontSize: 12, color: colors.success, fontWeight: '600' },
  storyText: { fontSize: 14, color: colors.textSecondary, lineHeight: 20, fontStyle: 'italic' },
});
