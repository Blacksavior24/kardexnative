import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { OnboardingStackParamList } from '../../navigation/types';
import { Screen } from '../../components/ui/Screen';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { OnboardingProgress } from '../../components/onboarding/OnboardingProgress';
import { useOnboardingDraft } from '../../context/OnboardingContext';
import { colors, spacing, typography } from '../../theme';

type Props = NativeStackScreenProps<OnboardingStackParamList, 'OnboardingClients'>;

export function OnboardingClientsScreen({ navigation }: Props) {
  const { clients, addClient, removeClient } = useOnboardingDraft();
  const [nombre, setNombre] = useState('');
  const [telefono, setTelefono] = useState('');
  const [notas, setNotas] = useState('');

  const handleAdd = () => {
    if (!nombre.trim()) return;
    addClient({
      nombre: nombre.trim(),
      telefono: telefono || undefined,
      notas: notas || undefined,
    });
    setNombre('');
    setTelefono('');
    setNotas('');
  };

  return (
    <Screen>
      <OnboardingProgress step={3} total={4} label="Clientes" />
      <Text style={styles.title}>Clientes (opcional)</Text>
      <Text style={styles.subtitle}>
        Puedes agregar clientes ahora u omitir este paso
      </Text>

      <Input label="Nombre" value={nombre} onChangeText={setNombre} />
      <Input label="Teléfono" value={telefono} onChangeText={setTelefono} />
      <Input label="Notas" value={notas} onChangeText={setNotas} />
      <Button title="+ Agregar cliente" onPress={handleAdd} variant="secondary" />

      {clients.map(c => (
        <View key={c.tempId} style={styles.row}>
          <View style={styles.flex}>
            <Text style={styles.name}>{c.nombre}</Text>
            {c.telefono ? <Text style={styles.sub}>{c.telefono}</Text> : null}
          </View>
          <Pressable onPress={() => removeClient(c.tempId)}>
            <Text style={styles.remove}>Quitar</Text>
          </Pressable>
        </View>
      ))}

      <View style={styles.actions}>
        <Button title="Atrás" variant="ghost" onPress={() => navigation.goBack()} />
        <Button title="Omitir" variant="secondary" onPress={() => navigation.navigate('OnboardingSuppliers')} />
        <Button title="Siguiente" onPress={() => navigation.navigate('OnboardingSuppliers')} />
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
