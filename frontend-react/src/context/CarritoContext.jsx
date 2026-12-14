import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { PRODUCTOS } from '../data/productos';

const CLAVE_CARRITO = 'sonidovivo_carrito';

const CarritoContexto = createContext(null);

function normalizarProducto(entrada) {
  if (!entrada) return null;

  if (typeof entrada === 'string') {
    const guardado = PRODUCTOS.find((producto) => producto.codigo === entrada);
    if (!guardado) return null;
    return {
      ...guardado,
      id: guardado.id ?? null,
      sku: guardado.sku || guardado.codigo,
      codigo: guardado.codigo,
    };
  }

  const codigo = entrada.codigo || entrada.sku;
  if (!codigo) return null;

  return {
    id: entrada.id ?? null,
    codigo,
    sku: entrada.sku || codigo,
    nombre: entrada.nombre,
    categoria: entrada.categoria,
    marca: entrada.marca,
    modelo: entrada.modelo,
    descripcion: entrada.descripcion,
    precio: Number(entrada.precio),
    stock: Number(entrada.stock),
    destacado: Boolean(entrada.destacado),
  };
}

function hidratarItem(item) {
  if (!item) return null;

  let entrada = item.producto || item;
  if (!entrada.nombre && item.codigo) {
    const guardado = PRODUCTOS.find((producto) => producto.codigo === item.codigo);
    if (!guardado) return null;
    entrada = { ...guardado, cantidad: item.cantidad };
  }

  const producto = normalizarProducto(entrada);
  if (!producto) return null;
  const cantidad = Math.max(1, Math.min(Number(item.cantidad) || 1, Math.max(1, producto.stock)));
  return { codigo: producto.codigo, cantidad, producto };
}

function leerCarritoGuardado() {
  try {
    const datos = localStorage.getItem(CLAVE_CARRITO);
    if (!datos) return [];
    const guardados = JSON.parse(datos);
    if (!Array.isArray(guardados)) return [];
    return guardados.map(hidratarItem).filter(Boolean);
  } catch (error) {
    console.warn('No se pudo leer el carrito guardado:', error);
    return [];
  }
}

export function CarritoProvider({ children }) {
  const [items, setItems] = useState(leerCarritoGuardado);

  useEffect(() => {
    localStorage.setItem(CLAVE_CARRITO, JSON.stringify(items));
  }, [items]);

  function productoDe(codigo) {
    const item = items.find((linea) => linea.codigo === codigo);
    if (item) return item.producto;
    const guardado = PRODUCTOS.find((producto) => producto.codigo === codigo);
    return guardado ? normalizarProducto(guardado) : undefined;
  }

  function agregarProducto(entrada, cantidad = 1) {
    const producto = normalizarProducto(entrada);
    if (!producto || producto.stock <= 0) return;

    const cantidadValida = Math.max(1, Number(cantidad) || 1);

    setItems((anteriores) => {
      const existente = anteriores.find((item) => item.codigo === producto.codigo);
      if (existente) {
        return anteriores.map((item) =>
          item.codigo === producto.codigo
            ? {
                ...item,
                producto,
                cantidad: Math.min(item.cantidad + cantidadValida, producto.stock),
              }
            : item
        );
      }
      return [
        ...anteriores,
        {
          codigo: producto.codigo,
          cantidad: Math.min(cantidadValida, producto.stock),
          producto,
        },
      ];
    });
  }

  function actualizarCantidad(codigo, cantidad) {
    setItems((anteriores) =>
      anteriores.map((item) => {
        if (item.codigo !== codigo) return item;
        const limite = Math.max(1, item.producto.stock);
        const nueva = Math.max(1, Math.min(Number(cantidad) || 1, limite));
        return { ...item, cantidad: nueva };
      })
    );
  }

  function quitarProducto(codigo) {
    setItems((anteriores) => anteriores.filter((item) => item.codigo !== codigo));
  }

  function vaciarCarrito() {
    setItems([]);
  }

  const totales = useMemo(() => {
    let subtotal = 0;
    let cantidadItems = 0;
    items.forEach((item) => {
      subtotal += item.producto.precio * item.cantidad;
      cantidadItems += item.cantidad;
    });
    return { subtotal, cantidadItems };
  }, [items]);

  const valor = {
    items,
    productoDe,
    agregarProducto,
    actualizarCantidad,
    quitarProducto,
    vaciarCarrito,
    totales,
  };

  return <CarritoContexto.Provider value={valor}>{children}</CarritoContexto.Provider>;
}

export function useCart() {
  const contexto = useContext(CarritoContexto);
  if (!contexto) {
    throw new Error('useCart debe usarse dentro de <CarritoProvider>.');
  }
  return contexto;
}
