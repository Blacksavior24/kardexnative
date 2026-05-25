import React from 'react';
import { StyleSheet, Text } from 'react-native';
import { colors, typography } from '../../theme';

interface SectionTitleProps {
  title: string;
}

export function SectionTitle({ title }: SectionTitleProps) {
  return <Text style={styles.title}>{title}</Text>;
}

const styles = StyleSheet.create({
  title: { ...typography.subtitle, color: colors.text, marginBottom: 4 },
});
