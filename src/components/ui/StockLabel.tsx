import React from 'react';
import { StyleSheet, Text } from 'react-native';
import { colors, typography } from '../../theme';
import { isLowStock } from '../../utils/stock';

interface StockLabelProps {
  stock: number;
  unidadNombre: string;
  stockMinimo?: number;
}

export function StockLabel({ stock, unidadNombre, stockMinimo }: StockLabelProps) {
  const low = isLowStock(stock, stockMinimo);
  return (
    <Text style={[styles.text, low && styles.low]}>
      {stock} {unidadNombre}
      {low ? ' · Stock bajo' : ''}
    </Text>
  );
}

const styles = StyleSheet.create({
  text: { ...typography.body, color: colors.text },
  low: { color: colors.warning, fontWeight: '600' },
});
