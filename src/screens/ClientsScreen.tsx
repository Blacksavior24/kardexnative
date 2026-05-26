import React, { useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { ClientsStackParamList } from '../navigation/types';
import { Screen } from '../components/ui/Screen';
import { Card } from '../components/ui/Card';
import { Loading } from '../components/ui/Loading';
import { FilterBar } from '../components/tables/FilterBar';
import { useClients } from '../hooks/useClients';
import { colors, spacing, typography } from '../theme';

type Props = NativeStackScreenProps<ClientsStackParamList, 'ClientsList'>;

export function ClientsScreen({ navigation }: Props) {
  const [search, setSearch] = useState('');
  const filters = useMemo(() => ({ search }), [search]);
  const { clients, loading, reload } = useClients(filters);

  return (
    <Screen onRefresh={reload} refreshing={loading}>
      <View style={styles.header}>
        <Text style={styles.title}>Clientes</Text>
        <Pressable
          style={styles.fab}
          onPress={() => navigation.navigate('ClientForm')}>
          <Text style={styles.fabText}>+ Nuevo</Text>
        </Pressable>
      </View>
      <FilterBar search={search} onSearchChange={setSearch} searchPlaceholder="Buscar cliente" />
      {loading && !clients.length ? (
        <Loading />
      ) : (
        <FlatList
          data={clients}
          keyExtractor={c => c.id}
          scrollEnabled={false}
          ListEmptyComponent={<Text style={styles.empty}>Sin clientes</Text>}
          renderItem={({ item }) => (
            <Card style={styles.card}>
              <Text style={styles.name}>{item.nombre}</Text>
              {item.telefono ? <Text style={styles.meta}>{item.telefono}</Text> : null}
              {item.email ? <Text style={styles.meta}>{item.email}</Text> : null}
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
    backgroundColor: colors.primary,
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
