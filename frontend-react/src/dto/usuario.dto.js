export function toRegistrarUsuarioRequestDto(formulario) {
  return toCrearUsuarioRequestDto(formulario);
}

export function toCrearUsuarioRequestDto(formulario) {
  return {
    nombre: String(formulario.nombre ?? '').trim(),
    email: String(formulario.email ?? '').trim(),
    password: formulario.password,
    telefono: formulario.telefono ? String(formulario.telefono).trim() : undefined,
    rol: formulario.rol,
  };
}

export function toActualizarUsuarioRequestDto(formulario) {
  return {
    nombre: String(formulario.nombre ?? '').trim(),
    email: String(formulario.email ?? '').trim(),
    telefono: formulario.telefono ? String(formulario.telefono).trim() : undefined,
    rol: formulario.rol,
  };
}

export function toUsuarioResponseDto(usuario) {
  if (!usuario) return null;
  return {
    id: Number(usuario.id),
    nombre: usuario.nombre,
    email: usuario.email,
    telefono: usuario.telefono ?? null,
    rol: usuario.rol,
    activo: usuario.activo,
    fechaCreacion: usuario.fechaCreacion ?? usuario.fecha_creacion,
  };
}
