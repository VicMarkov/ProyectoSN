export function toContactoRequestDto(datos) {
  const tipoConsulta =
    datos.tipoConsulta ||
    (datos.motivo === 'stock'
      ? 'STOCK'
      : datos.motivo === 'reparacion'
        ? 'REPARACION'
        : 'OTRA');

  return {
    nombre: String(datos.nombre ?? '').trim(),
    email: String(datos.email ?? '').trim(),
    telefono: datos.telefono ? String(datos.telefono).trim() : undefined,
    tipoConsulta,
    mensaje: String(datos.mensaje ?? '').trim(),
  };
}

export function toContactoResponseDto(contacto) {
  if (!contacto) return null;
  return {
    id: Number(contacto.id),
    idUsuario: contacto.idUsuario === null ? null : Number(contacto.idUsuario),
    nombre: contacto.nombre,
    email: contacto.email,
    telefono: contacto.telefono,
    tipoConsulta: contacto.tipoConsulta,
    mensaje: contacto.mensaje,
    fechaEnvio: contacto.fechaEnvio,
    estado: contacto.estado,
  };
}
