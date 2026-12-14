import { useEffect, useState } from 'react';
import { Alert, Badge, Button, Container, Form, Modal, Spinner, Table } from 'react-bootstrap';
import PlantillaSitio from '../components/templates/PlantillaSitio';
import * as categoriasService from '../services/categorias';
import { ApiError } from '../services/api';
import { useTituloPagina } from '../hooks/useTituloPagina';

function AdminCategorias() {
  useTituloPagina('Administración de categorías');
  const [categorias, setCategorias] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const [modal, setModal] = useState({ abierto: false, categoria: null });
  const [form, setForm] = useState({ nombre: '', descripcion: '' });
  const [guardando, setGuardando] = useState(false);

  async function cargar() {
    setCargando(true);
    setError('');
    try {
      setCategorias(await categoriasService.listarAdmin());
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'No fue posible cargar las categorías.');
    } finally {
      setCargando(false);
    }
  }

  useEffect(() => {
    cargar();
  }, []);

  function abrirCrear() {
    setForm({ nombre: '', descripcion: '' });
    setModal({ abierto: true, categoria: null });
  }

  function abrirEditar(categoria) {
    setForm({ nombre: categoria.nombre, descripcion: categoria.descripcion || '' });
    setModal({ abierto: true, categoria });
  }

  async function guardar(evento) {
    evento.preventDefault();
    setGuardando(true);
    setError('');
    try {
      if (modal.categoria) {
        await categoriasService.actualizar(modal.categoria.id, form);
      } else {
        await categoriasService.crear(form);
      }
      setModal({ abierto: false, categoria: null });
      await cargar();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'No fue posible guardar la categoría.');
    } finally {
      setGuardando(false);
    }
  }

  async function cambiarEstado(categoria) {
    setError('');
    try {
      await categoriasService.cambiarEstado(categoria.id, !categoria.activo);
      await cargar();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'No fue posible cambiar el estado.');
    }
  }

  return (
    <PlantillaSitio>
      <section className="seccion">
        <Container>
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h1>Categorías</h1>
            <Button onClick={abrirCrear}>Nueva categoría</Button>
          </div>
          {error && <Alert variant="danger">{error}</Alert>}

          {cargando ? (
            <Spinner animation="border" />
          ) : (
            <Table responsive hover>
              <thead>
                <tr>
                  <th>Nombre</th>
                  <th>Descripción</th>
                  <th>Productos activos</th>
                  <th>Estado</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {categorias.map((categoria) => (
                  <tr key={categoria.id}>
                    <td>{categoria.nombre}</td>
                    <td>{categoria.descripcion}</td>
                    <td>{categoria.productos}</td>
                    <td>
                      <Badge bg={categoria.activo ? 'success' : 'secondary'}>
                        {categoria.activo ? 'Activa' : 'Inactiva'}
                      </Badge>
                    </td>
                    <td className="d-flex gap-2">
                      <Button size="sm" variant="outline-primary" onClick={() => abrirEditar(categoria)}>
                        Editar
                      </Button>
                      <Button
                        size="sm"
                        variant={categoria.activo ? 'outline-danger' : 'outline-success'}
                        onClick={() => cambiarEstado(categoria)}
                      >
                        {categoria.activo ? 'Desactivar' : 'Activar'}
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          )}

          <Modal show={modal.abierto} onHide={() => setModal({ abierto: false, categoria: null })}>
            <Form onSubmit={guardar}>
              <Modal.Header closeButton>
                <Modal.Title>{modal.categoria ? 'Editar categoría' : 'Nueva categoría'}</Modal.Title>
              </Modal.Header>
              <Modal.Body>
                <Form.Group className="mb-3">
                  <Form.Label>Nombre</Form.Label>
                  <Form.Control
                    value={form.nombre}
                    onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                    required
                  />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Descripción</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={2}
                    value={form.descripcion}
                    onChange={(e) => setForm({ ...form, descripcion: e.target.value })}
                  />
                </Form.Group>
              </Modal.Body>
              <Modal.Footer>
                <Button variant="secondary" onClick={() => setModal({ abierto: false, categoria: null })}>
                  Cancelar
                </Button>
                <Button type="submit" disabled={guardando}>
                  {guardando ? 'Guardando...' : 'Guardar'}
                </Button>
              </Modal.Footer>
            </Form>
          </Modal>
        </Container>
      </section>
    </PlantillaSitio>
  );
}

export default AdminCategorias;
