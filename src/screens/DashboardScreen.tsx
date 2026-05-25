import React, { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { DatePeriod } from '../types/common';
import { Screen } from '../components/ui/Screen';
import { Loading } from '../components/ui/Loading';
import { StatCard, StatGrid } from '../components/charts/StatCard';
import { BarChartCard } from '../components/charts/BarChartCard';
import { PieChartCard } from '../components/charts/PieChartCard';
import { useDashboard } from '../hooks/useDashboard';
import { formatCurrency } from '../utils/format';
import { colors, spacing, typography } from '../theme';

const PERIODS: { key: DatePeriod; label: string }[] = [
  { key: 'today', label: 'Hoy' },
  { key: 'month', label: 'Mes' },
  { key: 'all', label: 'Todo' },
];

export function DashboardScreen() {
  const [period, setPeriod] = useState<DatePeriod>('month');
  const dashboardQuery = useMemo(() => ({ period }), [period]);
  const { data, loading, reload } = useDashboard(dashboardQuery);

  if (loading && !data) {
    return <Loading />;
  }

  const kpis = data?.kpis;

  return (
    <Screen onRefresh={reload} refreshing={loading}>
      <Text style={styles.title}>Panel de negocio</Text>
      <Text style={styles.subtitle}>
        Controla ventas, compras y si tu negocio genera margen
      </Text>

      <View style={styles.periodRow}>
        {PERIODS.map(p => (
          <Pressable
            key={p.key}
            style={[styles.periodChip, period === p.key && styles.periodActive]}
            onPress={() => setPeriod(p.key)}>
            <Text
              style={[
                styles.periodText,
                period === p.key && styles.periodTextActive,
              ]}>
              {p.label}
            </Text>
          </Pressable>
        ))}
      </View>

      {kpis && (
        <StatGrid>
          <StatCard
            label="Ventas"
            value={formatCurrency(kpis.totalVentas)}
            color={colors.sale}
          />
          <StatCard
            label="Compras"
            value={formatCurrency(kpis.totalCompras)}
            color={colors.purchase}
          />
          <StatCard
            label="Margen bruto"
            value={formatCurrency(kpis.margenBruto)}
            hint={kpis.margenBruto >= 0 ? 'Ganancia estimada' : 'Pérdida estimada'}
            color={kpis.margenBruto >= 0 ? colors.success : colors.danger}
          />
          <StatCard
            label="Valor inventario"
            value={formatCurrency(kpis.valorInventario)}
          />
          <StatCard
            label="Stock bajo"
            value={String(kpis.productosStockBajo)}
            hint="Productos bajo mínimo"
            color={kpis.productosStockBajo > 0 ? colors.warning : colors.text}
          />
        </StatGrid>
      )}

      {data?.monthlyChart && <BarChartCard data={data.monthlyChart} />}
      {data?.topProducts && <PieChartCard data={data.topProducts} />}
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { ...typography.title, color: colors.text },
  subtitle: { ...typography.body, color: colors.textSecondary, marginBottom: spacing.sm },
  periodRow: { flexDirection: 'row', gap: spacing.sm },
  periodChip: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: 20,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  periodActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  periodText: { ...typography.label, color: colors.textSecondary },
  periodTextActive: { color: '#fff' },
});
