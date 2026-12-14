import { useState } from 'react';
import { Alert, Card, Col, Container, Form, Row } from 'react-bootstrap';
import PlantillaSitio from '../components/templates/PlantillaSitio';
import Boton from '../components/atoms/Boton';
import { useSesion } from '../context/SesionContext';
import * as authService from '../services/auth';
import { guardarToken, ApiError } from '../services/api';
import { useTituloPagina } from '../hooks/useTituloPagina';
import {
  validarClave,
  validarEmail,
  validarTelefono,
  validarTexto,
} from '../utils/validaciones';

function Perfil() {
  useTituloPagina('Mi perfil');
  const { sesion, actualizarSesion } = useSesion();
  const [perfil, setPerfil] = useState({
    nombre: sesion?.nombre || '',
    email: sesion?.email || '',
    telefono: sesion?.telefono || '',
  });
  const [claves, setClaves] = useState({ passwordActual: '', passwordNueva: '', repetir: '' });
  const [mensaje, setMensaje] = useState('');
  const [error, setError] = useState('');
  const [guardando, setGuardando] = useState(false);

  function cambiarPerfil(campo, valor) {
    setPerfil((anterior) => ({ ...anterior, [campo]: valor }));
  }

  async function guardarPerfil(evento) {
    evento.preventDefault();
    setError('');
    setMensaje('');

    const errores = [
      validarTexto(perfil.nombre, 2),
      validarEmail(perfil.email),
      perfil.telefono ? validarTelefono(perfil.telefono) : '',
    ].filter(Boolean);

    if (errores.length > 0) {
      setError(errores[0]);
      return;
    }

    setGuardando(true);
    try {
      const resultado = await authService.actualizarPerfil(perfil);
      if (resultado.token) guardarToken(resultado.token);
      actualizarSesion(resultado.usuario);
      setMensaje('Perfil actualizado correctamente.');
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'No fue posible actualizar el perfil.');
    } finally {
      setGuardando(false);
    }
  }

  async function guardarPassword(evento) {
    evento.preventDefault();
    setError('');
    setMensaje('');

    if (validarClave(claves.passwordNueva)) {
      setError(validarClave(claves.passwordNueva));
      return;
    }
    if (claves.passwordNueva !== claves.repetir) {
      setError('Las contraseñas nuevas no coinciden.');
      return;
    }

    setGuardando(true);
    try {
      await authService.cambiarPassword({
        passwordActual: claves.passwordActual,
        passwordNueva: claves.passwordNueva,
      });
      setClaves({ passwordActual: '', passwordNueva: '', repetir: '' });
      setMensaje('Contraseña actualizada correctamente.');
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'No fue posible cambiar la contraseña.');
    } finally {
      setGuardando(false);
    }
  }

  return (
    <PlantillaSitio>
      <section className="seccion">
        <Container>
          <h1>Mi perfil</h1>
          {mensaje && <Alert variant="success">{mensaje}</Alert>}
          {error && <Alert variant="danger">{error}</Alert>}

          <Row className="g-4">
            <Col lg={6}>
              <Card>
                <Card.Body>
                  <h2 className="h5">Datos personales</h2>
                  <Form onSubmit={guardarPerfil}>
                    <Form.Group className="mb-3">
                      <Form.Label>Nombre</Form.Label>
                      <Form.Control
                        value={perfil.nombre}
                        onChange={(e) => cambiarPerfil('nombre', e.target.value)}
                        required
                      />
                    </Form.Group>
                    <Form.Group className="mb-3">
                      <Form.Label>Correo electrónico</Form.Label>
                      <Form.Control
                        type="email"
                        value={perfil.email}
                        onChange={(e) => cambiarPerfil('email', e.target.value)}
                        required
                      />
                    </Form.Group>
                    <Form.Group className="mb-3">
                      <Form.Label>Teléfono</Form.Label>
                      <Form.Control
                        value={perfil.telefono}
                        onChange={(e) => cambiarPerfil('telefono', e.target.value)}
                      />
                    </Form.Group>
                    <Boton texto="Guardar cambios" tipo="submit" cargando={guardando} />
                  </Form>
                </Card.Body>
              </Card>
            </Col>

            <Col lg={6}>
              <Card>
                <Card.Body>
                  <h2 className="h5">Cambiar contraseña</h2>
                  <Form onSubmit={guardarPassword}>
                    <Form.Group className="mb-3">
                      <Form.Label>Contraseña actual</Form.Label>
                      <Form.Control
                        type="password"
                        value={claves.passwordActual}
                        onChange={(e) => setClaves({ ...claves, passwordActual: e.target.value })}
                        required
                      />
                    </Form.Group>
                    <Form.Group className="mb-3">
                      <Form.Label>Nueva contraseña</Form.Label>
                      <Form.Control
                        type="password"
                        value={claves.passwordNueva}
                        onChange={(e) => setClaves({ ...claves, passwordNueva: e.target.value })}
                        required
                      />
                    </Form.Group>
                    <Form.Group className="mb-3">
                      <Form.Label>Repetir nueva contraseña</Form.Label>
                      <Form.Control
                        type="password"
                        value={claves.repetir}
                        onChange={(e) => setClaves({ ...claves, repetir: e.target.value })}
                        required
                      />
                    </Form.Group>
                    <Boton texto="Cambiar contraseña" tipo="submit" cargando={guardando} />
                  </Form>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>
    </PlantillaSitio>
  );
}

export default Perfil;
