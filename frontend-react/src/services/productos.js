import { api } from './api';
import {
  toCrearProductoRequestDto,
  toActualizarProductoRequestDto,
  toProductoResponseDto,
} from '../dto/producto.dto';

const parametrosLimpios = (parametros) => {
  const resultado = {};
  Object.entries(parametros).forEach(([clave, valor]) => {
    if (valor !== undefined && valor !== null && valor !== '') resultado[clave] = valor;
  });
  return resultado;
};

export const listar = async (parametros = {}) => {
  const response = await api.get('/productos', {
    params: parametrosLimpios({
      categoria: parametros.categoria,
      q: parametros.q,
      pagina: parametros.pagina,
      limite: parametros.limite,
    }),
  });
  return {
    productos: (response.data.productos || []).map(toProductoResponseDto),
    paginacion: response.data.paginacion,
  };
};

export const listarAdmin = async (parametros = {}) => {
  const response = await api.get('/productos/admin', {
    params: parametrosLimpios({
      q: parametros.q,
      activo: parametros.activo,
      pagina: parametros.pagina,
      limite: parametros.limite,
    }),
  });
  return {
    productos: (response.data.productos || []).map(toProductoResponseDto),
    paginacion: response.data.paginacion,
  };
};

export const obtener = async (id) => {
  const response = await api.get(`/productos/${id}`);
  return {
    producto: toProductoResponseDto(response.data.producto),
  };
};

export const listarCategorias = async () => {
  const response = await api.get('/productos/categorias');
  return response.data.categorias;
};

export const listarDestacados = async (limite = 6) => {
  const response = await api.get('/productos/destacados', { params: { limite } });
  return {
    productos: (response.data.productos || []).map(toProductoResponseDto),
  };
};

export const listarCriticos = async (limite = 50) => {
  const response = await api.get('/productos/criticos', { params: { limite } });
  return {
    productos: (response.data.productos || []).map(toProductoResponseDto),
  };
};

export const listarMarcas = async () => {
  const response = await api.get('/productos/marcas');
  return response.data.marcas;
};

export const crear = async (datos) => {
  const response = await api.post('/productos', toCrearProductoRequestDto(datos));
  return {
    mensaje: response.data.mensaje,
    producto: toProductoResponseDto(response.data.producto),
  };
};

export const actualizar = async (id, datos) => {
  const response = await api.put(`/productos/${id}`, toActualizarProductoRequestDto(datos));
  return {
    mensaje: response.data.mensaje,
    producto: toProductoResponseDto(response.data.producto),
  };
};

export const cambiarEstado = async (id, activo) => {
  const response = await api.patch(`/productos/${id}/estado`, { activo });
  return {
    mensaje: response.data.mensaje,
    producto: toProductoResponseDto(response.data.producto),
  };
};

export const ajustarStock = async (id, datos) => {
  const response = await api.put(`/productos/${id}/stock`, datos);
  return {
    mensaje: response.data.mensaje,
    producto: toProductoResponseDto(response.data.producto),
    movimiento: response.data.movimiento,
  };
};
