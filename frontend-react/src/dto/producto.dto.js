export function toCrearProductoRequestDto(formulario) {
  return {
    sku: String(formulario.sku ?? '').trim(),
    nombre: String(formulario.nombre ?? '').trim(),
    modelo: formulario.modelo ? String(formulario.modelo).trim() : undefined,
    descripcion: formulario.descripcion ? String(formulario.descripcion).trim() : undefined,
    precio: Number(formulario.precio),
    stock: Number(formulario.stock),
    stockMinimo: Number(formulario.stockMinimo),
    idCategoria: Number(formulario.idCategoria),
    idMarca: Number(formulario.idMarca),
    destacado: Boolean(formulario.destacado),
  };
}

export function toActualizarProductoRequestDto(formulario) {
  return toCrearProductoRequestDto(formulario);
}

export function toProductoResponseDto(producto) {
  if (!producto) return null;
  return {
    id: Number(producto.id),
    sku: producto.sku,
    nombre: producto.nombre,
    modelo: producto.modelo,
    descripcion: producto.descripcion,
    precio: Number(producto.precio),
    stock: Number(producto.stock),
    stockMinimo: Number(producto.stockMinimo),
    idCategoria: Number(producto.idCategoria),
    idMarca: Number(producto.idMarca),
    categoria: producto.categoria,
    marca: producto.marca,
    activo: producto.activo,
    destacado: Boolean(producto.destacado),
    fechaCreacion: producto.fechaCreacion,
    fechaActualizacion: producto.fechaActualizacion,
  };
}
