import { api } from './api';
import { toContactoRequestDto, toContactoResponseDto } from '../dto/contacto.dto';

export const enviar = async (datos) => {
  const response = await api.post('/contacto', toContactoRequestDto(datos));
  return {
    mensaje: response.data.mensaje,
    contacto: toContactoResponseDto(response.data.contacto),
  };
};

export const listar = async (parametros = {}) => {
  const response = await api.get('/contacto', {
    params: {
      estado: parametros.estado,
      pagina: parametros.pagina,
      limite: parametros.limite,
    },
  });
  return {
    contactos: (response.data.contactos || []).map(toContactoResponseDto),
    paginacion: response.data.paginacion,
  };
};
