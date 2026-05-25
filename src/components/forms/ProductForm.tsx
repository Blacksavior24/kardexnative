import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import type { SunatUnitCode } from '../../constants/sunatUnits';
import type { CreateProductDto } from '../../types/product';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { UnitPicker } from './UnitPicker';
import { spacing } from '../../theme';

interface ProductFormProps {
  onSubmit: (dto: CreateProductDto) => Promise<void>;
  loading?: boolean;
}

export function ProductForm({ onSubmit, loading }: ProductFormProps) {
  const [codigo, setCodigo] = useState('');
  const [nombre, setNombre] = useState('');
  const [unidad, setUnidad] = useState<SunatUnitCode>('NIU');
  const [precioVenta, setPrecioVenta] = useState('');
  const [stockMinimo, setStockMinimo] = useState('');
  const [stockInicial, setStockInicial] = useState('');
  const [costoInicial, setCostoInicial] = useState('');

  const handleSubmit = async () => {
    await onSubmit({
      codigo: codigo || undefined,
      nombre,
      unidadCodigo: unidad,
      precioVenta: precioVenta ? parseFloat(precioVenta) : undefined,
      stockMinimo: stockMinimo ? parseFloat(stockMinimo) : undefined,
      stockInicial: stockInicial ? parseFloat(stockInicial) : undefined,
      costoInicial: costoInicial ? parseFloat(costoInicial) : undefined,
    });
  };

  return (
    <View style={styles.form}>
      <Input label="Código" value={codigo} onChangeText={setCodigo} placeholder="Opcional" />
      <Input label="Nombre *" value={nombre} onChangeText={setNombre} placeholder="Nombre del producto" />
      <UnitPicker value={unidad} onChange={setUnidad} />
      <Input
        label="Precio de venta (S/)"
        value={precioVenta}
        onChangeText={setPrecioVenta}
        keyboardType="decimal-pad"
      />
      <Input
        label="Stock mínimo"
        value={stockMinimo}
        onChangeText={setStockMinimo}
        keyboardType="decimal-pad"
      />
      <Input
        label="Stock inicial"
        value={stockInicial}
        onChangeText={setStockInicial}
        keyboardType="decimal-pad"
      />
      <Input
        label="Costo inicial unitario"
        value={costoInicial}
        onChangeText={setCostoInicial}
        keyboardType="decimal-pad"
      />
      <Button title="Guardar producto" onPress={handleSubmit} loading={loading} />
    </View>
  );
}

const styles = StyleSheet.create({
  form: { gap: spacing.md },
});
