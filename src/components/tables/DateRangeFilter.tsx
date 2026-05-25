import React, { useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import dayjs from 'dayjs';
import { colors, spacing, typography } from '../../theme';
import { formatDate } from '../../utils/format';

interface DateRangeFilterProps {
  fechaDesde?: string;
  fechaHasta?: string;
  onChange: (desde?: string, hasta?: string) => void;
}

export function DateRangeFilter({
  fechaDesde,
  fechaHasta,
  onChange,
}: DateRangeFilterProps) {
  const [picker, setPicker] = useState<'desde' | 'hasta' | null>(null);

  const showPicker = (field: 'desde' | 'hasta') => setPicker(field);
  const hidePicker = () => setPicker(null);

  const currentDate = (field: 'desde' | 'hasta') => {
    const iso = field === 'desde' ? fechaDesde : fechaHasta;
    return iso ? new Date(iso) : new Date();
  };

  const onDateChange = (_: unknown, date?: Date) => {
    if (Platform.OS === 'android') {
      hidePicker();
    }
    if (!date || !picker) {
      return;
    }
    const iso = dayjs(date).startOf('day').toISOString();
    if (picker === 'desde') {
      onChange(iso, fechaHasta);
    } else {
      onChange(fechaDesde, iso);
    }
    if (Platform.OS === 'ios') {
      hidePicker();
    }
  };

  return (
    <View style={styles.row}>
      <Pressable style={styles.chip} onPress={() => showPicker('desde')}>
        <Text style={styles.chipLabel}>Desde</Text>
        <Text style={styles.chipValue}>
          {fechaDesde ? formatDate(fechaDesde) : '—'}
        </Text>
      </Pressable>
      <Pressable style={styles.chip} onPress={() => showPicker('hasta')}>
        <Text style={styles.chipLabel}>Hasta</Text>
        <Text style={styles.chipValue}>
          {fechaHasta ? formatDate(fechaHasta) : '—'}
        </Text>
      </Pressable>
      {(fechaDesde || fechaHasta) && (
        <Pressable onPress={() => onChange(undefined, undefined)}>
          <Text style={styles.clear}>Limpiar</Text>
        </Pressable>
      )}
      {picker && (
        <DateTimePicker
          value={currentDate(picker)}
          mode="date"
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          onChange={onDateChange}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, alignItems: 'center' },
  chip: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  chipLabel: { ...typography.caption, color: colors.textSecondary },
  chipValue: { ...typography.label, color: colors.text },
  clear: { ...typography.label, color: colors.primary },
});
