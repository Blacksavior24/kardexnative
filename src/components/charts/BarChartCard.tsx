import React from 'react';
import { StyleSheet, Text, View, Dimensions } from 'react-native';
import { BarChart } from 'react-native-gifted-charts';
import { Card } from '../ui/Card';
import { SectionTitle } from '../ui/SectionTitle';
import { colors, typography } from '../../theme';
import type { MonthlyChartPoint } from '../../types/dashboard';
import { formatCurrency } from '../../utils/format';

interface BarChartCardProps {
  data: MonthlyChartPoint[];
}

export function BarChartCard({ data }: BarChartCardProps) {
  const width = Dimensions.get('window').width - 64;
  const maxVal = Math.max(
    ...data.flatMap(d => [d.ventas, d.compras]),
    1,
  );

  const barData = data.flatMap((d, i) => [
    {
      value: d.compras,
      label: i === 0 ? d.label : '',
      spacing: 2,
      labelWidth: 36,
      frontColor: colors.purchase,
    },
    {
      value: d.ventas,
      frontColor: colors.sale,
    },
  ]);

  return (
    <Card>
      <SectionTitle title="Compras vs Ventas (6 meses)" />
      <View style={styles.legend}>
        <View style={styles.legendItem}>
          <View style={[styles.dot, { backgroundColor: colors.purchase }]} />
          <Text style={styles.legendText}>Compras</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.dot, { backgroundColor: colors.sale }]} />
          <Text style={styles.legendText}>Ventas</Text>
        </View>
      </View>
      <BarChart
        data={barData}
        barWidth={14}
        spacing={18}
        roundedTop
        noOfSections={4}
        maxValue={maxVal * 1.2}
        width={width}
        height={180}
        yAxisLabelWidth={50}
        formatYLabel={v => `${Math.round(Number(v) / 100) * 100}`}
      />
      <View style={styles.labels}>
        {data.map(d => (
          <Text key={d.label} style={styles.monthLabel}>
            {d.label}
          </Text>
        ))}
      </View>
      <Text style={styles.footer}>
        Máx. ventas: {formatCurrency(Math.max(...data.map(d => d.ventas), 0))}
      </Text>
    </Card>
  );
}

const styles = StyleSheet.create({
  legend: { flexDirection: 'row', gap: 16, marginVertical: 8 },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  dot: { width: 10, height: 10, borderRadius: 5 },
  legendText: { ...typography.caption, color: colors.textSecondary },
  labels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 4,
    paddingHorizontal: 40,
  },
  monthLabel: { ...typography.caption, color: colors.muted, fontSize: 10 },
  footer: { ...typography.caption, color: colors.muted, marginTop: 8 },
});
