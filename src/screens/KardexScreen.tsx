import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Screen } from '../components/ui/Screen';
import { Loading } from '../components/ui/Loading';
import { FilterBar } from '../components/tables/FilterBar';
import { DataTable } from '../components/tables/DataTable';
import { Badge } from '../components/ui/Badge';
import { ProductSelectModal } from '../components/pickers/ProductSelectModal';
import { useKardex } from '../hooks/useKardex';
import { useProducts } from '../hooks/useProducts';
import type { KardexMovement, KardexMovementType } from '../types/kardex';
import { formatCurrency, formatDate } from '../utils/format';
import { useLayout } from '../hooks/useLayout';
import { colors, spacing, typography } from '../theme';

function kardexBadgeVariant(
  tipo: KardexMovementType,
): 'neutral' | 'purchase' | 'sale' {
  if (tipo === 'INICIAL') return 'neutral';
  if (tipo === 'COMPRA') return 'purchase';
  return 'sale';
}

export function KardexScreen() {
  const { isCompact } = useLayout();
  const [search, setSearch] = useState('');
  const [fechaDesde, setFechaDesde] = useState<string>();
  const [fechaHasta, setFechaHasta] = useState<string>();
  const [productId, setProductId] = useState<string>();
  const [tipo, setTipo] = useState<KardexMovementType | undefined>();
  const [pickerOpen, setPickerOpen] = useState(false);

  const filters = useMemo(
    () => ({ search, fechaDesde, fechaHasta, productId, tipo }),
    [search, fechaDesde, fechaHasta, productId, tipo],
  );
  const { movements, loading, reload } = useKardex(filters);
  const { products } = useProducts();

  const selectedProduct = products.find(p => p.id === productId);

  const columns = [
    {
      key: 'fecha',
      header: 'Fecha',
      width: isCompact ? 72 : 88,
      hideOnCompact: false,
      render: (m: KardexMovement) => (
        <Text style={cell}>{formatDate(m.fecha)}</Text>
      ),
    },
    {
      key: 'producto',
      header: 'Producto',
      hideOnCompact: false,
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
      hideOnCompact: isCompact,
      render: (m: KardexMovement) => (
        <Badge label={m.tipo} variant={kardexBadgeVariant(m.tipo)} />
      ),
    },
    {
      key: 'mov',
      header: 'E/S',
      width: 56,
      hideOnCompact: false,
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
      hideOnCompact: isCompact,
      render: (m: KardexMovement) => <Text style={cell}>{m.saldoCantidad}</Text>,
    },
  ].filter(c => !isCompact || !c.hideOnCompact);

  return (
    <Screen onRefresh={reload} refreshing={loading}>
      <Text style={styles.title}>Movimientos kardex</Text>
      <Text style={styles.subtitle}>
        Historial de entradas, salidas y saldo inicial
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
            <Text style={styles.filterLabel}>Tipo</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <View style={styles.chipRow}>
                <FilterChip label="Todos" active={!tipo} onPress={() => setTipo(undefined)} />
                <FilterChip
                  label="Inicial"
                  active={tipo === 'INICIAL'}
                  onPress={() => setTipo('INICIAL')}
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
            </ScrollView>

            <Text style={styles.filterLabel}>Producto</Text>
            <View style={styles.chipRow}>
              <FilterChip
                label="Todos"
                active={!productId}
                onPress={() => setProductId(undefined)}
              />
              <FilterChip
                label={
                  selectedProduct
                    ? selectedProduct.nombre.slice(0, 18)
                    : 'Elegir producto…'
                }
                active={!!productId}
                onPress={() => setPickerOpen(true)}
              />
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
            emptyDescription="El stock inicial y las operaciones generan registros"
          />
          {movements.length > 0 && (
            <Text style={styles.footer}>
              Último saldo valor (referencia):{' '}
              {formatCurrency(movements[0]?.saldoValor ?? 0)}
            </Text>
          )}
        </>
      )}

      <ProductSelectModal
        visible={pickerOpen}
        products={products}
        selectedId={productId}
        onSelect={p => setProductId(p.id)}
        onClose={() => setPickerOpen(false)}
      />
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
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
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
