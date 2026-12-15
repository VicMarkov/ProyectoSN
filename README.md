# Sonido Vivo — Proyecto Full Stack

Proyecto semestral de la tienda **Sonido Vivo** (instrumentos musicales y equipos de sonido, Viña del Mar), desarrollado para **DSY1104 — Desarrollo FullStack II**.

El proyecto está compuesto por un frontend en React y un backend en Node.js + Express + PostgreSQL, integrados mediante una API REST. La versión vigente está desplegada en AWS y permite navegar el catálogo, comprar con control de stock, seguir pedidos, administrar la tienda y generar reportes de ventas.

## Estado del proyecto

- **Frontend:** React 19 + Vite 6 + React Bootstrap + `react-router-dom` 6 + Axios.
- **Backend:** Node.js + Express 5 (ESM) + PostgreSQL 16, con autenticación JWT, roles y API REST.
- **Integración:** login, catálogo, carrito, compra, pedidos, perfil, categorías, usuarios y reportes consumen la API real.
- **Despliegue:** <http://18.234.23.13> (EC2 + nginx + systemd + PostgreSQL).
- **Pruebas:** 28 suites / 139 casos en verde; caso fallido intencional aislado y documentado.
- **Repositorio backend:** <https://github.com/VicMarkov/ProyectoSN_Backend>.

## Funcionalidades

### Sitio público

- Inicio con productos destacados cargados desde la API, estadísticas, mapa interactivo y acceso al catálogo.
- Catálogo con filtro por categoría y búsqueda por nombre o marca.
- Detalle de producto con categoría, marca, SKU, descripción, stock y precio.
- Carrito con cantidades, subtotal, despacho y retiro en tienda.
- Contacto con validación en JavaScript y registro de la consulta en la API.
- Blog, detalle de nota, página Nosotros y ubicación de la tienda.
- Diseño responsivo con React Bootstrap y organización Atomic Design.

### Cliente

- Registro e inicio de sesión contra la API con JWT.
- Sesión persistente en `localStorage`; el token viaja en cada petición mediante Axios.
- Checkout real: requiere sesión, elige retiro o despacho y crea el pedido en PostgreSQL.
- Mis pedidos, detalle, historial de estados y código de seguimiento.
- Perfil editable: nombre, correo y teléfono; cambio de contraseña.
- Regla de negocio: si no hay stock suficiente, la API responde `409` y la transacción hace rollback.

### Administración

- Panel con resumen de ventas, pedidos y stock crítico.
- Productos: crear, editar, activar/desactivar, destacar y ajustar stock con auditoría.
- Categorías: crear, editar, activar y desactivar.
- Pedidos: filtrar por estado, ver detalle, cambiar estado y registrar observaciones.
- Usuarios: listar, buscar, crear, editar, cambiar rol, restablecer contraseña y activar/desactivar.
- Reportes: ventas por período, pedidos, ticket promedio, ventas por día y productos más vendidos.
- Roles: **Administrador** accede a todos los módulos; **Vendedor** a panel, productos y pedidos; **Cliente** solo a las funciones de compra.

## Tecnologías

| Capa | Tecnologías |
|---|---|
| Frontend | React 19, Vite 6, React Bootstrap, `react-router-dom` 6, Axios, Vitest, Testing Library |
| Backend | Node.js, Express 5, PostgreSQL 16, `pg`, JWT, bcrypt, express-validator, Swagger UI |
| Base de datos | 12 tablas, `schema.sql`, `seed.sql` y migración `001_eft.sql` |
| Despliegue | AWS EC2, nginx, systemd, PostgreSQL |

## Backend

El backend vive en su propio repositorio: **<https://github.com/VicMarkov/ProyectoSN_Backend>**.

Incluye autenticación JWT, usuarios y roles, catálogo, productos, categorías, carrito, pedidos, historial, movimientos de stock, contacto y reportes. La documentación interactiva está en Swagger:

- Local: `http://localhost:3000/api/docs`
- Desplegado: `http://18.234.23.13/api/docs`
- Health: `http://18.234.23.13/api/health`

## Cómo ejecutar

### Despliegue

Abrir <http://18.234.23.13>.

### Local

**Backend**

```powershell
cd backend
npm install
npm run db:start       # Terminal 1: PostgreSQL embebido
```

En una segunda terminal:

```powershell
cd backend
npm run db:reset       # Solo si la base está vacía: esquema + semilla
npm run db:migrate     # Aplica migraciones no destructivas (001_eft.sql)
npm start              # API en http://localhost:3000
```

**Frontend**

```powershell
cd frontend-react
npm install
npm run dev            # http://localhost:5173
```

La URL de la API se configura con `VITE_API_URL`:

- Local por defecto: `http://localhost:3000/api`
- Despliegue: `/api`

### Cuentas de prueba

| Correo | Contraseña | Rol |
|---|---|---|
| `demo@sonidovivo.cl` | `demo123` | Cliente |
| `vendedor@sonidovivo.cl` | `demo123` | Vendedor |
| `admin@sonidovivo.cl` | `demo123` | Administrador |

Son cuentas ficticias de demostración. No hay secretos reales versionados.

## Pruebas

Desde `frontend-react/`:

```bash
npm test                  # Vitest en modo watch
npm run test:run          # Suite normal: 28 suites / 139 casos OK
npm run test:cov          # Suite normal + reporte en coverage/
npm run test:intencional  # Solo el caso fallido a propósito: sale con código 1
```

- La suite normal excluye el caso intencional y queda en verde.
- El caso intencional está en `src/utils/validaciones.intencional.test.js`, aislado con `vitest.intencional.config.js`.
- Es un requisito de la rúbrica del Parcial 2 y está documentado; no se debe corregir.
- La cobertura actual es de **47,17 % de sentencias** y **46,62 % de líneas**; las páginas nuevas de administración, perfil, blog y detalle aún no tienen pruebas propias.

## Rutas del frontend

| Ruta | Página | Acceso |
|---|---|---|
| `/` | Inicio | Público |
| `/catalogo` | Catálogo | Público |
| `/productos/:id` | Detalle de producto | Público |
| `/carrito` | Carrito y checkout | Público; confirmar requiere sesión |
| `/contacto` | Contacto | Público |
| `/nosotros` | Nosotros | Público |
| `/blog`, `/blog/:slug` | Blog y detalle | Público |
| `/login`, `/registro` | Login y registro | Público |
| `/perfil` | Perfil y contraseña | Sesión iniciada |
| `/mis-pedidos` | Mis pedidos | Cliente |
| `/pedidos/:id` | Detalle e historial del pedido | Sesión iniciada |
| `/admin` | Panel de administración | Administrador / Vendedor |
| `/admin/productos` | Productos y stock | Administrador / Vendedor |
| `/admin/pedidos` | Pedidos y estados | Administrador / Vendedor |
| `/admin/categorias` | Categorías | Administrador |
| `/admin/usuarios` | Usuarios | Administrador |
| `/admin/reportes` | Reportes de ventas | Administrador |
| `*` | No encontrada | Público |

Las rutas protegidas se validan en React con `RutaProtegida`; además, el backend verifica el JWT y el rol en cada endpoint.

## Estructura del repositorio

```text
ProyectoSN/
├── README.md
├── frontend-react/              Versión vigente (React + Vite)
│   ├── README.md                Documentación del frontend
│   ├── package.json
│   ├── vite.config.js           Configuración de Vite y Vitest
│   ├── vitest.intencional.config.js
│   ├── public/img/              Logo, ilustración y video de Inicio
│   └── src/
│       ├── App.jsx              Mapa de rutas
│       ├── main.jsx             Providers de contexto y montaje
│       ├── components/          Atomic Design: atoms, molecules, organisms, templates
│       ├── pages/               Páginas del sitio y de administración
│       ├── context/             Sesión y carrito
│       ├── hooks/               Hooks propios
│       ├── services/            Cliente Axios y servicios de la API
│       ├── utils/               Validaciones y formato
│       ├── data/                Datos locales de apoyo
│       └── test/                Helpers de pruebas
└── frontend-html/               Archivo del Parcial 1 (obsoleto, sin cambios)
```

El backend está en un repositorio separado (`ProyectoSN_Backend`), con su propio `README.md`, `schema.sql`, `seed.sql`, migraciones, pruebas de API y documentación OpenAPI.

## Despliegue

- **URL:** <http://18.234.23.13>
- **Frontend:** build de React publicado en `/var/www/sonido-vivo`.
- **Backend:** servicio `sonido-vivo` (systemd) en la instancia EC2; puerto `3000`.
- **nginx:** sirve el frontend, hace proxy de `/api/` a `127.0.0.1:3000` y usa fallback SPA.
- **Base de datos:** PostgreSQL en la VM; migración `001_eft.sql` aplicada.
- **Repositorios:** frontend <https://github.com/VicMarkov/ProyectoSN> y backend <https://github.com/VicMarkov/ProyectoSN_Backend>.

No se versionan `.env`, tokens ni claves SSH.

## Pendientes conocidos

- Video interno de Inicio (`/img/video/recorrido-tienda.mp4`): el elemento `<video>` ya existe, pero el archivo aún no; se muestra el póster.
- Pruebas unitarias de las páginas nuevas de perfil, detalle, blog y administración; la suite actual está en verde, pero esas páginas aún no tienen pruebas propias.
- Enlace del video de presentación EFT: se agregará en la sección de material complementario cuando se grabe y suba el MP4.
- Datos de contacto, correo, teléfono y mapa son de ejemplo.

## Equipo

- Vicente Antonio Markov Torres — Sección 002D, Equipo N.° 12, Caso B.

## Material complementario

- **Documentación del proyecto:** <https://drive.google.com/drive/folders/1Keo7lzNY78dB0mSs8sC1TsTszuUVn-96?usp=drive_link>
- **Video de presentación EFT:** pendiente de grabación; se agregará el enlace directo al MP4.

## Control de versiones

- Commits pequeños y descriptivos, en español y sin acentos.
- No se versionan secretos, `.env`, tokens ni archivos de cobertura.
- El backend se mantiene en su propio repositorio.
