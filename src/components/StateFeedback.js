import React from 'react';
import { View, Text, ActivityIndicator, TouchableOpacity, StyleSheet } from 'react-native';
import { colors } from '../theme/colors';

export const StateFeedback = ({ loading, error, isEmpty, onRetry, onResetFilter }) => {
  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={styles.mensaje}>Cargando puntos...</Text>
      </View>
    );
  }
  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.mensaje}>{error}</Text>
        <TouchableOpacity style={styles.boton} onPress={onRetry}>
          <Text style={styles.botonTexto}>Reintentar</Text>
        </TouchableOpacity>
      </View>
    );
  }
  if (isEmpty) {
    return (
      <View style={styles.center}>
        <Text style={styles.mensaje}>No hay puntos en esta categoria.</Text>
        <TouchableOpacity style={styles.boton} onPress={onResetFilter}>
          <Text style={styles.botonTexto}>Ver todos</Text>
        </TouchableOpacity>
      </View>
    );
  }
  return null;
};

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  mensaje: { fontSize: 15, color: colors.textSecondary, textAlign: 'center', marginVertical: 10 },
  boton: { backgroundColor: colors.primary, paddingHorizontal: 20, paddingVertical: 10, borderRadius: 10 },
  botonTexto: { color: '#FFFFFF', fontWeight: '700', fontSize: 14 },
});