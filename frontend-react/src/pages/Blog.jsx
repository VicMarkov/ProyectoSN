import { Card, Col, Container, Row } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import PlantillaSitio from '../components/templates/PlantillaSitio';
import Boton from '../components/atoms/Boton';
import { ENTRADAS_BLOG } from '../data/blog';
import { useTituloPagina } from '../hooks/useTituloPagina';

function Blog() {
  useTituloPagina('Blog');
  const navigate = useNavigate();

  return (
    <PlantillaSitio>
      <section className="seccion">
        <Container>
          <div className="seccion-intro">
            <h1>Blog</h1>
            <p>Consejos de instrumentos, mantención y todo lo que pasa en la tienda.</p>
          </div>
          <Row className="g-4">
            {ENTRADAS_BLOG.map((entrada) => (
              <Col md={4} key={entrada.slug}>
                <Card className="tarjeta h-100">
                  <Card.Body className="d-flex flex-column">
                    <small className="text-muted">{entrada.fecha}</small>
                    <Card.Title className="mt-2">{entrada.titulo}</Card.Title>
                    <Card.Text className="flex-grow-1">{entrada.resumen}</Card.Text>
                    <Boton
                      texto="Leer nota"
                      variante="outline-primary"
                      onClick={() => navigate(`/blog/${entrada.slug}`)}
                    />
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>
    </PlantillaSitio>
  );
}

export default Blog;
