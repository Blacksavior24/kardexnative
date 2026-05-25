import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { Product } from '../../types/product';
import { Input } from '../ui/Input';
import { colors, spacing, typography } from '../../theme';

export interface LineItemDraft {
  productId: string;
  cantidad: string;
  precioUnitario: string;
}

interface LineItemRowProps {
  line: LineItemDraft;
  product?: Product;
  products: Product[];
  onChange: (line: LineItemDraft) => void;
  onRemove: () => void;
  onSelectProduct: () => void;
  priceLabel?: string;
}

export function LineItemRow({
  line,
  product,
  onChange,
  onRemove,
  onSelectProduct,
  priceLabel = 'Precio unit.',
}: LineItemRowProps) {
  return (
    <View style={styles.wrap}>
      <Pressable style={styles.productBtn} onPress={onSelectProduct}>
        <Text style={styles.productLabel}>
          {product?.nombre ?? 'Seleccionar producto'}
        </Text>
        {product ? (
          <Text style={styles.stockHint}>
            Stock: {product.stockActual} {product.unidadNombre}
          </Text>
        ) : null}
      </Pressable>
      <View style={styles.row}>
        <Input
          label="Cant."
          value={line.cantidad}
          onChangeText={t => onChange({ ...line, cantidad: t })}
          keyboardType="decimal-pad"
          style={styles.qty}
        />
        <Input
          label={priceLabel}
          value={line.precioUnitario}
          onChangeText={t => onChange({ ...line, precioUnitario: t })}
          keyboardType="decimal-pad"
          style={styles.price}
        />
      </View>
      <Pressable onPress={onRemove}>
        <Text style={styles.remove}>Eliminar línea</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    gap: spacing.sm,
    padding: spacing.md,
    backgroundColor: '#F8FAFC',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.border,
  },
  productBtn: {
    backgroundColor: colors.surface,
    padding: spacing.md,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
  },
  productLabel: { ...typography.label, color: colors.text },
  stockHint: { ...typography.caption, color: colors.textSecondary, marginTop: 2 },
  row: { flexDirection: 'row', gap: spacing.sm },
  qty: { flex: 1 },
  price: { flex: 2 },
  remove: { ...typography.caption, color: colors.danger, textAlign: 'right' },
});
