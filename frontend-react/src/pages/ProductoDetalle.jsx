import { useEffect, useState } from 'react';
import { Alert, Badge, Col, Container, Row, Spinner } from 'react-bootstrap';
import { useNavigate, useParams } from 'react-router-dom';
import PlantillaSitio from '../components/templates/PlantillaSitio';
import Boton from '../components/atoms/Boton';
import * as productosService from '../services/productos';
import { useCart } from '../context/CarritoContext';
import { formatoCLP } from '../utils/formato';
import { useTituloPagina } from '../hooks/useTituloPagina';

function ProductoDetalle() {
  useTituloPagina('Detalle del producto');
  const { id } = useParams();
  const navigate = useNavigate();
  const { agregarProducto } = useCart();
  const [producto, setProducto] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const [agregado, setAgregado] = useState(false);

  useEffect(() => {
    let activo = true;
    setCargando(true);
    productosService
      .obtener(Number(id))
      .then(({ producto: recibido }) => {
        if (activo) setProducto(recibido);
      })
      .catch((err) => {
        if (activo) setError(err.message || 'No fue posible cargar el producto.');
      })
      .finally(() => {
        if (activo) setCargando(false);
      });
    return () => {
      activo = false;
    };
  }, [id]);

  function agregar() {
    if (!producto) return;
    agregarProducto(producto, 1);
    setAgregado(true);
  }

  return (
    <PlantillaSitio>
      <section className="seccion">
        <Container>
          {cargando ? (
            <Spinner animation="border" />
          ) : error ? (
            <Alert variant="danger">{error}</Alert>
          ) : producto ? (
            <>
              <Boton
                texto="Volver al catálogo"
                variante="outline-secondary"
                className="mb-4"
                onClick={() => navigate('/catalogo')}
              />
              <Row className="g-4">
                <Col lg={7}>
                  <span className="producto-categoria">{producto.categoria}</span>
                  <h1>{producto.nombre}</h1>
                  <p className="lead">
                    {producto.marca} {producto.modelo ? `· ${producto.modelo}` : ''}
                  </p>
                  <p>{producto.descripcion}</p>
                  <p className="text-muted">SKU: {producto.sku}</p>
                  <p>
                    <Badge bg={producto.stock > 0 ? 'success' : 'danger'}>
                      {producto.stock > 0 ? `${producto.stock} unidades disponibles` : 'Sin stock'}
                    </Badge>
                  </p>
                </Col>
                <Col lg={5}>
                  <div className="resumen">
                    <h2 className="h4">{formatoCLP(producto.precio)}</h2>
                    <p className="text-muted">Precio unitario</p>
                    <Boton
                      texto={agregado ? 'Agregado al carrito' : 'Agregar al carrito'}
                      variante={agregado ? 'success' : 'primary'}
                      disabled={producto.stock <= 0}
                      onClick={agregar}
                      className="w-100"
                    />
                    <Boton
                      texto="Ir al carrito"
                      variante="outline-secondary"
                      className="w-100 mt-2"
                      onClick={() => navigate('/carrito')}
                    />
                  </div>
                </Col>
              </Row>
            </>
          ) : null}
        </Container>
      </section>
    </PlantillaSitio>
  );
}

export default ProductoDetalle;
