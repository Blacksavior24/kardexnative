import React, { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { SalesStackParamList } from '../navigation/types';
import { Screen } from '../components/ui/Screen';
import { Loading } from '../components/ui/Loading';
import { FilterBar } from '../components/tables/FilterBar';
import { DataTable } from '../components/tables/DataTable';
import { useSales } from '../hooks/useSales';
import { formatCurrency, formatDate } from '../utils/format';
import { colors, typography } from '../theme';
import type { Sale } from '../types/sale';

type Props = NativeStackScreenProps<SalesStackParamList, 'SalesList'>;

export function SalesScreen({ navigation }: Props) {
  const [search, setSearch] = useState('');
  const [fechaDesde, setFechaDesde] = useState<string>();
  const [fechaHasta, setFechaHasta] = useState<string>();

  const filters = useMemo(
    () => ({ search, fechaDesde, fechaHasta }),
    [search, fechaDesde, fechaHasta],
  );
  const { sales, loading, reload } = useSales(filters);

  const columns = [
    {
      key: 'fecha',
      header: 'Fecha',
      width: 90,
      render: (s: Sale) => <Text style={cell}>{formatDate(s.fecha)}</Text>,
    },
    {
      key: 'cliente',
      header: 'Cliente',
      render: (s: Sale) => (
        <Text style={cell} numberOfLines={1}>
          {s.cliente ?? '—'}
        </Text>
      ),
    },
    {
      key: 'lineas',
      header: 'Items',
      width: 50,
      render: (s: Sale) => <Text style={cell}>{s.lineas.length}</Text>,
    },
    {
      key: 'total',
      header: 'Total',
      width: 90,
      render: (s: Sale) => (
        <Text style={cellBold}>{formatCurrency(s.total)}</Text>
      ),
    },
  ];

  return (
    <Screen onRefresh={reload} refreshing={loading}>
      <View style={styles.header}>
        <Text style={styles.title}>Ventas</Text>
        <Pressable
          style={styles.fab}
          onPress={() => navigation.navigate('SaleForm')}>
          <Text style={styles.fabText}>+ Nueva</Text>
        </Pressable>
      </View>

      <FilterBar
        search={search}
        onSearchChange={setSearch}
        searchPlaceholder="Buscar cliente o número"
        showDateRange
        fechaDesde={fechaDesde}
        fechaHasta={fechaHasta}
        onDateRangeChange={(d, h) => {
          setFechaDesde(d);
          setFechaHasta(h);
        }}
      />

      {loading && !sales.length ? (
        <Loading />
      ) : (
        <DataTable
          data={sales}
          columns={columns}
          keyExtractor={s => s.id}
          emptyTitle="Sin ventas"
          emptyDescription="Registra una venta para descontar stock"
        />
      )}
    </Screen>
  );
}

const cell = { fontSize: 13, color: colors.text };
const cellBold = { fontSize: 13, color: colors.sale, fontWeight: '600' as const };
const styles = StyleSheet.create({
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { ...typography.title, color: colors.text },
  fab: {
    backgroundColor: colors.sale,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  fabText: { color: '#fff', fontWeight: '600' },
});
