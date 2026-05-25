import React from 'react';
import { StyleSheet, Switch, Text, View } from 'react-native';
import { colors, spacing, typography } from '../../theme';
import { Input } from '../ui/Input';
import { DateRangeFilter } from './DateRangeFilter';

interface FilterBarProps {
  search?: string;
  onSearchChange?: (text: string) => void;
  searchPlaceholder?: string;
  fechaDesde?: string;
  fechaHasta?: string;
  onDateRangeChange?: (desde?: string, hasta?: string) => void;
  showDateRange?: boolean;
  lowStockOnly?: boolean;
  onLowStockToggle?: (value: boolean) => void;
  extra?: React.ReactNode;
}

export function FilterBar({
  search,
  onSearchChange,
  searchPlaceholder = 'Buscar...',
  fechaDesde,
  fechaHasta,
  onDateRangeChange,
  showDateRange,
  lowStockOnly,
  onLowStockToggle,
  extra,
}: FilterBarProps) {
  return (
    <View style={styles.wrap}>
      {onSearchChange !== undefined && (
        <Input
          value={search ?? ''}
          onChangeText={onSearchChange}
          placeholder={searchPlaceholder}
        />
      )}
      {showDateRange && onDateRangeChange && (
        <DateRangeFilter
          fechaDesde={fechaDesde}
          fechaHasta={fechaHasta}
          onChange={onDateRangeChange}
        />
      )}
      {onLowStockToggle !== undefined && (
        <View style={styles.switchRow}>
          <Text style={styles.switchLabel}>Solo stock bajo</Text>
          <Switch
            value={lowStockOnly}
            onValueChange={onLowStockToggle}
            trackColor={{ true: colors.warning }}
          />
        </View>
      )}
      {extra}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: spacing.md },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  switchLabel: { ...typography.body, color: colors.text },
});
