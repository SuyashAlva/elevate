import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { colors } from '../../src/theme/colors';
import { useStockStore } from '../../src/store/useStockStore';
import { GlassCard } from '../../src/components/ui/GlassCard';

const { width } = Dimensions.get('window');
const CHART_W = width - 80;
const CHART_H = 180;

export default function StockScreen() {
  const { portfolioValue, history, updateStock, getGainToday, getGainPercent, getTotalGain } = useStockStore();

  useEffect(() => {
    updateStock();
  }, []);

  const gainToday = getGainToday();
  const gainPercent = getGainPercent();
  const totalGain = getTotalGain();

  // Build chart path
  const chartData = history.slice(-30);
  const minVal = Math.min(...chartData.map(d => d.value)) * 0.95;
  const maxVal = Math.max(...chartData.map(d => d.value)) * 1.05;
  const range = maxVal - minVal || 1;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        <Animated.View entering={FadeInDown.delay(100).duration(500)}>
          <Text style={styles.title}>Life Stock™</Text>
          <Text style={styles.subtitle}>Your personal growth portfolio</Text>
        </Animated.View>

        {/* Portfolio Value */}
        <Animated.View entering={FadeInDown.delay(200).duration(500)}>
          <GlassCard style={styles.portfolioCard}>
            <LinearGradient
              colors={['rgba(0,210,106,0.08)', 'rgba(0,210,106,0.02)']}
              style={StyleSheet.absoluteFill}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            />
            <Text style={styles.portfolioLabel}>Portfolio Value</Text>
            <Text style={styles.portfolioValue}>${portfolioValue.toFixed(2)}</Text>
            <View style={styles.gainRow}>
              <View style={[styles.gainBadge, { backgroundColor: colors.successSoft }]}>
                <Text style={styles.gainText}>
                  📈 +{gainPercent.toFixed(2)}% all time
                </Text>
              </View>
              <View style={[styles.gainBadge, { backgroundColor: gainToday >= 0 ? colors.successSoft : colors.errorSoft }]}>
                <Text style={[styles.gainText, { color: gainToday >= 0 ? colors.success : colors.error }]}>
                  {gainToday >= 0 ? '▲' : '▼'} ${Math.abs(gainToday).toFixed(2)} today
                </Text>
              </View>
            </View>
          </GlassCard>
        </Animated.View>

        {/* Chart */}
        <Animated.View entering={FadeInDown.delay(300).duration(500)}>
          <GlassCard style={styles.chartCard}>
            <Text style={styles.chartTitle}>Growth Chart (30 Days)</Text>
            <View style={styles.chart}>
              {chartData.map((point, i) => {
                const x = (i / (chartData.length - 1)) * CHART_W;
                const normalized = (point.value - minVal) / range;
                const height = Math.max(normalized * CHART_H, 2);
                return (
                  <View
                    key={i}
                    style={[
                      styles.chartBar,
                      {
                        height,
                        backgroundColor: point.change >= 0 ? colors.success : colors.error,
                      },
                    ]}
                  />
                );
              })}
            </View>
            <View style={styles.chartLabels}>
              <Text style={styles.chartLabel}>${minVal.toFixed(0)}</Text>
              <Text style={styles.chartLabel}>${maxVal.toFixed(0)}</Text>
            </View>
          </GlassCard>
        </Animated.View>

        {/* Stats */}
        <Animated.View entering={FadeInDown.delay(400).duration(500)} style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statIcon}>💰</Text>
            <Text style={styles.statValue}>${totalGain.toFixed(2)}</Text>
            <Text style={styles.statLabel}>Total Gain</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statIcon}>📊</Text>
            <Text style={styles.statValue}>{chartData.length}</Text>
            <Text style={styles.statLabel}>Trading Days</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statIcon}>🏆</Text>
            <Text style={styles.statValue}>${Math.max(...chartData.map(d => d.value)).toFixed(0)}</Text>
            <Text style={styles.statLabel}>All-Time High</Text>
          </View>
        </Animated.View>

        {/* Disclaimer */}
        <Animated.View entering={FadeInDown.delay(500).duration(500)}>
          <GlassCard style={styles.disclaimerCard}>
            <Text style={styles.disclaimerIcon}>ℹ️</Text>
            <Text style={styles.disclaimerText}>
              Life Stock™ is a motivational gamification feature. It represents your personal growth trajectory, not real financial data. Your "portfolio" grows as you complete habits, tasks, and goals. No real money is involved.
            </Text>
          </GlassCard>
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
  portfolioCard: { padding: 24, marginBottom: 16, overflow: 'hidden', alignItems: 'center' },
  portfolioLabel: { fontSize: 14, fontWeight: '600', color: colors.textSecondary, marginBottom: 8 },
  portfolioValue: { fontSize: 42, fontWeight: '800', color: colors.success },
  gainRow: { flexDirection: 'row', gap: 8, marginTop: 12 },
  gainBadge: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8 },
  gainText: { fontSize: 12, fontWeight: '700', color: colors.success },
  chartCard: { padding: 18, marginBottom: 16 },
  chartTitle: { fontSize: 15, fontWeight: '600', color: colors.text, marginBottom: 14 },
  chart: { flexDirection: 'row', alignItems: 'flex-end', gap: 2, height: CHART_H },
  chartBar: { flex: 1, borderRadius: 2, minHeight: 2 },
  chartLabels: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 },
  chartLabel: { fontSize: 11, color: colors.textTertiary },
  statsRow: { flexDirection: 'row', gap: 10, marginBottom: 16 },
  statCard: {
    flex: 1, padding: 14, backgroundColor: colors.card, borderRadius: 16,
    borderWidth: 1, borderColor: colors.cardBorder, alignItems: 'center', gap: 4,
  },
  statIcon: { fontSize: 22 },
  statValue: { fontSize: 16, fontWeight: '800', color: colors.text },
  statLabel: { fontSize: 10, color: colors.textSecondary, fontWeight: '500' },
  disclaimerCard: { padding: 16, flexDirection: 'row', gap: 10, alignItems: 'flex-start' },
  disclaimerIcon: { fontSize: 18 },
  disclaimerText: { flex: 1, fontSize: 12, color: colors.textTertiary, lineHeight: 18 },
});
