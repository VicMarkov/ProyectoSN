import { api } from './api';

export const listar = async () => {
  const response = await api.get('/productos/categorias');
  return response.data.categorias || [];
};

export const listarAdmin = async () => {
  const response = await api.get('/productos/categorias/admin');
  return response.data.categorias || [];
};

export const crear = async ({ nombre, descripcion }) => {
  const response = await api.post('/productos/categorias', {
    nombre: String(nombre || '').trim(),
    descripcion: descripcion ? String(descripcion).trim() : undefined,
  });
  return response.data;
};

export const actualizar = async (id, { nombre, descripcion }) => {
  const response = await api.put(`/productos/categorias/${id}`, {
    nombre: String(nombre || '').trim(),
    descripcion: descripcion ? String(descripcion).trim() : undefined,
  });
  return response.data;
};

export const cambiarEstado = async (id, activo) => {
  const response = await api.patch(`/productos/categorias/${id}/estado`, { activo });
  return response.data;
};

export const eliminar = async (id) => {
  const response = await api.delete(`/productos/categorias/${id}`);
  return response.data;
};
