import { api } from './api';
import {
  toCrearPedidoRequestDto,
  toPedidoResponseDto,
} from '../dto/pedido.dto';

const parametrosLimpios = (parametros) => {
  const resultado = {};
  Object.entries(parametros).forEach(([clave, valor]) => {
    if (valor !== undefined && valor !== null && valor !== '') resultado[clave] = valor;
  });
  return resultado;
};

export const crear = async (datos) => {
  const response = await api.post('/pedidos', toCrearPedidoRequestDto(datos));
  return {
    mensaje: response.data.mensaje,
    pedido: toPedidoResponseDto(response.data.pedido),
  };
};

export const listar = async (parametros = {}) => {
  const response = await api.get('/pedidos', {
    params: parametrosLimpios({
      estado: parametros.estado,
      idUsuario: parametros.idUsuario,
      pagina: parametros.pagina,
      limite: parametros.limite,
    }),
  });
  return {
    pedidos: (response.data.pedidos || []).map(toPedidoResponseDto),
    paginacion: response.data.paginacion,
  };
};

export const obtener = async (id) => {
  const response = await api.get(`/pedidos/${id}`);
  return {
    pedido: toPedidoResponseDto(response.data.pedido),
  };
};

export const cambiarEstado = async (id, estado, observacion = '') => {
  const response = await api.patch(`/pedidos/${id}/estado`, { estado, observacion });
  return {
    mensaje: response.data.mensaje,
    pedido: toPedidoResponseDto(response.data.pedido),
  };
};
