import React, { useMemo, useState } from 'react';
import {
  FlatList,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import type { Product } from '../../types/product';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { colors, spacing, typography } from '../../theme';

interface ProductSelectModalProps {
  visible: boolean;
  products: Product[];
  selectedId?: string;
  onSelect: (product: Product) => void;
  onClose: () => void;
}

export function ProductSelectModal({
  visible,
  products,
  selectedId,
  onSelect,
  onClose,
}: ProductSelectModalProps) {
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return products;
    return products.filter(
      p =>
        p.nombre.toLowerCase().includes(q) ||
        (p.codigo?.toLowerCase().includes(q) ?? false),
    );
  }, [products, search]);

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.overlay}>
        <View style={styles.sheet}>
          <Text style={styles.title}>Elegir producto</Text>
          <Input
            label="Buscar"
            value={search}
            onChangeText={setSearch}
            placeholder="Nombre o código"
          />
          <FlatList
            data={filtered}
            keyExtractor={p => p.id}
            style={styles.list}
            ListEmptyComponent={
              <Text style={styles.empty}>No hay productos</Text>
            }
            renderItem={({ item }) => (
              <Pressable
                style={[
                  styles.item,
                  selectedId === item.id && styles.itemSelected,
                ]}
                onPress={() => {
                  onSelect(item);
                  onClose();
                }}>
                <Text style={styles.itemName}>{item.nombre}</Text>
                <Text style={styles.itemSub}>
                  Stock: {item.stockActual} · {item.unidadCodigo}
                </Text>
              </Pressable>
            )}
          />
          <Button title="Cerrar" variant="ghost" onPress={onClose} />
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: colors.overlay,
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    maxHeight: '80%',
    padding: spacing.lg,
  },
  title: { ...typography.subtitle, marginBottom: spacing.md },
  list: { maxHeight: 360 },
  empty: { textAlign: 'center', color: colors.muted, padding: spacing.lg },
  item: {
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  itemSelected: { backgroundColor: '#EEF2FF' },
  itemName: { ...typography.label, color: colors.text },
  itemSub: { ...typography.caption, color: colors.textSecondary },
});
