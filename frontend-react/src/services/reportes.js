import { api } from './api';

export const resumen = async () => {
  const response = await api.get('/reportes/resumen');
  return response.data.resumen;
};

export const ventas = async ({ desde, hasta } = {}) => {
  const response = await api.get('/reportes/ventas', {
    params: { ...(desde ? { desde } : {}), ...(hasta ? { hasta } : {}) },
  });
  return response.data.reporte;
};
