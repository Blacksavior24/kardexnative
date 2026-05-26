import React, { useState } from 'react';
import {
  FlatList,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import type { Client } from '../../types/client';
import type { Supplier } from '../../types/supplier';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { colors, spacing, typography } from '../../theme';

interface TerceroPickerProps {
  label: string;
  value: string;
  terceroId?: string;
  items: Client[] | Supplier[];
  onChange: (nombre: string, id?: string) => void;
}

export function TerceroPicker({
  label,
  value,
  terceroId,
  items,
  onChange,
}: TerceroPickerProps) {
  const [open, setOpen] = useState(false);
  const [customMode, setCustomMode] = useState(false);

  const selectedName =
    items.find(i => i.id === terceroId)?.nombre ?? value;

  return (
    <View>
      <Text style={styles.label}>{label}</Text>
      <Pressable style={styles.trigger} onPress={() => setOpen(true)}>
        <Text style={selectedName ? styles.value : styles.placeholder}>
          {selectedName || `Seleccionar ${label.toLowerCase()}`}
        </Text>
      </Pressable>
      {!customMode && (
        <Pressable onPress={() => setCustomMode(true)}>
          <Text style={styles.link}>Escribir otro nombre</Text>
        </Pressable>
      )}
      {customMode && (
        <Input
          label={`${label} (texto libre)`}
          value={value}
          onChangeText={text => onChange(text, undefined)}
        />
      )}

      <Modal visible={open} transparent animationType="slide">
        <View style={styles.overlay}>
          <View style={styles.sheet}>
            <Text style={styles.title}>{label}</Text>
            <FlatList
              data={items}
              keyExtractor={i => i.id}
              ListEmptyComponent={
                <Text style={styles.empty}>No hay registros. Usa texto libre.</Text>
              }
              renderItem={({ item }) => (
                <Pressable
                  style={[
                    styles.item,
                    terceroId === item.id && styles.itemSelected,
                  ]}
                  onPress={() => {
                    onChange(item.nombre, item.id);
                    setCustomMode(false);
                    setOpen(false);
                  }}>
                  <Text style={styles.itemName}>{item.nombre}</Text>
                  {item.telefono ? (
                    <Text style={styles.itemSub}>{item.telefono}</Text>
                  ) : null}
                </Pressable>
              )}
            />
            <Button title="Cerrar" variant="ghost" onPress={() => setOpen(false)} />
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  label: { ...typography.caption, color: colors.textSecondary, marginBottom: 4 },
  trigger: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    padding: spacing.md,
    backgroundColor: colors.surface,
  },
  value: { ...typography.body, color: colors.text },
  placeholder: { ...typography.body, color: colors.muted },
  link: {
    ...typography.caption,
    color: colors.primary,
    marginTop: spacing.xs,
  },
  overlay: {
    flex: 1,
    backgroundColor: colors.overlay,
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    maxHeight: '70%',
    padding: spacing.lg,
  },
  title: { ...typography.subtitle, marginBottom: spacing.md },
  empty: { textAlign: 'center', color: colors.muted, padding: spacing.lg },
  item: {
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  itemSelected: { backgroundColor: '#EEF2FF' },
  itemName: { ...typography.label, color: colors.text },
  itemSub: { ...typography.caption, color: colors.textSecondary },
});
