import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { MoreStackParamList } from '../../navigation/types';
import { Screen } from '../ui/Screen';
import { useAuth } from '../../context/AuthContext';
import { useLayout } from '../../hooks/useLayout';
import { colors, spacing, typography } from '../../theme';

type Props = NativeStackScreenProps<MoreStackParamList, 'MoreMenu'>;

interface MenuItem {
  title: string;
  subtitle: string;
  icon: string;
  route: keyof MoreStackParamList;
}

const MENU_ITEMS: MenuItem[] = [
  { title: 'Kardex', subtitle: 'Movimientos de inventario', icon: '📋', route: 'Kardex' },
  { title: 'Clientes', subtitle: 'Directorio de clientes', icon: '👥', route: 'ClientsList' },
  {
    title: 'Proveedores',
    subtitle: 'Directorio de proveedores',
    icon: '🏭',
    route: 'SuppliersList',
  },
];

export function MoreMenuScreen({ navigation }: Props) {
  const { logout, user } = useAuth();
  const { isTablet } = useLayout();

  return (
    <Screen>
      <Text style={styles.title}>Más opciones</Text>
      <Text style={styles.subtitle}>{user?.displayName}</Text>

      <View style={[styles.grid, isTablet && styles.gridTablet]}>
        {MENU_ITEMS.map(item => (
          <Pressable
            key={item.route}
            style={[styles.card, isTablet && styles.cardTablet]}
            onPress={() => navigation.navigate(item.route)}>
            <Text style={styles.icon}>{item.icon}</Text>
            <Text style={styles.cardTitle}>{item.title}</Text>
            <Text style={styles.cardSub}>{item.subtitle}</Text>
          </Pressable>
        ))}
      </View>

      <Pressable style={styles.logout} onPress={() => logout()}>
        <Text style={styles.logoutText}>Cerrar sesión</Text>
      </Pressable>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { ...typography.title, color: colors.text },
  subtitle: { ...typography.body, color: colors.textSecondary, marginBottom: spacing.lg },
  grid: { gap: spacing.md },
  gridTablet: { flexDirection: 'row', flexWrap: 'wrap' },
  card: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  cardTablet: { width: '48%' },
  icon: { fontSize: 28, marginBottom: spacing.sm },
  cardTitle: { ...typography.subtitle, color: colors.text },
  cardSub: { ...typography.caption, color: colors.textSecondary, marginTop: 4 },
  logout: {
    marginTop: spacing.xl,
    padding: spacing.md,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  logoutText: { color: colors.danger, fontWeight: '600' },
});
