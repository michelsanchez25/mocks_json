import React from 'react';
import { ScrollView, TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import { colors } from '../theme/colors';

const CATEGORIAS = [
  { id: 'todas', label: 'Todos' },
  { id: 'taller', label: 'Taller' },
  { id: 'hidratacion', label: 'Hidratacion' },
  { id: 'comida', label: 'Comida' },
  { id: 'informacion', label: 'Informacion' },
];

export const CategoryFilter = ({ categoriaActiva, onSelectCategory }) => (
  <View style={styles.wrapper}>
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.container}>
      {CATEGORIAS.map((cat) => {
        const activa = categoriaActiva === cat.id;
        return (
          <TouchableOpacity
            key={cat.id}
            style={[styles.chip, activa && styles.chipActivo]}
            onPress={() => onSelectCategory(cat.id)}
          >
            <Text style={[styles.chipTexto, activa && styles.chipTextoActivo]}>{cat.label}</Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  </View>
);

const styles = StyleSheet.create({
  wrapper: { paddingVertical: 10, backgroundColor: colors.background },
  container: { paddingHorizontal: 16, gap: 8 },
  chip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border },
  chipActivo: { backgroundColor: colors.primary, borderColor: colors.primary },
  chipTexto: { fontSize: 14, fontWeight: '600', color: colors.textSecondary },
  chipTextoActivo: { color: '#FFFFFF' },
});
