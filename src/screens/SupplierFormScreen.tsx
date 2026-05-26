import React, { useState } from 'react';
import { Alert } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { SuppliersStackParamList } from '../navigation/types';
import { Screen } from '../components/ui/Screen';
import { SupplierForm } from '../components/forms/SupplierForm';
import { useSuppliers } from '../hooks/useSuppliers';

type Props = NativeStackScreenProps<SuppliersStackParamList, 'SupplierForm'>;

export function SupplierFormScreen({ navigation }: Props) {
  const { addSupplier } = useSuppliers();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (dto: Parameters<typeof addSupplier>[0]) => {
    setLoading(true);
    try {
      await addSupplier(dto);
      Alert.alert('Éxito', 'Proveedor registrado');
      navigation.goBack();
    } catch (e) {
      Alert.alert('Error', e instanceof Error ? e.message : 'No se pudo guardar');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Screen>
      <SupplierForm onSubmit={handleSubmit} loading={loading} />
    </Screen>
  );
}
