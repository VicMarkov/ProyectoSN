// Suite de la página Catálogo (filtros, búsqueda y agregar al carrito).
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Catalogo from './Catalogo';
import { PRODUCTOS } from '../data/productos';
import { conProveedores, CLAVE_CARRITO } from '../test/helpers';

vi.mock('../services/api', async () => {
  const actual = await vi.importActual('../services/api');
  return {
    ...actual,
    api: { get: vi.fn(), post: vi.fn() },
  };
});

import { api } from '../services/api';

const API_PRODUCTOS = {
  productos: PRODUCTOS.map((producto, indice) => ({
    id: indice + 1,
    sku: producto.codigo,
    categoria: producto.categoria,
    nombre: producto.nombre,
    marca: producto.marca,
    modelo: producto.modelo,
    stock: producto.stock,
    precio: producto.precio,
    descripcion: producto.descripcion,
  })),
  paginacion: { total: PRODUCTOS.length },
};

beforeEach(() => {
  api.get.mockResolvedValue({ data: API_PRODUCTOS });
});

afterEach(() => {
  vi.clearAllMocks();
});

const GUITARRAS = PRODUCTOS.filter((p) => p.categoria === 'Guitarras Acústicas').length;

describe('Catalogo', () => {
  it('lista todos los productos del catálogo al abrir', async () => {
    conProveedores(<Catalogo />);
    await screen.findByText(new RegExp(`${PRODUCTOS.length} producto\\(s\\) encontrados`));
    expect(screen.getAllByRole('button', { name: 'Agregar al carrito' })).toHaveLength(PRODUCTOS.length);
  });

  it('filtra por categoría', async () => {
    const usuario = userEvent.setup();
    conProveedores(<Catalogo />);
    await screen.findByText(new RegExp(`${PRODUCTOS.length} producto\\(s\\) encontrados`));

    await usuario.selectOptions(screen.getByLabelText('Categoría'), 'Guitarras Acústicas');

    expect(screen.getByText(new RegExp(`${GUITARRAS} producto\\(s\\) encontrados`))).toBeInTheDocument();
  });

  it('busca por nombre o marca', async () => {
    const usuario = userEvent.setup();
    conProveedores(<Catalogo />);
    await screen.findByText(new RegExp(`${PRODUCTOS.length} producto\\(s\\) encontrados`));

    await usuario.type(screen.getByLabelText('Buscar por nombre o marca'), 'Stratocaster');

    expect(screen.getByText('Guitarra Eléctrica Stratocaster')).toBeInTheDocument();
    expect(screen.getByText(/producto\(s\) encontrados/)).not.toHaveTextContent(`${PRODUCTOS.length} producto`);
  });

  it('avisa cuando la búsqueda no tiene resultados', async () => {
    const usuario = userEvent.setup();
    conProveedores(<Catalogo />);
    await screen.findByText(new RegExp(`${PRODUCTOS.length} producto\\(s\\) encontrados`));

    await usuario.type(screen.getByLabelText('Buscar por nombre o marca'), 'zzzznoexiste');

    expect(screen.getByText(/No encontramos productos con ese filtro/)).toBeInTheDocument();
  });

  it('agrega un producto al carrito y lo confirma en el botón', async () => {
    const usuario = userEvent.setup();
    conProveedores(<Catalogo />);
    await screen.findByText(new RegExp(`${PRODUCTOS.length} producto\\(s\\) encontrados`));

    await usuario.click(screen.getAllByRole('button', { name: 'Agregar al carrito' })[0]);

    expect(screen.getByRole('button', { name: 'Agregado ✓' })).toBeInTheDocument();
    const guardado = JSON.parse(localStorage.getItem(CLAVE_CARRITO));
    expect(guardado).toHaveLength(1);
    expect(guardado[0]).toMatchObject({ codigo: PRODUCTOS[0].codigo, cantidad: 1 });
    expect(guardado[0].producto).toMatchObject({ id: 1, sku: PRODUCTOS[0].codigo });
  });
});
