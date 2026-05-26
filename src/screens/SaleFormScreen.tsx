import React, { useState } from 'react';
import { Alert } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { SalesStackParamList } from '../navigation/types';
import { Screen } from '../components/ui/Screen';
import { DocumentForm, DocumentFormValues } from '../components/forms/DocumentForm';
import { useSales } from '../hooks/useSales';
import { useProducts } from '../hooks/useProducts';
import { useClients } from '../hooks/useClients';

type Props = NativeStackScreenProps<SalesStackParamList, 'SaleForm'>;

export function SaleFormScreen({ navigation }: Props) {
  const { addSale } = useSales();
  const { products } = useProducts();
  const { clients } = useClients();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (values: DocumentFormValues) => {
    setLoading(true);
    try {
      await addSale({
        numero: values.numero,
        fecha: values.fecha,
        cliente: values.tercero,
        clienteId: values.terceroId,
        notas: values.notas,
        lineas: values.lineas,
      });
      Alert.alert('Éxito', 'Venta registrada. Stock actualizado.');
      navigation.goBack();
    } catch (e) {
      Alert.alert('Error', e instanceof Error ? e.message : 'No se pudo registrar');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Screen>
      <DocumentForm
        type="sale"
        products={products}
        terceros={clients}
        onSubmit={handleSubmit}
        loading={loading}
      />
    </Screen>
  );
}
