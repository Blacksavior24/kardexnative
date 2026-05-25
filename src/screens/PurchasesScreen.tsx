import React, { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { PurchasesStackParamList } from '../navigation/types';
import { Screen } from '../components/ui/Screen';
import { Loading } from '../components/ui/Loading';
import { FilterBar } from '../components/tables/FilterBar';
import { DataTable } from '../components/tables/DataTable';
import { usePurchases } from '../hooks/usePurchases';
import { formatCurrency, formatDate } from '../utils/format';
import { colors, typography } from '../theme';
import type { Purchase } from '../types/purchase';

type Props = NativeStackScreenProps<PurchasesStackParamList, 'PurchasesList'>;

export function PurchasesScreen({ navigation }: Props) {
  const [search, setSearch] = useState('');
  const [fechaDesde, setFechaDesde] = useState<string>();
  const [fechaHasta, setFechaHasta] = useState<string>();

  const filters = useMemo(
    () => ({ search, fechaDesde, fechaHasta }),
    [search, fechaDesde, fechaHasta],
  );
  const { purchases, loading, reload } = usePurchases(filters);

  const columns = [
    {
      key: 'fecha',
      header: 'Fecha',
      width: 90,
      render: (p: Purchase) => (
        <Text style={cell}>{formatDate(p.fecha)}</Text>
      ),
    },
    {
      key: 'proveedor',
      header: 'Proveedor',
      render: (p: Purchase) => (
        <Text style={cell} numberOfLines={1}>
          {p.proveedor ?? '—'}
        </Text>
      ),
    },
    {
      key: 'lineas',
      header: 'Items',
      width: 50,
      render: (p: Purchase) => <Text style={cell}>{p.lineas.length}</Text>,
    },
    {
      key: 'total',
      header: 'Total',
      width: 90,
      render: (p: Purchase) => (
        <Text style={cellBold}>{formatCurrency(p.total)}</Text>
      ),
    },
  ];

  return (
    <Screen onRefresh={reload} refreshing={loading}>
      <View style={styles.header}>
        <Text style={styles.title}>Compras</Text>
        <Pressable
          style={styles.fab}
          onPress={() => navigation.navigate('PurchaseForm')}>
          <Text style={styles.fabText}>+ Nueva</Text>
        </Pressable>
      </View>

      <FilterBar
        search={search}
        onSearchChange={setSearch}
        searchPlaceholder="Buscar proveedor o número"
        showDateRange
        fechaDesde={fechaDesde}
        fechaHasta={fechaHasta}
        onDateRangeChange={(d, h) => {
          setFechaDesde(d);
          setFechaHasta(h);
        }}
      />

      {loading && !purchases.length ? (
        <Loading />
      ) : (
        <DataTable
          data={purchases}
          columns={columns}
          keyExtractor={p => p.id}
          emptyTitle="Sin compras"
          emptyDescription="Registra una compra para aumentar el stock"
        />
      )}
    </Screen>
  );
}

const cell = { fontSize: 13, color: colors.text };
const cellBold = { fontSize: 13, color: colors.text, fontWeight: '600' as const };
const styles = StyleSheet.create({
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { ...typography.title, color: colors.text },
  fab: {
    backgroundColor: colors.purchase,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  fabText: { color: '#fff', fontWeight: '600' },
});
