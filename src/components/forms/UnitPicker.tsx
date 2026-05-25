import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SUNAT_UNITS, SunatUnitCode } from '../../constants/sunatUnits';
import { colors, spacing, typography } from '../../theme';

interface UnitPickerProps {
  value: SunatUnitCode;
  onChange: (code: SunatUnitCode) => void;
}

export function UnitPicker({ value, onChange }: UnitPickerProps) {
  return (
    <View style={styles.wrap}>
      <Text style={styles.label}>Unidad de medida (SUNAT)</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View style={styles.row}>
          {SUNAT_UNITS.map(unit => {
            const selected = unit.codigo === value;
            return (
              <Pressable
                key={unit.codigo}
                style={[styles.chip, selected && styles.chipSelected]}
                onPress={() => onChange(unit.codigo)}>
                <Text style={[styles.chipCode, selected && styles.chipTextSelected]}>
                  {unit.codigo}
                </Text>
                <Text
                  style={[styles.chipName, selected && styles.chipTextSelected]}
                  numberOfLines={1}>
                  {unit.nombre}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: spacing.xs },
  label: { ...typography.label, color: colors.textSecondary },
  row: { flexDirection: 'row', gap: spacing.sm, paddingVertical: spacing.xs },
  chip: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    minWidth: 100,
  },
  chipSelected: { backgroundColor: colors.primary, borderColor: colors.primary },
  chipCode: { ...typography.label, fontWeight: '700', color: colors.text },
  chipName: { ...typography.caption, color: colors.textSecondary, maxWidth: 120 },
  chipTextSelected: { color: '#fff' },
});
