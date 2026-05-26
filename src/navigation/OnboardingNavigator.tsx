import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import type { OnboardingStackParamList } from './types';
import { OnboardingProvider } from '../context/OnboardingContext';
import { OnboardingAccountScreen } from '../screens/onboarding/OnboardingAccountScreen';
import { OnboardingInventoryScreen } from '../screens/onboarding/OnboardingInventoryScreen';
import { OnboardingClientsScreen } from '../screens/onboarding/OnboardingClientsScreen';
import { OnboardingSuppliersScreen } from '../screens/onboarding/OnboardingSuppliersScreen';
import { colors } from '../theme';

const Stack = createNativeStackNavigator<OnboardingStackParamList>();

export function OnboardingNavigator() {
  return (
    <OnboardingProvider>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: colors.background },
          headerTintColor: colors.text,
        }}>
        <Stack.Screen
          name="OnboardingAccount"
          component={OnboardingAccountScreen}
          options={{ title: 'Configuración' }}
        />
        <Stack.Screen
          name="OnboardingInventory"
          component={OnboardingInventoryScreen}
          options={{ title: 'Inventario inicial' }}
        />
        <Stack.Screen
          name="OnboardingClients"
          component={OnboardingClientsScreen}
          options={{ title: 'Clientes' }}
        />
        <Stack.Screen
          name="OnboardingSuppliers"
          component={OnboardingSuppliersScreen}
          options={{ title: 'Proveedores' }}
        />
      </Stack.Navigator>
    </OnboardingProvider>
  );
}
