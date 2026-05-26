import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import type { CreateSupplierDto } from '../../types/supplier';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { spacing } from '../../theme';

interface SupplierFormProps {
  onSubmit: (dto: CreateSupplierDto) => Promise<void>;
  loading?: boolean;
}

export function SupplierForm({ onSubmit, loading }: SupplierFormProps) {
  const [nombre, setNombre] = useState('');
  const [documento, setDocumento] = useState('');
  const [telefono, setTelefono] = useState('');
  const [email, setEmail] = useState('');
  const [notas, setNotas] = useState('');

  return (
    <View style={styles.form}>
      <Input label="Nombre *" value={nombre} onChangeText={setNombre} />
      <Input label="Documento" value={documento} onChangeText={setDocumento} />
      <Input label="Teléfono" value={telefono} onChangeText={setTelefono} />
      <Input
        label="Correo"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <Input label="Notas" value={notas} onChangeText={setNotas} multiline />
      <Button
        title="Guardar proveedor"
        loading={loading}
        onPress={() =>
          onSubmit({
            nombre,
            documento: documento || undefined,
            telefono: telefono || undefined,
            email: email || undefined,
            notas: notas || undefined,
          })
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({ form: { gap: spacing.md } });
