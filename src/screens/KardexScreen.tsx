import React, { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Screen } from '../components/ui/Screen';
import { Loading } from '../components/ui/Loading';
import { FilterBar } from '../components/tables/FilterBar';
import { DataTable } from '../components/tables/DataTable';
import { Badge } from '../components/ui/Badge';
import { useKardex } from '../hooks/useKardex';
import { useProducts } from '../hooks/useProducts';
import type { KardexMovement, KardexMovementType } from '../types/kardex';
import { formatCurrency, formatDate } from '../utils/format';
import { colors, spacing, typography } from '../theme';

export function KardexScreen() {
  const [search, setSearch] = useState('');
  const [fechaDesde, setFechaDesde] = useState<string>();
  const [fechaHasta, setFechaHasta] = useState<string>();
  const [productId, setProductId] = useState<string>();
  const [tipo, setTipo] = useState<KardexMovementType | undefined>();

  const filters = useMemo(
    () => ({ search, fechaDesde, fechaHasta, productId, tipo }),
    [search, fechaDesde, fechaHasta, productId, tipo],
  );
  const { movements, loading, reload } = useKardex(filters);
  const { products } = useProducts();

  const columns = [
    {
      key: 'fecha',
      header: 'Fecha',
      width: 88,
      render: (m: KardexMovement) => (
        <Text style={cell}>{formatDate(m.fecha)}</Text>
      ),
    },
    {
      key: 'producto',
      header: 'Producto',
      render: (m: KardexMovement) => (
        <Text style={cell} numberOfLines={2}>
          {m.productNombre}
        </Text>
      ),
    },
    {
      key: 'tipo',
      header: 'Tipo',
      width: 72,
      render: (m: KardexMovement) => (
        <Badge
          label={m.tipo}
          variant={m.tipo === 'COMPRA' ? 'purchase' : 'sale'}
        />
      ),
    },
    {
      key: 'mov',
      header: 'E/S',
      width: 56,
      render: (m: KardexMovement) => (
        <Text style={cell}>
          {m.cantidadEntrada > 0 ? `+${m.cantidadEntrada}` : `-${m.cantidadSalida}`}
        </Text>
      ),
    },
    {
      key: 'saldo',
      header: 'Saldo',
      width: 56,
      render: (m: KardexMovement) => <Text style={cell}>{m.saldoCantidad}</Text>,
    },
  ];

  return (
    <Screen onRefresh={reload} refreshing={loading}>
      <Text style={styles.title}>Movimientos kardex</Text>
      <Text style={styles.subtitle}>
        Historial de entradas y salidas con fecha y saldo
      </Text>

      <FilterBar
        search={search}
        onSearchChange={setSearch}
        searchPlaceholder="Buscar producto"
        showDateRange
        fechaDesde={fechaDesde}
        fechaHasta={fechaHasta}
        onDateRangeChange={(d, h) => {
          setFechaDesde(d);
          setFechaHasta(h);
        }}
        extra={
          <View style={styles.filtersExtra}>
            <View style={styles.typeRow}>
              <FilterChip
                label="Todos"
                active={!tipo}
                onPress={() => setTipo(undefined)}
              />
              <FilterChip
                label="Compras"
                active={tipo === 'COMPRA'}
                onPress={() => setTipo('COMPRA')}
              />
              <FilterChip
                label="Ventas"
                active={tipo === 'VENTA'}
                onPress={() => setTipo('VENTA')}
              />
            </View>
            <Text style={styles.filterLabel}>Producto</Text>
            <View style={styles.typeRow}>
              <FilterChip
                label="Todos"
                active={!productId}
                onPress={() => setProductId(undefined)}
              />
              {products.slice(0, 6).map(p => (
                <FilterChip
                  key={p.id}
                  label={p.nombre.slice(0, 12)}
                  active={productId === p.id}
                  onPress={() => setProductId(p.id)}
                />
              ))}
            </View>
          </View>
        }
      />

      {loading && !movements.length ? (
        <Loading />
      ) : (
        <>
          <DataTable
            data={movements}
            columns={columns}
            keyExtractor={m => m.id}
            emptyTitle="Sin movimientos"
            emptyDescription="Las compras y ventas generan registros automáticos"
          />
          {movements.length > 0 && (
            <Text style={styles.footer}>
              Último saldo valor (referencia):{' '}
              {formatCurrency(movements[0]?.saldoValor ?? 0)}
            </Text>
          )}
        </>
      )}
    </Screen>
  );
}

function FilterChip({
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

const cell = { fontSize: 12, color: colors.text };
const styles = StyleSheet.create({
  title: { ...typography.title, color: colors.text },
  subtitle: { ...typography.body, color: colors.textSecondary },
  filtersExtra: { gap: spacing.sm },
  filterLabel: { ...typography.caption, color: colors.textSecondary },
  typeRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  footer: { ...typography.caption, color: colors.muted, textAlign: 'center' },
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
