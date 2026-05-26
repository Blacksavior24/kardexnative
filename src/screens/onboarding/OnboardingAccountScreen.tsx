import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { OnboardingStackParamList } from '../../navigation/types';
import { Screen } from '../../components/ui/Screen';
import { Button } from '../../components/ui/Button';
import { OnboardingProgress } from '../../components/onboarding/OnboardingProgress';
import { useAuth } from '../../context/AuthContext';
import { colors, spacing, typography } from '../../theme';

type Props = NativeStackScreenProps<OnboardingStackParamList, 'OnboardingAccount'>;

export function OnboardingAccountScreen({ navigation }: Props) {
  const { user } = useAuth();

  return (
    <Screen>
      <OnboardingProgress step={1} total={4} label="Tu cuenta" />
      <Text style={styles.title}>¡Bienvenido!</Text>
      <Text style={styles.subtitle}>
        Configuraremos tu inventario inicial. Los movimientos de stock se
        registrarán como saldo inicial en el kardex.
      </Text>

      <View style={styles.infoCard}>
        <Text style={styles.infoLabel}>Negocio</Text>
        <Text style={styles.infoValue}>{user?.displayName}</Text>
        <Text style={styles.infoLabel}>Correo</Text>
        <Text style={styles.infoValue}>{user?.email}</Text>
      </View>

      <Button
        title="Comenzar configuración"
        onPress={() => navigation.navigate('OnboardingInventory')}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { ...typography.title, color: colors.text },
  subtitle: { ...typography.body, color: colors.textSecondary, marginBottom: spacing.lg },
  infoCard: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.xl,
    gap: spacing.xs,
  },
  infoLabel: { ...typography.caption, color: colors.muted },
  infoValue: { ...typography.subtitle, color: colors.text, marginBottom: spacing.sm },
});
