import { Alert, Container } from 'react-bootstrap';
import { useNavigate, useParams } from 'react-router-dom';
import PlantillaSitio from '../components/templates/PlantillaSitio';
import Boton from '../components/atoms/Boton';
import { ENTRADAS_BLOG } from '../data/blog';
import { useTituloPagina } from '../hooks/useTituloPagina';

function BlogDetalle() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const entrada = ENTRADAS_BLOG.find((item) => item.slug === slug);
  useTituloPagina(entrada ? entrada.titulo : 'Blog');

  return (
    <PlantillaSitio>
      <section className="seccion">
        <Container style={{ maxWidth: 780 }}>
          <Boton
            texto="Volver al blog"
            variante="outline-secondary"
            className="mb-4"
            onClick={() => navigate('/blog')}
          />
          {!entrada ? (
            <Alert variant="warning">La entrada solicitada no existe.</Alert>
          ) : (
            <article>
              <small className="text-muted">
                {entrada.fecha} · {entrada.autor}
              </small>
              <h1 className="mt-2">{entrada.titulo}</h1>
              <p className="lead">{entrada.resumen}</p>
              {entrada.contenido.map((parrafo) => (
                <p key={parrafo}>{parrafo}</p>
              ))}
            </article>
          )}
        </Container>
      </section>
    </PlantillaSitio>
  );
}

export default BlogDetalle;
