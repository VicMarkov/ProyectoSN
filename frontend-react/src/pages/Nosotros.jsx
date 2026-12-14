import { Card, Col, Container, Row } from 'react-bootstrap';
import PlantillaSitio from '../components/templates/PlantillaSitio';
import { TIENDA } from '../data/tienda';
import { useTituloPagina } from '../hooks/useTituloPagina';

function Nosotros() {
  useTituloPagina('Nosotros');

  return (
    <PlantillaSitio>
      <section className="seccion">
        <Container>
          <div className="seccion-intro">
            <h1>Nosotros</h1>
            <p>
              Sonido Vivo nació en Viña del Mar con una idea simple: que quien empieza a tocar
              encuentre instrumentos confiables y alguien que le explique sin apuro.
            </p>
          </div>
          <Row className="g-4">
            <Col md={6}>
              <Card className="h-100">
                <Card.Body>
                  <h2 className="h4">La tienda</h2>
                  <p>
                    Atendemos guitarra, bajo, batería, teclados, amplificación y accesorios.
                    También coordinamos reparaciones menores de instrumentos de cuerda.
                  </p>
                  <p>
                    Puedes comprar en línea y elegir despacho a domicilio o retiro en tienda.
                    Cada pedido queda registrado con su historial para que puedas seguirlo.
                  </p>
                </Card.Body>
              </Card>
            </Col>
            <Col md={6}>
              <Card className="h-100">
                <Card.Body>
                  <h2 className="h4">Visítanos</h2>
                  <p>{TIENDA.direccion}</p>
                  <p>{TIENDA.horario}</p>
                  <p>
                    Teléfono: {TIENDA.telefono}
                    <br />
                    Correo: {TIENDA.email}
                  </p>
                  <a href={TIENDA.mapa} target="_blank" rel="noreferrer">
                    Ver ubicación en el mapa
                  </a>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>
    </PlantillaSitio>
  );
}

export default Nosotros;
