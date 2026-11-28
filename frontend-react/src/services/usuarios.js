import { api } from './api';
import {
  toCrearUsuarioRequestDto,
  toActualizarUsuarioRequestDto,
  toUsuarioResponseDto,
} from '../dto/usuario.dto';

const parametrosLimpios = (parametros) => {
  const resultado = {};
  Object.entries(parametros).forEach(([clave, valor]) => {
    if (valor !== undefined && valor !== null && valor !== '') resultado[clave] = valor;
  });
  return resultado;
};

export const listar = async (parametros = {}) => {
  const response = await api.get('/usuarios', {
    params: parametrosLimpios({
      q: parametros.q,
      rol: parametros.rol,
      activo: parametros.activo,
      pagina: parametros.pagina,
      limite: parametros.limite,
    }),
  });
  return {
    usuarios: (response.data.usuarios || []).map(toUsuarioResponseDto),
    paginacion: response.data.paginacion,
  };
};

export const listarRoles = async () => {
  const response = await api.get('/usuarios/roles');
  return response.data.roles;
};

export const obtener = async (id) => {
  const response = await api.get(`/usuarios/${id}`);
  return {
    usuario: toUsuarioResponseDto(response.data.usuario),
  };
};

export const crear = async (datos) => {
  const response = await api.post('/usuarios', toCrearUsuarioRequestDto(datos));
  return {
    mensaje: response.data.mensaje,
    usuario: toUsuarioResponseDto(response.data.usuario),
  };
};

export const actualizar = async (id, datos) => {
  const response = await api.put(`/usuarios/${id}`, toActualizarUsuarioRequestDto(datos));
  return {
    mensaje: response.data.mensaje,
    usuario: toUsuarioResponseDto(response.data.usuario),
  };
};

export const cambiarEstado = async (id, activo) => {
  const response = await api.patch(`/usuarios/${id}/estado`, { activo });
  return {
    mensaje: response.data.mensaje,
    usuario: toUsuarioResponseDto(response.data.usuario),
  };
};

export const restablecerPassword = async (id, password) => {
  const response = await api.patch(`/usuarios/${id}/password`, { password });
  return response.data;
};

export const eliminar = async (id) => {
  const response = await api.delete(`/usuarios/${id}`);
  return response.data;
};
