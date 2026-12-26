# API de catálogo audiovisual con autenticación JWT

API REST en **Node.js + Express + MongoDB** para administrar un catálogo audiovisual (géneros, directores, productoras, tipos y títulos), con inicio de sesión mediante **JSON Web Tokens** y control de acceso por roles (`Administrador` y `Docente`).

Es la versión con seguridad de [Backend-Media](https://github.com/danilovalderramaarrieta-ctrl/Backend-Media) y se consume desde [MEDIA-FRONTEND](https://github.com/danilovalderramaarrieta-ctrl/MEDIA-FRONTEND).

## Tecnologías

- Node.js, Express
- MongoDB con Mongoose
- jsonwebtoken (JWT) y bcryptjs (contraseñas cifradas)
- express-validator (validación de datos)

## Seguridad implementada

- Contraseñas cifradas con bcrypt, también al actualizarlas.
- Token JWT con vigencia de 1 hora; no incluye la contraseña.
- Rutas protegidas por token y por rol de administrador.
- Las respuestas nunca devuelven la contraseña cifrada.
- Credenciales y secretos fuera del código, en variables de entorno.

## Puesta en marcha

```bash
git clone https://github.com/danilovalderramaarrieta-ctrl/Api-JWT.git
cd Api-JWT
npm install
cp .env.example .env   # complete MONGO_URI y JWT_SECRET
node index.js
```

| Variable | Descripción |
|---|---|
| `PORT` | Puerto del servidor (por defecto 4000) |
| `MONGO_URI` | Cadena de conexión a MongoDB |
| `JWT_SECRET` | Clave para firmar los tokens |

El primer usuario se puede crear sin token (para registrar al administrador inicial); los siguientes solo los crea un administrador.

## Endpoints

| Método | Ruta | Acceso |
|---|---|---|
| POST | `/login` | Público: devuelve `access_token` |
| POST | `/usuario` | Administrador (el primero es libre) |
| GET, PUT | `/usuario`, `/usuario/:id` | Administrador |
| GET, POST, PUT, DELETE | `/genero`, `/director`, `/productora`, `/tipo` | Administrador |
| GET | `/media`, `/media/:id` | Usuario autenticado |
| POST, PUT, DELETE | `/media` | Administrador |

El token se envía en la cabecera `Authorization` (con o sin el prefijo `Bearer`).

## Autor

Danilo Antonio Valderrama Arrieta — Tecnólogo en Desarrollo de Software (IU Digital de Antioquia).
