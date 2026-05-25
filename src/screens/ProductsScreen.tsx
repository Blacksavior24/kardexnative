import React, { useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { ProductsStackParamList } from '../navigation/types';
import { Screen } from '../components/ui/Screen';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Loading } from '../components/ui/Loading';
import { FilterBar } from '../components/tables/FilterBar';
import { StockLabel } from '../components/ui/StockLabel';
import { useProducts } from '../hooks/useProducts';
import { formatCurrency } from '../utils/format';
import { isLowStock } from '../utils/stock';
import { colors, spacing, typography } from '../theme';

type Props = NativeStackScreenProps<ProductsStackParamList, 'ProductsList'>;

export function ProductsScreen({ navigation }: Props) {
  const [search, setSearch] = useState('');
  const [lowStockOnly, setLowStockOnly] = useState(false);
  const filters = useMemo(
    () => ({ search, lowStockOnly }),
    [search, lowStockOnly],
  );
  const { products, loading, reload } = useProducts(filters);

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
  card: { marginBottom: spacing.sm },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  name: { ...typography.subtitle, color: colors.text },
  code: { ...typography.caption, color: colors.muted },
  meta: { ...typography.caption, color: colors.textSecondary, marginTop: 4 },
  empty: { ...typography.body, color: colors.muted, textAlign: 'center', padding: 24 },
});
