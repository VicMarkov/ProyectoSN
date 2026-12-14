import { useEffect, useState } from 'react';
import { Alert, Card, Col, Container, Row, Spinner } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import PlantillaSitio from '../components/templates/PlantillaSitio';
import Boton from '../components/atoms/Boton';
import { useSesion } from '../context/SesionContext';
import * as reportesService from '../services/reportes';
import { formatoCLP } from '../utils/formato';
import { useTituloPagina } from '../hooks/useTituloPagina';

function AdminPanel() {
  useTituloPagina('Panel de administración');
  const navigate = useNavigate();
  const { sesion } = useSesion();
  const [resumen, setResumen] = useState(null);
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    if (sesion?.rol !== 'Administrador') {
      setCargando(false);
      return undefined;
    }

    let activo = true;
    reportesService
      .resumen()
      .then((datos) => {
        if (activo) setResumen(datos);
      })
      .catch((err) => {
        if (activo) setError(err.message || 'No fue posible cargar el resumen.');
      })
      .finally(() => {
        if (activo) setCargando(false);
      });
    return () => {
      activo = false;
    };
  }, [sesion]);

  return (
    <PlantillaSitio>
      <section className="seccion">
        <Container>
          <div className="seccion-intro">
            <h1>Panel de administración</h1>
            <p>Gestión de catálogo, pedidos, usuarios y reportes de la tienda.</p>
          </div>

          {error && <Alert variant="danger">{error}</Alert>}

          {sesion?.rol === 'Administrador' && (
            <>
              {cargando ? (
                <Spinner animation="border" />
              ) : resumen ? (
                <Row className="g-4 mb-4">
                  <Col md={4}>
                    <Card className="h-100">
                      <Card.Body>
                        <small className="text-muted">Ventas registradas</small>
                        <h2 className="h3">{formatoCLP(resumen.ventasTotales)}</h2>
                      </Card.Body>
                    </Card>
                  </Col>
                  <Col md={4}>
                    <Card className="h-100">
                      <Card.Body>
                        <small className="text-muted">Pedidos</small>
                        <h2 className="h3">{resumen.pedidos}</h2>
                      </Card.Body>
                    </Card>
                  </Col>
                  <Col md={4}>
                    <Card className="h-100">
                      <Card.Body>
                        <small className="text-muted">Stock crítico</small>
                        <h2 className="h3">{resumen.stockCritico}</h2>
                      </Card.Body>
                    </Card>
                  </Col>
                </Row>
              ) : null}
            </>
          )}

          <Row className="g-3">
            <Col md={4}>
              <Card className="h-100">
                <Card.Body>
                  <h2 className="h5">Productos</h2>
                  <p>Crear, editar, destacar y ajustar stock.</p>
                  <Boton texto="Administrar productos" onClick={() => navigate('/admin/productos')} />
                </Card.Body>
              </Card>
            </Col>
            <Col md={4}>
              <Card className="h-100">
                <Card.Body>
                  <h2 className="h5">Pedidos</h2>
                  <p>Revisar pedidos y avanzar sus estados.</p>
                  <Boton texto="Administrar pedidos" onClick={() => navigate('/admin/pedidos')} />
                </Card.Body>
              </Card>
            </Col>
            <Col md={4}>
              <Card className="h-100">
                <Card.Body>
                  <h2 className="h5">Categorías</h2>
                  <p>Crear, editar y activar o desactivar categorías.</p>
                  <Boton texto="Administrar categorías" onClick={() => navigate('/admin/categorias')} />
                </Card.Body>
              </Card>
            </Col>
            {sesion?.rol === 'Administrador' && (
              <>
                <Col md={4}>
                  <Card className="h-100">
                    <Card.Body>
                      <h2 className="h5">Usuarios</h2>
                      <p>Roles, estado y contraseñas de las cuentas.</p>
                      <Boton texto="Administrar usuarios" onClick={() => navigate('/admin/usuarios')} />
                    </Card.Body>
                  </Card>
                </Col>
                <Col md={4}>
                  <Card className="h-100">
                    <Card.Body>
                      <h2 className="h5">Reportes</h2>
                      <p>Ventas por período, estados y productos más vendidos.</p>
                      <Boton texto="Ver reportes" onClick={() => navigate('/admin/reportes')} />
                    </Card.Body>
                  </Card>
                </Col>
              </>
            )}
          </Row>
        </Container>
      </section>
    </PlantillaSitio>
  );
}

export default AdminPanel;
