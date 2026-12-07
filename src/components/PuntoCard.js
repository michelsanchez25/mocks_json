import React from 'react';
import { TouchableOpacity, View, Text, StyleSheet } from 'react-native';
import { colors } from '../theme/colors';

export const PuntoCard = ({ punto, onPress }) => {
  const badgeStyle = colors.categorias[punto.categoria] || { bg: colors.primaryLight, text: colors.primary };

  return (
    <TouchableOpacity style={styles.card} onPress={() => onPress(punto.id)} activeOpacity={0.8}>
      <View style={styles.infoContainer}>
        <View style={styles.topRow}>
          <Text style={styles.nombre} numberOfLines={1}>{punto.nombre}</Text>
          <View style={[styles.badge, { backgroundColor: badgeStyle.bg }]}>
            <Text style={[styles.badgeText, { color: badgeStyle.text }]}>{punto.categoria.toUpperCase()}</Text>
          </View>
        </View>
        <Text style={styles.referencia} numberOfLines={1}>{punto.referencia}</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: { backgroundColor: colors.surface, marginHorizontal: 16, marginBottom: 10, padding: 14, borderRadius: 12, borderWidth: 1, borderColor: colors.border },
  infoContainer: { flex: 1 },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  nombre: { flex: 1, fontSize: 16, fontWeight: '700', color: colors.textPrimary },
  badge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6 },
  badgeText: { fontSize: 10, fontWeight: '700' },
  referencia: { fontSize: 13, color: colors.textSecondary },
});