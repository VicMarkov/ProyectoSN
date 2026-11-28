import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import LayoutAutenticacion from '../components/templates/LayoutAutenticacion';
import FormularioLogin from '../components/organisms/FormularioLogin';
import { useSesion } from '../context/SesionContext';
import { ApiError } from '../services/api';
import { useTituloPagina } from '../hooks/useTituloPagina';
import { validarEmail, validarClave } from '../utils/validaciones';

// PÁGINA: el template LayoutAutenticacion ya relleno con datos reales.
// Acá vive el estado real (valores, errores, si está cargando) y la
// función que valida y "envía" el login. Ese handler viaja hacia abajo
// como prop: Login se lo pasa a FormularioLogin, FormularioLogin se lo
// pasa al <Form> de Bootstrap como onSubmit, y cada CampoFormulario
// recibe su propio trozo de estado y su propio onChange ya envuelto
// para saber a qué campo corresponde.
//
// Las reglas de validación están en utils/validaciones.js (funciones
// puras, compartidas con el resto de los formularios del sitio).
//
// TODO (parte de backend, más adelante): reemplazar el setTimeout que
// simula la llamada a la API por un fetch/axios real contra el
// microservicio de autenticación cuando exista.

function Login() {
  useTituloPagina('Iniciar sesión');
  const navigate = useNavigate();
  const { iniciarSesion } = useSesion();

  const [valores, setValores] = useState({ email: '', password: '', recordar: false });
  const [errores, setErrores] = useState({});
  const [errorGeneral, setErrorGeneral] = useState('');
  const [mensajeExito, setMensajeExito] = useState('');
  const [cargando, setCargando] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('registro') === 'ok') {
      const email = params.get('email') || '';
      setValores((anteriores) => ({ ...anteriores, email }));
      setMensajeExito('Cuenta creada correctamente. Inicia sesión con tu nueva cuenta.');
      window.history.replaceState({}, '', '/login');
    }
  }, []);

  function validarCampo(campo, valor) {
    if (campo === 'email') return validarEmail(valor);
    if (campo === 'password') return validarClave(valor);
    return '';
  }

  function manejarCambio(campo, valor) {
    setValores((anteriores) => ({ ...anteriores, [campo]: valor }));
    if (errores[campo]) {
      setErrores((anteriores) => ({ ...anteriores, [campo]: validarCampo(campo, valor) }));
    }
  }

  function manejarBlur(campo) {
    setErrores((anteriores) => ({ ...anteriores, [campo]: validarCampo(campo, valores[campo]) }));
  }

  async function manejarEnvio(evento) {
    evento.preventDefault();
    setErrorGeneral('');

    const nuevosErrores = {
      email: validarCampo('email', valores.email),
      password: validarCampo('password', valores.password),
    };
    setErrores(nuevosErrores);

    const hayErrores = Object.values(nuevosErrores).some(Boolean);
    if (hayErrores) return;

    setCargando(true);
    setErrorGeneral('');

    try {
      await iniciarSesion(valores.email, valores.password);
      navigate('/');
    } catch (error) {
      setErrorGeneral(
        error instanceof ApiError
          ? error.message
          : 'No fue posible iniciar sesión. Inténtalo nuevamente.'
      );
    } finally {
      setCargando(false);
    }
  }

  return (
    <LayoutAutenticacion>
      <FormularioLogin
        valores={valores}
        errores={errores}
        errorGeneral={errorGeneral}
        mensajeExito={mensajeExito}
        cargando={cargando}
        onChange={manejarCambio}
        onBlur={manejarBlur}
        onSubmit={manejarEnvio}
        onRegistro={() => navigate('/registro')}
      />
    </LayoutAutenticacion>
  );
}

export default Login;
