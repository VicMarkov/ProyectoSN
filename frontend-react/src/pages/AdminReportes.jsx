import { useState } from 'react';
import { Alert, Button, Card, Col, Container, Form, Row, Table } from 'react-bootstrap';
import PlantillaSitio from '../components/templates/PlantillaSitio';
import * as reportesService from '../services/reportes';
import { formatoCLP } from '../utils/formato';
import { useTituloPagina } from '../hooks/useTituloPagina';

function AdminReportes() {
  useTituloPagina('Reportes de ventas');
  const [fechas, setFechas] = useState({ desde: '', hasta: '' });
  const [reporte, setReporte] = useState(null);
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(false);

  async function consultar(evento) {
    evento.preventDefault();
    setCargando(true);
    setError('');
    try {
      setReporte(await reportesService.ventas(fechas));
    } catch (err) {
      setError(err.message || 'No fue posible cargar el reporte.');
    } finally {
      setCargando(false);
    }
  }

  return (
    <PlantillaSitio>
      <section className="seccion">
        <Container>
          <h1>Reportes de ventas</h1>
          {error && <Alert variant="danger">{error}</Alert>}

          <Form className="row g-2 mb-4" onSubmit={consultar} style={{ maxWidth: 560 }}>
            <Col sm={5}>
              <Form.Label>Desde</Form.Label>
              <Form.Control
                type="date"
                value={fechas.desde}
                onChange={(e) => setFechas({ ...fechas, desde: e.target.value })}
              />
            </Col>
            <Col sm={5}>
              <Form.Label>Hasta</Form.Label>
              <Form.Control
                type="date"
                value={fechas.hasta}
                onChange={(e) => setFechas({ ...fechas, hasta: e.target.value })}
              />
            </Col>
            <Col sm={2} className="d-flex align-items-end">
              <Button type="submit" disabled={cargando} className="w-100">
                {cargando ? '...' : 'Ver'}
              </Button>
            </Col>
          </Form>

          {reporte && (
            <>
              <Row className="g-3 mb-4">
                <Col md={4}>
                  <Card className="h-100">
                    <Card.Body>
                      <small className="text-muted">Ventas del período</small>
                      <h2 className="h3">{formatoCLP(reporte.totalVentas)}</h2>
                      <small>
                        {reporte.desde} a {reporte.hasta}
                      </small>
                    </Card.Body>
                  </Card>
                </Col>
                <Col md={4}>
                  <Card className="h-100">
                    <Card.Body>
                      <small className="text-muted">Pedidos</small>
                      <h2 className="h3">{reporte.cantidadPedidos}</h2>
                    </Card.Body>
                  </Card>
                </Col>
                <Col md={4}>
                  <Card className="h-100">
                    <Card.Body>
                      <small className="text-muted">Ticket promedio</small>
                      <h2 className="h3">{formatoCLP(reporte.ticketPromedio)}</h2>
                    </Card.Body>
                  </Card>
                </Col>
              </Row>

              <h2 className="h4">Ventas por día</h2>
              <Table responsive size="sm">
                <thead>
                  <tr>
                    <th>Fecha</th>
                    <th>Pedidos</th>
                    <th>Total</th>
                  </tr>
                </thead>
                <tbody>
                  {reporte.porDia.map((fila) => (
                    <tr key={fila.fecha}>
                      <td>{fila.fecha}</td>
                      <td>{fila.pedidos}</td>
                      <td>{formatoCLP(fila.total)}</td>
                    </tr>
                  ))}
                </tbody>
              </Table>

              <h2 className="h4 mt-4">Productos más vendidos</h2>
              <Table responsive size="sm">
                <thead>
                  <tr>
                    <th>Producto</th>
                    <th>Unidades</th>
                    <th>Total</th>
                  </tr>
                </thead>
                <tbody>
                  {reporte.topProductos.map((fila) => (
                    <tr key={fila.idProducto}>
                      <td>{fila.nombre}</td>
                      <td>{fila.unidades}</td>
                      <td>{formatoCLP(fila.total)}</td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </>
          )}
        </Container>
      </section>
    </PlantillaSitio>
  );
}

export default AdminReportes;
