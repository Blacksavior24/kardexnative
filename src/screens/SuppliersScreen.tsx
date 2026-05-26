import React, { useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { SuppliersStackParamList } from '../navigation/types';
import { Screen } from '../components/ui/Screen';
import { Card } from '../components/ui/Card';
import { Loading } from '../components/ui/Loading';
import { FilterBar } from '../components/tables/FilterBar';
import { useSuppliers } from '../hooks/useSuppliers';
import { colors, spacing, typography } from '../theme';

type Props = NativeStackScreenProps<SuppliersStackParamList, 'SuppliersList'>;

export function SuppliersScreen({ navigation }: Props) {
  const [search, setSearch] = useState('');
  const filters = useMemo(() => ({ search }), [search]);
  const { suppliers, loading, reload } = useSuppliers(filters);

  return (
    <Screen onRefresh={reload} refreshing={loading}>
      <View style={styles.header}>
        <Text style={styles.title}>Proveedores</Text>
        <Pressable
          style={styles.fab}
          onPress={() => navigation.navigate('SupplierForm')}>
          <Text style={styles.fabText}>+ Nuevo</Text>
        </Pressable>
      </View>
      <FilterBar
        search={search}
        onSearchChange={setSearch}
        searchPlaceholder="Buscar proveedor"
      />
      {loading && !suppliers.length ? (
        <Loading />
      ) : (
        <FlatList
          data={suppliers}
          keyExtractor={s => s.id}
          scrollEnabled={false}
          ListEmptyComponent={<Text style={styles.empty}>Sin proveedores</Text>}
          renderItem={({ item }) => (
            <Card style={styles.card}>
              <Text style={styles.name}>{item.nombre}</Text>
              {item.telefono ? <Text style={styles.meta}>{item.telefono}</Text> : null}
            </Card>
          )}
        />
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { ...typography.title, color: colors.text },
  fab: {
    backgroundColor: colors.purchase,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: 8,
  },
  fabText: { color: '#fff', fontWeight: '600' },
  card: { marginBottom: spacing.sm },
  name: { ...typography.subtitle, color: colors.text },
  meta: { ...typography.caption, color: colors.textSecondary },
  empty: { textAlign: 'center', color: colors.muted, padding: 24 },
});
