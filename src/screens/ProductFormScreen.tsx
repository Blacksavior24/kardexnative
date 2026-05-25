import React, { useState } from 'react';
import { Alert } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { ProductsStackParamList } from '../navigation/types';
import { Screen } from '../components/ui/Screen';
import { ProductForm } from '../components/forms/ProductForm';
import { useProducts } from '../hooks/useProducts';
import type { CreateProductDto } from '../types/product';

type Props = NativeStackScreenProps<ProductsStackParamList, 'ProductForm'>;

export function ProductFormScreen({ navigation }: Props) {
  const { addProduct } = useProducts();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (dto: CreateProductDto) => {
    if (!dto.nombre?.trim()) {
      Alert.alert('Validación', 'El nombre es obligatorio');
      return;
    }
    setLoading(true);
    try {
      await addProduct(dto);
      Alert.alert('Éxito', 'Producto creado');
      navigation.goBack();
    } catch (e) {
      Alert.alert('Error', e instanceof Error ? e.message : 'No se pudo guardar');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Screen>
      <ProductForm onSubmit={handleSubmit} loading={loading} />
    </Screen>
  );
}
