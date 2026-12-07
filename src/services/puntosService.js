import { respuestaMock } from '../data/puntos.mock';

export const obtenerPuntosInteres = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        if (!respuestaMock || respuestaMock.status !== true) {
          reject(new Error(respuestaMock?.error || 'Error al consultar los datos.'));
          return;
        }
        resolve(respuestaMock.data);
      } catch (err) {
        reject(new Error('Fallo inesperado en el servicio.'));
      }
    }, 500);
  });
};