import React from 'react';
import { StyleSheet, Text } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import type {
  RootTabParamList,
  ProductsStackParamList,
  PurchasesStackParamList,
  SalesStackParamList,
} from './types';
import { DashboardScreen } from '../screens/DashboardScreen';
import { ProductsScreen } from '../screens/ProductsScreen';
import { ProductFormScreen } from '../screens/ProductFormScreen';
import { PurchasesScreen } from '../screens/PurchasesScreen';
import { PurchaseFormScreen } from '../screens/PurchaseFormScreen';
import { SalesScreen } from '../screens/SalesScreen';
import { SaleFormScreen } from '../screens/SaleFormScreen';
import { KardexScreen } from '../screens/KardexScreen';
import { colors } from '../theme';

const Tab = createBottomTabNavigator<RootTabParamList>();
const ProductsStack = createNativeStackNavigator<ProductsStackParamList>();
const PurchasesStack = createNativeStackNavigator<PurchasesStackParamList>();
const SalesStack = createNativeStackNavigator<SalesStackParamList>();

function TabIcon({ label }: { label: string }) {
  return <Text style={tabIconStyles.icon}>{label}</Text>;
}

const tabIconStyles = StyleSheet.create({
  icon: { fontSize: 18 },
});

const dashboardIcon = () => <TabIcon label="📊" />;
const productsIcon = () => <TabIcon label="📦" />;
const purchasesIcon = () => <TabIcon label="🛒" />;
const salesIcon = () => <TabIcon label="💰" />;
const kardexIcon = () => <TabIcon label="📋" />;

function ProductsNavigator() {
  return (
    <ProductsStack.Navigator>
      <ProductsStack.Screen
        name="ProductsList"
        component={ProductsScreen}
        options={{ title: 'Productos' }}
      />
      <ProductsStack.Screen
        name="ProductForm"
        component={ProductFormScreen}
        options={{ title: 'Nuevo producto' }}
      />
    </ProductsStack.Navigator>
  );
}

function PurchasesNavigator() {
  return (
    <PurchasesStack.Navigator>
      <PurchasesStack.Screen
        name="PurchasesList"
        component={PurchasesScreen}
        options={{ title: 'Compras' }}
      />
      <PurchasesStack.Screen
        name="PurchaseForm"
        component={PurchaseFormScreen}
        options={{ title: 'Nueva compra' }}
      />
    </PurchasesStack.Navigator>
  );
}

function SalesNavigator() {
  return (
    <SalesStack.Navigator>
      <SalesStack.Screen
        name="SalesList"
        component={SalesScreen}
        options={{ title: 'Ventas' }}
      />
      <SalesStack.Screen
        name="SaleForm"
        component={SaleFormScreen}
        options={{ title: 'Nueva venta' }}
      />
    </SalesStack.Navigator>
  );
}

export function RootNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.muted,
      }}>
      <Tab.Screen
        name="DashboardTab"
        component={DashboardScreen}
        options={{
          title: 'Inicio',
          tabBarIcon: dashboardIcon,
        }}
      />
      <Tab.Screen
        name="ProductsTab"
        component={ProductsNavigator}
        options={{
          title: 'Productos',
          tabBarIcon: productsIcon,
        }}
      />
      <Tab.Screen
        name="PurchasesTab"
        component={PurchasesNavigator}
        options={{
          title: 'Compras',
          tabBarIcon: purchasesIcon,
        }}
      />
      <Tab.Screen
        name="SalesTab"
        component={SalesNavigator}
        options={{
          title: 'Ventas',
          tabBarIcon: salesIcon,
        }}
      />
      <Tab.Screen
        name="KardexTab"
        component={KardexScreen}
        options={{
          title: 'Kardex',
          headerShown: true,
          tabBarIcon: kardexIcon,
        }}
      />
    </Tab.Navigator>
  );
}
