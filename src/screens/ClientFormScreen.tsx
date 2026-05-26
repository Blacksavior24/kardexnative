import React, { useState } from 'react';
import { Alert } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { ClientsStackParamList } from '../navigation/types';
import { Screen } from '../components/ui/Screen';
import { ClientForm } from '../components/forms/ClientForm';
import { useClients } from '../hooks/useClients';

type Props = NativeStackScreenProps<ClientsStackParamList, 'ClientForm'>;

export function ClientFormScreen({ navigation }: Props) {
  const { addClient } = useClients();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (dto: Parameters<typeof addClient>[0]) => {
    setLoading(true);
    try {
      await addClient(dto);
      Alert.alert('Éxito', 'Cliente registrado');
      navigation.goBack();
    } catch (e) {
      Alert.alert('Error', e instanceof Error ? e.message : 'No se pudo guardar');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Screen>
      <ClientForm onSubmit={handleSubmit} loading={loading} />
    </Screen>
  );
}
