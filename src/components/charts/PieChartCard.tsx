import React, { useCallback } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { PieChart } from 'react-native-gifted-charts';
import { Card } from '../ui/Card';
import { SectionTitle } from '../ui/SectionTitle';
import { colors, typography } from '../../theme';
import type { ProductSalesSlice } from '../../types/dashboard';
import { formatCurrency } from '../../utils/format';
import { EmptyState } from '../ui/EmptyState';

const CHART_COLORS = [
  colors.primary,
  colors.sale,
  colors.purchase,
  colors.warning,
  '#0EA5E9',
];

function PieCenterLabel({ total }: { total: number }) {
  return (
    <View style={centerStyles.wrap}>
      <Text style={centerStyles.title}>Total</Text>
      <Text style={centerStyles.value}>{formatCurrency(total)}</Text>
    </View>
  );
}

const centerStyles = StyleSheet.create({
  wrap: { alignItems: 'center' },
  title: { ...typography.caption, color: colors.textSecondary },
  value: { ...typography.label, fontWeight: '700', color: colors.text },
});

interface PieChartCardProps {
  data: ProductSalesSlice[];
}

export function PieChartCard({ data }: PieChartCardProps) {
  const total = data.reduce((s, d) => s + d.value, 0);
  const renderCenter = useCallback(
    () => <PieCenterLabel total={total} />,
    [total],
  );

  if (!data.length) {
    return (
      <Card>
        <SectionTitle title="Top productos vendidos" />
        <EmptyState title="Sin ventas en el periodo" />
      </Card>
    );
  }

  const pieData = data.map((d, i) => ({
    value: d.value,
    text: d.label.slice(0, 8),
    color: CHART_COLORS[i % CHART_COLORS.length],
  }));

  return (
    <Card>
      <SectionTitle title="Top productos vendidos" />
      <View style={styles.center}>
        <PieChart
          data={pieData}
          donut
          radius={90}
          innerRadius={55}
          centerLabelComponent={renderCenter}
        />
      </View>
      <View style={styles.list}>
        {data.map((d, i) => (
          <View key={d.label} style={styles.listRow}>
            <View
              style={[styles.dot, { backgroundColor: CHART_COLORS[i % CHART_COLORS.length] }]}
            />
            <Text style={styles.listLabel} numberOfLines={1}>
              {d.label}
            </Text>
            <Text style={styles.listValue}>{formatCurrency(d.value)}</Text>
          </View>
        ))}
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  center: { alignItems: 'center', marginVertical: 12 },
  list: { gap: 8, marginTop: 8 },
  listRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  dot: { width: 10, height: 10, borderRadius: 5 },
  listLabel: { ...typography.body, flex: 1, color: colors.text },
  listValue: { ...typography.label, color: colors.textSecondary },
});
