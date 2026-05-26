import React, { useState } from 'react';
import { Alert } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { PurchasesStackParamList } from '../navigation/types';
import { Screen } from '../components/ui/Screen';
import { DocumentForm, DocumentFormValues } from '../components/forms/DocumentForm';
import { usePurchases } from '../hooks/usePurchases';
import { useProducts } from '../hooks/useProducts';
import { useSuppliers } from '../hooks/useSuppliers';

type Props = NativeStackScreenProps<PurchasesStackParamList, 'PurchaseForm'>;

export function PurchaseFormScreen({ navigation }: Props) {
  const { addPurchase } = usePurchases();
  const { products } = useProducts();
  const { suppliers } = useSuppliers();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (values: DocumentFormValues) => {
    setLoading(true);
    try {
      await addPurchase({
        numero: values.numero,
        fecha: values.fecha,
        proveedor: values.tercero,
        proveedorId: values.terceroId,
        notas: values.notas,
        lineas: values.lineas,
      });
      Alert.alert('Éxito', 'Compra registrada. Stock actualizado.');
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
        type="purchase"
        products={products}
        terceros={suppliers}
        onSubmit={handleSubmit}
        loading={loading}
      />
    </Screen>
  );
}
