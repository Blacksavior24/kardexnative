import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Card } from '../ui/Card';
import { colors, typography } from '../../theme';

interface StatCardProps {
  label: string;
  value: string;
  hint?: string;
  color?: string;
}

export function StatCard({ label, value, hint, color }: StatCardProps) {
  return (
    <Card style={styles.card}>
      <Text style={styles.label}>{label}</Text>
      <Text style={[styles.value, color ? { color } : null]}>{value}</Text>
      {hint ? <Text style={styles.hint}>{hint}</Text> : null}
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { flex: 1, minWidth: '45%' },
  label: { ...typography.caption, color: colors.textSecondary },
  value: { ...typography.title, color: colors.text, marginTop: 4 },
  hint: { ...typography.caption, color: colors.muted, marginTop: 2 },
});

export function StatGrid({ children }: { children: React.ReactNode }) {
  return <View style={gridStyles.grid}>{children}</View>;
}

const gridStyles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
});
