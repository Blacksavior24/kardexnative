import React from 'react';
import { StyleSheet, Text } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import type {
  RootTabParamList,
  ProductsStackParamList,
  PurchasesStackParamList,
  SalesStackParamList,
  MoreStackParamList,
  ClientsStackParamList,
  SuppliersStackParamList,
} from './types';
import { DashboardScreen } from '../screens/DashboardScreen';
import { ProductsScreen } from '../screens/ProductsScreen';
import { ProductFormScreen } from '../screens/ProductFormScreen';
import { PurchasesScreen } from '../screens/PurchasesScreen';
import { PurchaseFormScreen } from '../screens/PurchaseFormScreen';
import { SalesScreen } from '../screens/SalesScreen';
import { SaleFormScreen } from '../screens/SaleFormScreen';
import { KardexScreen } from '../screens/KardexScreen';
import { ClientsScreen } from '../screens/ClientsScreen';
import { ClientFormScreen } from '../screens/ClientFormScreen';
import { SuppliersScreen } from '../screens/SuppliersScreen';
import { SupplierFormScreen } from '../screens/SupplierFormScreen';
import { MoreMenuScreen } from '../components/navigation/MoreMenuScreen';
import { useLayout } from '../hooks/useLayout';
import { colors } from '../theme';

const Tab = createBottomTabNavigator<RootTabParamList>();
const ProductsStack = createNativeStackNavigator<ProductsStackParamList>();
const PurchasesStack = createNativeStackNavigator<PurchasesStackParamList>();
const SalesStack = createNativeStackNavigator<SalesStackParamList>();
const MoreStack = createNativeStackNavigator<MoreStackParamList>();
const ClientsStack = createNativeStackNavigator<ClientsStackParamList>();
const SuppliersStack = createNativeStackNavigator<SuppliersStackParamList>();

function TabIcon({ label }: { label: string }) {
  return <Text style={tabIconStyles.icon}>{label}</Text>;
}

const tabIconStyles = StyleSheet.create({ icon: { fontSize: 18 } });

function ProductsNavigator() {
  return (
    <ProductsStack.Navigator>
      <ProductsStack.Screen name="ProductsList" component={ProductsScreen} options={{ title: 'Productos' }} />
      <ProductsStack.Screen name="ProductForm" component={ProductFormScreen} options={{ title: 'Nuevo producto' }} />
    </ProductsStack.Navigator>
  );
}

function PurchasesNavigator() {
  return (
    <PurchasesStack.Navigator>
      <PurchasesStack.Screen name="PurchasesList" component={PurchasesScreen} options={{ title: 'Compras' }} />
      <PurchasesStack.Screen name="PurchaseForm" component={PurchaseFormScreen} options={{ title: 'Nueva compra' }} />
    </PurchasesStack.Navigator>
  );
}

function SalesNavigator() {
  return (
    <SalesStack.Navigator>
      <SalesStack.Screen name="SalesList" component={SalesScreen} options={{ title: 'Ventas' }} />
      <SalesStack.Screen name="SaleForm" component={SaleFormScreen} options={{ title: 'Nueva venta' }} />
    </SalesStack.Navigator>
  );
}

function ClientsNavigator() {
  return (
    <ClientsStack.Navigator>
      <ClientsStack.Screen name="ClientsList" component={ClientsScreen} options={{ title: 'Clientes' }} />
      <ClientsStack.Screen name="ClientForm" component={ClientFormScreen} options={{ title: 'Nuevo cliente' }} />
    </ClientsStack.Navigator>
  );
}

function SuppliersNavigator() {
  return (
    <SuppliersStack.Navigator>
      <SuppliersStack.Screen name="SuppliersList" component={SuppliersScreen} options={{ title: 'Proveedores' }} />
      <SuppliersStack.Screen name="SupplierForm" component={SupplierFormScreen} options={{ title: 'Nuevo proveedor' }} />
    </SuppliersStack.Navigator>
  );
}

function MoreNavigator() {
  return (
    <MoreStack.Navigator>
      <MoreStack.Screen name="MoreMenu" component={MoreMenuScreen} options={{ title: 'Más' }} />
      <MoreStack.Screen name="Kardex" component={KardexScreen} options={{ title: 'Kardex' }} />
      <MoreStack.Screen name="ClientsList" component={ClientsScreen} options={{ title: 'Clientes' }} />
      <MoreStack.Screen name="ClientForm" component={ClientFormScreen} options={{ title: 'Nuevo cliente' }} />
      <MoreStack.Screen name="SuppliersList" component={SuppliersScreen} options={{ title: 'Proveedores' }} />
      <MoreStack.Screen name="SupplierForm" component={SupplierFormScreen} options={{ title: 'Nuevo proveedor' }} />
    </MoreStack.Navigator>
  );
}

export function AdaptiveTabNavigator() {
  const { isTablet, isCompact } = useLayout();

  const tabBarStyle = isCompact
    ? { height: 58, paddingBottom: 6 }
    : undefined;
  const tabBarLabelStyle = isCompact ? { fontSize: 10 } : { fontSize: 12 };

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.muted,
        tabBarStyle,
        tabBarLabelStyle,
      }}>
      <Tab.Screen
        name="DashboardTab"
        component={DashboardScreen}
        options={{ title: 'Inicio', tabBarIcon: () => <TabIcon label="📊" /> }}
      />
      <Tab.Screen
        name="ProductsTab"
        component={ProductsNavigator}
        options={{ title: 'Productos', tabBarIcon: () => <TabIcon label="📦" /> }}
      />
      <Tab.Screen
        name="PurchasesTab"
        component={PurchasesNavigator}
        options={{ title: 'Compras', tabBarIcon: () => <TabIcon label="🛒" /> }}
      />
      <Tab.Screen
        name="SalesTab"
        component={SalesNavigator}
        options={{ title: 'Ventas', tabBarIcon: () => <TabIcon label="💰" /> }}
      />

      {isTablet ? (
        <>
          <Tab.Screen
            name="ClientsTab"
            component={ClientsNavigator}
            options={{ title: 'Clientes', tabBarIcon: () => <TabIcon label="👥" /> }}
          />
          <Tab.Screen
            name="SuppliersTab"
            component={SuppliersNavigator}
            options={{ title: 'Proveedores', tabBarIcon: () => <TabIcon label="🏭" /> }}
          />
          <Tab.Screen
            name="KardexTab"
            component={KardexScreen}
            options={{
              title: 'Kardex',
              headerShown: true,
              tabBarIcon: () => <TabIcon label="📋" />,
            }}
          />
        </>
      ) : (
        <Tab.Screen
          name="MoreTab"
          component={MoreNavigator}
          options={{ title: 'Más', tabBarIcon: () => <TabIcon label="☰" /> }}
        />
      )}
    </Tab.Navigator>
  );
}
