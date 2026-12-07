import { useState, useEffect, useMemo, useCallback } from 'react';
import { obtenerPuntosInteres } from '../services/puntosService';

export const usePuntos = () => {
  const [puntosOriginales, setPuntosOriginales] = useState([]);
  const [categoriaActiva, setCategoriaActiva] = useState('todas');
  const [puntoSeleccionadoId, setPuntoSeleccionadoId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const cargarDatos = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const datos = await obtenerPuntosInteres();
      setPuntosOriginales(datos);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    cargarDatos();
  }, [cargarDatos]);

  const puntosFiltrados = useMemo(() => {
    if (categoriaActiva === 'todas') return puntosOriginales;
    return puntosOriginales.filter((p) => p.categoria === categoriaActiva);
  }, [puntosOriginales, categoriaActiva]);

  const puntoSeleccionado = useMemo(() => {
    if (puntoSeleccionadoId === null) return null;
    return puntosOriginales.find((p) => p.id === puntoSeleccionadoId) || null;
  }, [puntosOriginales, puntoSeleccionadoId]);

  return {
    puntos: puntosFiltrados,
    categoriaActiva,
    puntoSeleccionado,
    loading,
    error,
    cambiarCategoria: (cat) => { setCategoriaActiva(cat); setPuntoSeleccionadoId(null); },
    seleccionarPunto: (id) => setPuntoSeleccionadoId(id),
    cerrarDetalle: () => setPuntoSeleccionadoId(null),
    recargar: cargarDatos,
  };
};