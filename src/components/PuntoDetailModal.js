import React from 'react';
import { Modal, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors } from '../theme/colors';

export const PuntoDetailModal = ({ punto, onClose }) => {
  if (!punto) return null;

  return (
    <Modal visible={Boolean(punto)} transparent animationType="slide" onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={styles.sheet}>
          <Text style={styles.titulo}>{punto.nombre}</Text>
          <Text style={styles.label}>Descripcion</Text>
          <Text style={styles.descripcion}>{punto.descripcion}</Text>
          <Text style={styles.label}>Referencia</Text>
          <Text style={styles.referencia}>{punto.referencia}</Text>
          <View style={styles.coordsBox}>
            <Text style={styles.coordsText}>Lat: {punto.ubicacion.lat} | Lng: {punto.ubicacion.lng}</Text>
          </View>
          <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
            <Text style={styles.closeBtnText}>Cerrar detalle</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(23, 37, 42, 0.55)', justifyContent: 'flex-end' },
  sheet: { backgroundColor: colors.surface, borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 24 },
  titulo: { fontSize: 20, fontWeight: '800', color: colors.textPrimary, marginBottom: 12 },
  label: { fontSize: 12, fontWeight: '700', color: colors.textSecondary, textTransform: 'uppercase', marginTop: 10 },
  descripcion: { fontSize: 15, color: colors.textPrimary, marginBottom: 8 },
  referencia: { fontSize: 15, color: colors.textPrimary, marginBottom: 12 },
  coordsBox: { backgroundColor: colors.background, padding: 12, borderRadius: 10, marginBottom: 20 },
  coordsText: { fontSize: 13, fontWeight: '600', color: colors.textSecondary, textAlign: 'center' },
  closeBtn: { backgroundColor: colors.primary, paddingVertical: 14, borderRadius: 12, alignItems: 'center' },
  closeBtnText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
});