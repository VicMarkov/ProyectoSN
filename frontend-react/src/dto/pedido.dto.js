export function toCrearPedidoRequestDto(datos) {
  return {
    items: (datos.items || []).map((item) => ({
      idProducto: Number(item.idProducto),
      cantidad: Number(item.cantidad),
    })),
    tipoEntrega: datos.tipoEntrega,
    nombreContacto: String(datos.nombreContacto ?? '').trim(),
    emailContacto: String(datos.emailContacto ?? '').trim(),
    telefonoContacto: String(datos.telefonoContacto ?? '').trim(),
    direccionDespacho: datos.direccionDespacho ? String(datos.direccionDespacho).trim() : undefined,
  };
}

export function toPedidoResponseDto(pedido) {
  if (!pedido) return null;
  return {
    id: Number(pedido.id),
    numeroPedido: pedido.numeroPedido,
    codigoSeguimiento: pedido.codigoSeguimiento ?? null,
    idUsuario: Number(pedido.idUsuario),
    cliente: pedido.cliente,
    clienteEmail: pedido.clienteEmail,
    fechaCreacion: pedido.fechaCreacion,
    fechaActualizacion: pedido.fechaActualizacion,
    estado: pedido.estado,
    tipoEntrega: pedido.tipoEntrega,
    nombreContacto: pedido.nombreContacto,
    emailContacto: pedido.emailContacto,
    telefonoContacto: pedido.telefonoContacto,
    direccionDespacho: pedido.direccionDespacho,
    subtotal: Number(pedido.subtotal),
    costoEnvio: Number(pedido.costoEnvio),
    total: Number(pedido.total),
    items: pedido.items !== undefined ? Number(pedido.items) : undefined,
    unidades: pedido.unidades !== undefined ? Number(pedido.unidades) : undefined,
    detalle: Array.isArray(pedido.detalle) ? pedido.detalle.map(toPedidoDetalleResponseDto) : undefined,
    historial: Array.isArray(pedido.historial) ? pedido.historial.map(toHistorialResponseDto) : undefined,
  };
}

export function toPedidoDetalleResponseDto(detalle) {
  if (!detalle) return null;
  return {
    id: Number(detalle.id),
    idProducto: Number(detalle.idProducto),
    sku: detalle.sku,
    nombre: detalle.nombre,
    modelo: detalle.modelo,
    cantidad: Number(detalle.cantidad),
    precioUnitario: Number(detalle.precioUnitario),
    subtotal: Number(detalle.subtotal),
  };
}

export function toHistorialResponseDto(historial) {
  if (!historial) return null;
  return {
    id: Number(historial.id),
    estadoAnterior: historial.estadoAnterior,
    estadoNuevo: historial.estadoNuevo,
    fechaCambio: historial.fechaCambio,
    usuario: historial.usuario,
    observacion: historial.observacion,
  };
}
