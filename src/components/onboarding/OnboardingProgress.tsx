import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, spacing, typography } from '../../theme';

interface OnboardingProgressProps {
  step: number;
  total: number;
  label: string;
}

export function OnboardingProgress({ step, total, label }: OnboardingProgressProps) {
  const pct = (step / total) * 100;
  return (
    <View style={styles.wrap}>
      <Text style={styles.label}>
        Paso {step} de {total} · {label}
      </Text>
      <View style={styles.track}>
        <View style={[styles.fill, { width: `${pct}%` }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginBottom: spacing.lg },
  label: { ...typography.caption, color: colors.textSecondary, marginBottom: spacing.xs },
  track: {
    height: 6,
    backgroundColor: colors.border,
    borderRadius: 3,
    overflow: 'hidden',
  },
  fill: { height: '100%', backgroundColor: colors.primary },
});
