import React, { useMemo, useState } from 'react';
import {
  Alert,
  Modal,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import type { Product } from '../../types/product';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { DateField } from './DateField';
import { LineItemRow, LineItemDraft } from './LineItemRow';
import { TerceroPicker } from '../pickers/TerceroPicker';
import type { Client } from '../../types/client';
import type { Supplier } from '../../types/supplier';
import { todayISO } from '../../utils/format';
import { roundMoney } from '../../utils/stock';
import { colors, spacing, typography } from '../../theme';
import { formatCurrency } from '../../utils/format';

export interface DocumentFormValues {
  numero?: string;
  fecha: string;
  tercero?: string;
  terceroId?: string;
  notas?: string;
  lineas: Array<{
    productId: string;
    cantidad: number;
    precioUnitario: number;
  }>;
}

interface DocumentFormProps {
  type: 'purchase' | 'sale';
  products: Product[];
  terceros: Client[] | Supplier[];
  onSubmit: (values: DocumentFormValues) => Promise<void>;
  loading?: boolean;
}

const emptyLine = (): LineItemDraft => ({
  productId: '',
  cantidad: '1',
  precioUnitario: '',
});

export function DocumentForm({
  type,
  products,
  terceros,
  onSubmit,
  loading,
}: DocumentFormProps) {
  const [numero, setNumero] = useState('');
  const [fecha, setFecha] = useState(todayISO());
  const [tercero, setTercero] = useState('');
  const [terceroId, setTerceroId] = useState<string>();
  const [notas, setNotas] = useState('');
  const [lines, setLines] = useState<LineItemDraft[]>([emptyLine()]);
  const [pickerLineId, setPickerLineId] = useState<string | null>(null);

  const terceroLabel = type === 'purchase' ? 'Proveedor' : 'Cliente';
  const priceLabel = type === 'purchase' ? 'Costo unit.' : 'Precio venta';

  const total = useMemo(() => {
    return roundMoney(
      lines.reduce((sum, line) => {
        const qty = parseFloat(line.cantidad) || 0;
        const price = parseFloat(line.precioUnitario) || 0;
        return sum + qty * price;
      }, 0),
    );
  }, [lines]);

  const updateLine = (index: number, updated: LineItemDraft) => {
    setLines(prev => prev.map((l, i) => (i === index ? updated : l)));
  };

  const addLine = () => setLines(prev => [...prev, emptyLine()]);

  const removeLine = (index: number) => {
    if (lines.length === 1) {
      setLines([emptyLine()]);
      return;
    }
    setLines(prev => prev.filter((_, i) => i !== index));
  };

  const selectProduct = (product: Product) => {
    if (pickerLineId === null) return;
    const index = lines.findIndex((_, i) => `line-${i}` === pickerLineId);
    if (index < 0) return;
    const defaultPrice =
      type === 'purchase'
        ? product.costoPromedio || 0
        : product.precioVenta || product.costoPromedio || 0;
    updateLine(index, {
      ...lines[index],
      productId: product.id,
      precioUnitario: String(defaultPrice || ''),
    });
    setPickerLineId(null);
  };

  const handleSubmit = async () => {
    const parsed = lines
      .filter(l => l.productId)
      .map(l => ({
        productId: l.productId,
        cantidad: parseFloat(l.cantidad),
        precioUnitario: parseFloat(l.precioUnitario),
      }));

    if (!parsed.length) {
      Alert.alert('Validación', 'Agrega al menos un producto');
      return;
    }
    for (const l of parsed) {
      if (!l.cantidad || l.cantidad <= 0 || !l.precioUnitario) {
        Alert.alert('Validación', 'Revisa cantidades y precios');
        return;
      }
    }

    await onSubmit({
      numero: numero || undefined,
      fecha,
      tercero: tercero || undefined,
      terceroId,
      notas: notas || undefined,
      lineas: parsed,
    });
  };

  return (
    <View style={styles.form}>
      <Input
        label="Número documento"
        value={numero}
        onChangeText={setNumero}
        placeholder="Opcional"
      />
      <DateField label="Fecha *" value={fecha} onChange={setFecha} />
      <TerceroPicker
        label={terceroLabel}
        value={tercero}
        terceroId={terceroId}
        items={terceros}
        onChange={(nombre, id) => {
          setTercero(nombre);
          setTerceroId(id);
        }}
      />
      <Text style={styles.section}>Líneas</Text>
      {lines.map((line, index) => {
        const product = products.find(p => p.id === line.productId);
        return (
          <LineItemRow
            key={`line-${index}`}
            line={line}
            product={product}
            products={products}
            priceLabel={priceLabel}
            onChange={updated => updateLine(index, updated)}
            onRemove={() => removeLine(index)}
            onSelectProduct={() => setPickerLineId(`line-${index}`)}
          />
        );
      })}
      <Button title="+ Agregar línea" onPress={addLine} variant="secondary" />
      <Text style={styles.total}>Total: {formatCurrency(total)}</Text>
      <Input label="Notas" value={notas} onChangeText={setNotas} multiline />
      <Button
        title={type === 'purchase' ? 'Registrar compra' : 'Registrar venta'}
        onPress={handleSubmit}
        loading={loading}
      />

      <Modal visible={pickerLineId !== null} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modal}>
            <Text style={styles.modalTitle}>Seleccionar producto</Text>
            <FlatList
              data={products}
              keyExtractor={p => p.id}
              renderItem={({ item }) => (
                <Pressable style={styles.modalItem} onPress={() => selectProduct(item)}>
                  <Text style={styles.modalItemName}>{item.nombre}</Text>
                  <Text style={styles.modalItemSub}>
                    Stock: {item.stockActual} · {item.unidadCodigo}
                  </Text>
                </Pressable>
              )}
            />
            <Button title="Cerrar" variant="ghost" onPress={() => setPickerLineId(null)} />
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  form: { gap: spacing.md },
  section: { ...typography.subtitle, color: colors.text },
  total: { ...typography.subtitle, color: colors.primary, textAlign: 'right' },
  modalOverlay: {
    flex: 1,
    backgroundColor: colors.overlay,
    justifyContent: 'flex-end',
  },
  modal: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    maxHeight: '70%',
    padding: spacing.lg,
  },
  modalTitle: { ...typography.subtitle, marginBottom: spacing.md },
  modalItem: {
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  modalItemName: { ...typography.label, color: colors.text },
  modalItemSub: { ...typography.caption, color: colors.textSecondary },
});
