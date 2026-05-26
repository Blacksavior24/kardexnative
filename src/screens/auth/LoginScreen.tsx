import React, { useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { AuthStackParamList } from '../../navigation/types';
import { Screen } from '../../components/ui/Screen';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { useAuth } from '../../context/AuthContext';
import { getDemoCredentials } from '../../api/auth.api';
import { colors, spacing, typography } from '../../theme';

type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>;

export function LoginScreen({ navigation }: Props) {
  const { login, loadDemo } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async () => {
    setLoading(true);
    setError(null);
    const err = await login({ email, password });
    setLoading(false);
    if (err) {
      setError(err);
    }
  };

  const handleDemo = async () => {
    setLoading(true);
    setError(null);
    const err = await loadDemo();
    setLoading(false);
    if (err) {
      Alert.alert('Error', err);
    }
  };

  const demo = getDemoCredentials();

  return (
    <Screen>
      <Text style={styles.title}>Iniciar sesión</Text>
      <Text style={styles.subtitle}>Ingresa con tu correo y contraseña</Text>

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <Input
        label="Correo"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        placeholder="tu@negocio.com"
      />
      <Input
        label="Contraseña"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        placeholder="Mínimo 6 caracteres"
      />

      <Button title="Entrar" onPress={handleLogin} loading={loading} />

      <Pressable onPress={handleDemo} disabled={loading}>
        <Text style={styles.demoLink}>Probar con datos demo</Text>
      </Pressable>
      <Text style={styles.demoHint}>
        Demo: {demo.email} / {demo.password}
      </Text>

      <Pressable onPress={() => navigation.navigate('Register')}>
        <Text style={styles.link}>¿No tienes cuenta? Regístrate</Text>
      </Pressable>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { ...typography.title, color: colors.text },
  subtitle: { ...typography.body, color: colors.textSecondary, marginBottom: spacing.lg },
  error: { color: colors.danger, marginBottom: spacing.sm },
  demoLink: {
    ...typography.label,
    color: colors.primary,
    textAlign: 'center',
    marginTop: spacing.md,
  },
  demoHint: {
    ...typography.caption,
    color: colors.muted,
    textAlign: 'center',
    marginTop: spacing.xs,
  },
  link: {
    ...typography.body,
    color: colors.primary,
    textAlign: 'center',
    marginTop: spacing.lg,
  },
});
