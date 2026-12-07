import React from 'react';
import { SafeAreaView, View, Text, FlatList, StyleSheet, Platform, StatusBar } from 'react-native';
import { usePuntos } from '../hooks/usePuntos';
import { CategoryFilter } from '../components/CategoryFilter';
import { PuntoCard } from '../components/PuntoCard';
import { PuntoDetailModal } from '../components/PuntoDetailModal';
import { StateFeedback } from '../components/StateFeedback';
import { colors } from '../theme/colors';

export const HomeScreen = () => {
  const {
    puntos,
    categoriaActiva,
    puntoSeleccionado,
    loading,
    error,
    cambiarCategoria,
    seleccionarPunto,
    cerrarDetalle,
    recargar,
  } = usePuntos();

  const mostrarLista = !loading && !error && puntos.length > 0;

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />

      <View style={styles.header}>
        <Text style={styles.titulo}>Puntos Ciclistas</Text>
        <Text style={styles.subtitulo}>
          Avenida Boyacá · {puntos.length} disponibles
        </Text>
      </View>

      <CategoryFilter
        categoriaActiva={categoriaActiva}
        onSelectCategory={cambiarCategoria}
      />

      {mostrarLista ? (
        <FlatList
          data={puntos}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => (
            <PuntoCard punto={item} onPress={seleccionarPunto} />
          )}
          contentContainerStyle={styles.listContent}
        />
      ) : (
        <StateFeedback
          loading={loading}
          error={error}
          isEmpty={!loading && !error && puntos.length === 0}
          onRetry={recargar}
          onResetFilter={() => cambiarCategoria('todas')}
        />
      )}

      <PuntoDetailModal punto={puntoSeleccionado} onClose={cerrarDetalle} />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
    // Asegura que en dispositivos Android se respete la barra de estado de forma nativa
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight || 24 : 0,
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 4,
  },
  titulo: {
    fontSize: 24,
    fontWeight: '800',
    color: colors.textPrimary,
  },
  subtitulo: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: 2,
  },
  listContent: {
    paddingTop: 6,
    paddingBottom: 24,
  },
});