import React, { useState } from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { OnboardingStackParamList } from '../../navigation/types';
import type { SunatUnitCode } from '../../constants/sunatUnits';
import { Screen } from '../../components/ui/Screen';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { UnitPicker } from '../../components/forms/UnitPicker';
import { OnboardingProgress } from '../../components/onboarding/OnboardingProgress';
import { useOnboardingDraft } from '../../context/OnboardingContext';
import { colors, spacing, typography } from '../../theme';

type Props = NativeStackScreenProps<OnboardingStackParamList, 'OnboardingInventory'>;

type ItemMode = 'producto' | 'categoria';

export function OnboardingInventoryScreen({ navigation }: Props) {
  const {
    categories,
    products,
    addCategory,
    removeCategory,
    addProduct,
    removeProduct,
  } = useOnboardingDraft();

  const [mode, setMode] = useState<ItemMode>('producto');
  const [nombre, setNombre] = useState('');
  const [codigo, setCodigo] = useState('');
  const [unidad, setUnidad] = useState<SunatUnitCode>('NIU');
  const [stockInicial, setStockInicial] = useState('');
  const [costoInicial, setCostoInicial] = useState('');
  const [precioVenta, setPrecioVenta] = useState('');
  const [categoryTempId, setCategoryTempId] = useState<string>();

  const resetForm = () => {
    setNombre('');
    setCodigo('');
    setStockInicial('');
    setCostoInicial('');
    setPrecioVenta('');
    setCategoryTempId(undefined);
  };

  const handleAdd = () => {
    if (!nombre.trim()) {
      Alert.alert('Validación', 'El nombre es obligatorio');
      return;
    }
    if (mode === 'categoria') {
      addCategory(nombre);
      resetForm();
      return;
    }
    const stock = parseFloat(stockInicial) || 0;
    const cost = parseFloat(costoInicial) || 0;
    if (stock < 0 || cost < 0) {
      Alert.alert('Validación', 'Stock y costo deben ser válidos');
      return;
    }
    addProduct({
      nombre: nombre.trim(),
      codigo: codigo || undefined,
      unidadCodigo: unidad,
      categoryTempId,
      stockInicial: stock,
      costoInicial: cost,
      precioVenta: precioVenta ? parseFloat(precioVenta) : undefined,
    });
    resetForm();
  };

  const handleNext = () => {
    if (!products.length) {
      Alert.alert(
        'Producto requerido',
        'Agrega al menos un producto con su stock inicial',
      );
      return;
    }
    navigation.navigate('OnboardingClients');
  };

  return (
    <Screen>
      <OnboardingProgress step={2} total={4} label="Inventario inicial" />
      <Text style={styles.title}>Productos y categorías</Text>
      <Text style={styles.subtitle}>
        Las categorías agrupan productos. El stock inicial generará movimientos
        INICIAL en el kardex.
      </Text>

      <View style={styles.modeRow}>
        <ModeChip
          label="Producto"
          active={mode === 'producto'}
          onPress={() => setMode('producto')}
        />
        <ModeChip
          label="Categoría"
          active={mode === 'categoria'}
          onPress={() => setMode('categoria')}
        />
      </View>

      <Input label="Nombre *" value={nombre} onChangeText={setNombre} />
      {mode === 'producto' && (
        <>
          <Input label="Código" value={codigo} onChangeText={setCodigo} placeholder="Opcional" />
          <UnitPicker value={unidad} onChange={setUnidad} />
          {categories.length > 0 && (
            <View>
              <Text style={styles.fieldLabel}>Categoría (opcional)</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                <View style={styles.chipRow}>
                  <ModeChip
                    label="Sin categoría"
                    active={!categoryTempId}
                    onPress={() => setCategoryTempId(undefined)}
                  />
                  {categories.map(c => (
                    <ModeChip
                      key={c.tempId}
                      label={c.nombre}
                      active={categoryTempId === c.tempId}
                      onPress={() => setCategoryTempId(c.tempId)}
                    />
                  ))}
                </View>
              </ScrollView>
            </View>
          )}
          <Input
            label="Stock inicial *"
            value={stockInicial}
            onChangeText={setStockInicial}
            keyboardType="decimal-pad"
          />
          <Input
            label="Costo unitario inicial *"
            value={costoInicial}
            onChangeText={setCostoInicial}
            keyboardType="decimal-pad"
          />
          <Input
            label="Precio venta"
            value={precioVenta}
            onChangeText={setPrecioVenta}
            keyboardType="decimal-pad"
          />
        </>
      )}

      <Button title="+ Agregar a la lista" onPress={handleAdd} variant="secondary" />

      {categories.length > 0 && (
        <>
          <Text style={styles.section}>Categorías ({categories.length})</Text>
          {categories.map(c => (
            <ListItem
              key={c.tempId}
              label={c.nombre}
              sub="Categoría"
              onRemove={() => removeCategory(c.tempId)}
            />
          ))}
        </>
      )}

      <Text style={styles.section}>Productos ({products.length}) *</Text>
      {products.map(p => (
        <ListItem
          key={p.tempId}
          label={p.nombre}
          sub={`Stock: ${p.stockInicial} · Costo: ${p.costoInicial}`}
          onRemove={() => removeProduct(p.tempId)}
        />
      ))}

      <View style={styles.actions}>
        <Button title="Atrás" variant="ghost" onPress={() => navigation.goBack()} />
        <Button title="Siguiente" onPress={handleNext} />
      </View>
    </Screen>
  );
}

function ModeChip({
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

function ListItem({
  label,
  sub,
  onRemove,
}: {
  label: string;
  sub: string;
  onRemove: () => void;
}) {
  return (
    <View style={listStyles.row}>
      <View style={listStyles.flex}>
        <Text style={listStyles.label}>{label}</Text>
        <Text style={listStyles.sub}>{sub}</Text>
      </View>
      <Pressable onPress={onRemove}>
        <Text style={listStyles.remove}>Quitar</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  title: { ...typography.title, color: colors.text },
  subtitle: { ...typography.body, color: colors.textSecondary, marginBottom: spacing.md },
  modeRow: { flexDirection: 'row', gap: spacing.sm, marginBottom: spacing.md },
  fieldLabel: { ...typography.caption, color: colors.textSecondary, marginBottom: spacing.xs },
  chipRow: { flexDirection: 'row', gap: spacing.sm, marginBottom: spacing.md },
  section: { ...typography.subtitle, color: colors.text, marginTop: spacing.lg, marginBottom: spacing.sm },
  actions: { marginTop: spacing.xl, gap: spacing.sm },
});

const chipStyles = StyleSheet.create({
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 16,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  active: { backgroundColor: colors.primary, borderColor: colors.primary },
  text: { fontSize: 13, color: colors.textSecondary },
  textActive: { color: '#fff', fontWeight: '600' },
});

const listStyles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  flex: { flex: 1 },
  label: { ...typography.label, color: colors.text },
  sub: { ...typography.caption, color: colors.muted },
  remove: { color: colors.danger, fontSize: 13 },
});
