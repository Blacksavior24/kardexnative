import React, { useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { OnboardingStackParamList } from '../../navigation/types';
import { Screen } from '../../components/ui/Screen';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { OnboardingProgress } from '../../components/onboarding/OnboardingProgress';
import { useOnboardingDraft } from '../../context/OnboardingContext';
import { useAuth } from '../../context/AuthContext';
import { completeOnboarding } from '../../api/onboarding.api';
import { colors, spacing, typography } from '../../theme';

type Props = NativeStackScreenProps<OnboardingStackParamList, 'OnboardingSuppliers'>;

export function OnboardingSuppliersScreen({ navigation }: Props) {
  const { categories, products, clients, suppliers, addSupplier, removeSupplier } =
    useOnboardingDraft();
  const { refreshUser } = useAuth();
  const [nombre, setNombre] = useState('');
  const [telefono, setTelefono] = useState('');
  const [notas, setNotas] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAdd = () => {
    if (!nombre.trim()) return;
    addSupplier({
      nombre: nombre.trim(),
      telefono: telefono || undefined,
      notas: notas || undefined,
    });
    setNombre('');
    setTelefono('');
    setNotas('');
  };

  const handleFinish = async () => {
    setLoading(true);
    const result = await completeOnboarding({
      categories,
      products,
      clients,
      suppliers,
    });
    setLoading(false);
    if (!result.ok) {
      Alert.alert('Error', result.message);
      return;
    }
    await refreshUser();
  };

  return (
    <Screen>
      <OnboardingProgress step={4} total={4} label="Proveedores" />
      <Text style={styles.title}>Proveedores (opcional)</Text>
      <Text style={styles.subtitle}>Último paso antes de entrar a la app</Text>

      <Input label="Nombre" value={nombre} onChangeText={setNombre} />
      <Input label="Teléfono" value={telefono} onChangeText={setTelefono} />
      <Input label="Notas" value={notas} onChangeText={setNotas} />
      <Button title="+ Agregar proveedor" onPress={handleAdd} variant="secondary" />

      {suppliers.map(s => (
        <View key={s.tempId} style={styles.row}>
          <View style={styles.flex}>
            <Text style={styles.name}>{s.nombre}</Text>
            {s.telefono ? <Text style={styles.sub}>{s.telefono}</Text> : null}
          </View>
          <Pressable onPress={() => removeSupplier(s.tempId)}>
            <Text style={styles.remove}>Quitar</Text>
          </Pressable>
        </View>
      ))}

      <View style={styles.actions}>
        <Button title="Atrás" variant="ghost" onPress={() => navigation.goBack()} />
        <Button
          title="Finalizar y entrar"
          onPress={handleFinish}
          loading={loading}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { ...typography.title, color: colors.text },
  subtitle: { ...typography.body, color: colors.textSecondary, marginBottom: spacing.lg },
  row: {
    flexDirection: 'row',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  flex: { flex: 1 },
  name: { ...typography.label, color: colors.text },
  sub: { ...typography.caption, color: colors.muted },
  remove: { color: colors.danger },
  actions: { marginTop: spacing.xl, gap: spacing.sm },
});
