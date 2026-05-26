import React, { useMemo, useState } from 'react';
import { FlatList, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { ProductsStackParamList } from '../navigation/types';
import { Screen } from '../components/ui/Screen';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Loading } from '../components/ui/Loading';
import { FilterBar } from '../components/tables/FilterBar';
import { StockLabel } from '../components/ui/StockLabel';
import { useProducts } from '../hooks/useProducts';
import { useCategories } from '../hooks/useCategories';
import { formatCurrency } from '../utils/format';
import { isLowStock } from '../utils/stock';
import { colors, spacing, typography } from '../theme';

type Props = NativeStackScreenProps<ProductsStackParamList, 'ProductsList'>;

export function ProductsScreen({ navigation }: Props) {
  const [search, setSearch] = useState('');
  const [lowStockOnly, setLowStockOnly] = useState(false);
  const [categoryId, setCategoryId] = useState<string>();
  const filters = useMemo(
    () => ({ search, lowStockOnly, categoryId }),
    [search, lowStockOnly, categoryId],
  );
  const { products, loading, reload } = useProducts(filters);
  const { categories } = useCategories();

  const categoryName = (id?: string) =>
    categories.find(c => c.id === id)?.nombre;

  return (
    <Screen onRefresh={reload} refreshing={loading}>
      <View style={styles.header}>
        <Text style={styles.title}>Inventario</Text>
        <Pressable
          style={styles.fab}
          onPress={() => navigation.navigate('ProductForm')}>
          <Text style={styles.fabText}>+ Nuevo</Text>
        </Pressable>
      </View>

      <FilterBar
        search={search}
        onSearchChange={setSearch}
        searchPlaceholder="Buscar por nombre o código"
        lowStockOnly={lowStockOnly}
        onLowStockToggle={setLowStockOnly}
        extra={
          categories.length > 0 ? (
            <View>
              <Text style={styles.filterLabel}>Categoría</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                <View style={styles.chipRow}>
                  <CategoryChip
                    label="Todas"
                    active={!categoryId}
                    onPress={() => setCategoryId(undefined)}
                  />
                  {categories.map(c => (
                    <CategoryChip
                      key={c.id}
                      label={c.nombre}
                      active={categoryId === c.id}
                      onPress={() => setCategoryId(c.id)}
                    />
                  ))}
                </View>
              </ScrollView>
            </View>
          ) : null
        }
      />

      {loading && !products.length ? (
        <Loading />
      ) : (
        <FlatList
          data={products}
          keyExtractor={p => p.id}
          scrollEnabled={false}
          ListEmptyComponent={
            <Text style={styles.empty}>No hay productos registrados</Text>
          }
          renderItem={({ item }) => (
            <Card style={styles.card}>
              <View style={styles.row}>
                <Text style={styles.name}>{item.nombre}</Text>
                {isLowStock(item.stockActual, item.stockMinimo) && (
                  <Badge label="Bajo" variant="warning" />
                )}
              </View>
              {item.codigo ? (
                <Text style={styles.code}>{item.codigo}</Text>
              ) : null}
              {item.categoryId ? (
                <Badge label={categoryName(item.categoryId) ?? 'Categoría'} variant="neutral" />
              ) : null}
              <StockLabel
                stock={item.stockActual}
                unidadNombre={item.unidadNombre}
                stockMinimo={item.stockMinimo}
              />
              <Text style={styles.meta}>
                Costo prom.: {formatCurrency(item.costoPromedio)} ·{' '}
                {item.unidadCodigo}
                {item.precioVenta != null
                  ? ` · Venta: ${formatCurrency(item.precioVenta)}`
                  : ''}
              </Text>
            </Card>
          )}
        />
      )}
    </Screen>
  );
}

function CategoryChip({
  label,
  active,
  onPress,
}: {
  label: string;
  active: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      style={[chipStyles.chip, active && chipStyles.active]}
      onPress={onPress}>
      <Text style={[chipStyles.text, active && chipStyles.textActive]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: { ...typography.title, color: colors.text },
  fab: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: 8,
  },
  fabText: { color: '#fff', fontWeight: '600' },
  filterLabel: { ...typography.caption, color: colors.textSecondary, marginBottom: spacing.xs },
  chipRow: { flexDirection: 'row', gap: spacing.sm, marginBottom: spacing.sm },
  card: { marginBottom: spacing.sm, gap: spacing.xs },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  name: { ...typography.subtitle, color: colors.text },
  code: { ...typography.caption, color: colors.muted },
  meta: { ...typography.caption, color: colors.textSecondary, marginTop: 4 },
  empty: { ...typography.body, color: colors.muted, textAlign: 'center', padding: 24 },
});

const chipStyles = StyleSheet.create({
  chip: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  active: { backgroundColor: colors.primary, borderColor: colors.primary },
  text: { fontSize: 12, color: colors.textSecondary },
  textActive: { color: '#fff' },
});
