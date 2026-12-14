import { api } from './api';
import { toRegistrarUsuarioRequestDto, toUsuarioResponseDto } from '../dto/usuario.dto';

export const iniciarSesion = async (credenciales) => {
  const response = await api.post('/auth/login', credenciales);
  return {
    token: response.data.token,
    tipoToken: response.data.tipoToken,
    expiraEn: response.data.expiraEn,
    usuario: toUsuarioResponseDto(response.data.usuario),
  };
};

export const registrar = async (datos) => {
  const response = await api.post('/auth/register', toRegistrarUsuarioRequestDto(datos));
  return {
    mensaje: response.data.mensaje,
    usuario: toUsuarioResponseDto(response.data.usuario),
  };
};

export const obtenerSesion = async () => {
  const response = await api.get('/auth/me');
  return {
    usuario: toUsuarioResponseDto(response.data.usuario),
  };
};

export const actualizarPerfil = async (datos) => {
  const response = await api.put('/auth/me', {
    nombre: String(datos.nombre || '').trim(),
    email: String(datos.email || '').trim(),
    telefono: datos.telefono ? String(datos.telefono).trim() : undefined,
  });
  return {
    usuario: toUsuarioResponseDto(response.data.usuario),
    token: response.data.token,
    expiraEn: response.data.expiraEn,
    mensaje: response.data.mensaje,
  };
};

export const cambiarPassword = async ({ passwordActual, passwordNueva }) => {
  const response = await api.patch('/auth/me/password', { passwordActual, passwordNueva });
  return response.data;
};
