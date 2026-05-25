import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { colors, spacing, typography } from '../../theme';
import { EmptyState } from '../ui/EmptyState';

export interface DataTableColumn<T> {
  key: string;
  header: string;
  width?: number;
  render: (item: T) => React.ReactNode;
}

interface DataTableProps<T> {
  data: T[];
  columns: DataTableColumn<T>[];
  keyExtractor: (item: T) => string;
  emptyTitle?: string;
  emptyDescription?: string;
  onRowPress?: (item: T) => void;
}

export function DataTable<T>({
  data,
  columns,
  keyExtractor,
  emptyTitle = 'Sin registros',
  emptyDescription,
  onRowPress,
}: DataTableProps<T>) {
  if (!data.length) {
    return <EmptyState title={emptyTitle} description={emptyDescription} />;
  }

  return (
    <View style={styles.wrap}>
      <View style={styles.headerRow}>
        {columns.map(col => (
          <Text
            key={col.key}
            style={[styles.header, col.width ? { width: col.width } : styles.flex]}>
            {col.header}
          </Text>
        ))}
      </View>
      <FlatList
        data={data}
        keyExtractor={keyExtractor}
        scrollEnabled={false}
        renderItem={({ item }) => (
          <View
            style={styles.row}
            onTouchEnd={onRowPress ? () => onRowPress(item) : undefined}>
            {columns.map(col => (
              <View
                key={col.key}
                style={[col.width ? { width: col.width } : styles.flex]}>
                {col.render(item)}
              </View>
            ))}
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  headerRow: {
    flexDirection: 'row',
    backgroundColor: '#F1F5F9',
    padding: spacing.md,
    gap: spacing.sm,
  },
  header: { ...typography.caption, fontWeight: '700', color: colors.textSecondary },
  flex: { flex: 1 },
  row: {
    flexDirection: 'row',
    padding: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    gap: spacing.sm,
    alignItems: 'center',
  },
});
