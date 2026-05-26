import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { AuthStackParamList } from '../../navigation/types';
import { Screen } from '../../components/ui/Screen';
import { colors, spacing, typography } from '../../theme';

type Props = NativeStackScreenProps<AuthStackParamList, 'Welcome'>;

export function WelcomeScreen({ navigation }: Props) {
  return (
    <Screen scroll={false}>
      <View style={styles.hero}>
        <Text style={styles.logo}>📦</Text>
        <Text style={styles.title}>Kardex</Text>
        <Text style={styles.subtitle}>
          Control de inventario para tu negocio
        </Text>
      </View>

      <Pressable
        style={styles.card}
        onPress={() => navigation.navigate('Register')}>
        <Text style={styles.cardTitle}>Soy usuario nuevo</Text>
        <Text style={styles.cardDesc}>
          Crea tu cuenta y configura tu inventario inicial
        </Text>
      </Pressable>

      <Pressable
        style={[styles.card, styles.cardSecondary]}
        onPress={() => navigation.navigate('Login')}>
        <Text style={[styles.cardTitle, styles.cardTitleDark]}>Ya tengo cuenta</Text>
        <Text style={[styles.cardDesc, styles.cardDescDark]}>
          Inicia sesión con tu correo y contraseña
        </Text>
      </Pressable>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: { alignItems: 'center', marginBottom: spacing.xl, marginTop: spacing.xl },
  logo: { fontSize: 56, marginBottom: spacing.md },
  title: { ...typography.title, fontSize: 32, color: colors.text },
  subtitle: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: spacing.sm,
  },
  card: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    padding: spacing.lg,
    marginBottom: spacing.md,
  },
  cardSecondary: { backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border },
  cardTitle: { ...typography.subtitle, color: '#fff', marginBottom: 4 },
  cardDesc: { ...typography.caption, color: 'rgba(255,255,255,0.85)' },
  cardTitleDark: { color: colors.text },
  cardDescDark: { color: colors.textSecondary },
});
