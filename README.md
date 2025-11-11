# Sistema de Autenticación con JWT en Node.js

Este proyecto implementa un sistema de autenticación basado en **JSON Web Tokens (JWT)** usando **Express.js** y **Node.js**. Permite registrar usuarios, iniciar sesión y acceder a rutas protegidas.

## Requisitos previos

- Node.js v12 o superior
- npm (incluido con Node.js)
- Postman (para pruebas de API)

## Instalación

### 1. Inicializar el proyecto
```bash
npm init -y
```

### 2. Instalar dependencias
```bash
npm install express jsonwebtoken body-parser
```

## Estructura del proyecto

```
M8_AE4_ABP/
├── server.js          # Archivo principal del servidor
├── package.json       # Dependencias del proyecto
└── README.md         # Este archivo
```

## Configuración

El archivo `server.js` contiene:
- **Puerto:** 3000
- **Clave secreta:** `tu_clave_secreta_muy_segura` (cambiar en producción)
- **Expiración del token:** 1 hora

## Características

Registro de usuarios con validación
Autenticación con JWT
Protección de rutas
Manejo de errores robusto
Base de datos simulada en memoria

## Endpoints disponibles

### 1. POST /register - Registrar usuario
**Descripción:** Crea una nueva cuenta de usuario

**Request:**
```json
{
  "email": "usuario@example.com",
  "password": "password123"
}
```

**Response (201):**
```json
{
  "message": "Usuario registrado exitosamente",
  "user": {
    "id": 1,
    "email": "usuario@example.com"
  }
}
```

**Errores posibles:**
- `400`: Email y password son requeridos
- `409`: El usuario ya está registrado

---

### 2. POST /login - Iniciar sesión
**Descripción:** Autentica al usuario y devuelve un JWT

**Request:**
```json
{
  "email": "usuario@example.com",
  "password": "password123"
}
```

**Response (200):**
```json
{
  "message": "Inicio de sesión exitoso",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Errores posibles:**
- `400`: Email y password son requeridos
- `401`: Usuario no encontrado
- `401`: Contraseña incorrecta

---

### 3. GET /profile - Acceso protegido
**Descripción:** Retorna el perfil del usuario autenticado (requiere token)

**Headers requeridos:**
```
Authorization: Bearer <tu_token_jwt>
```

**Response (200):**
```json
{
  "message": "Acceso a perfil permitido",
  "user": {
    "id": 1,
    "email": "usuario@example.com",
    "iat": 1731379248,
    "exp": 1731382848
  }
}
```

**Errores posibles:**
- `401`: Token no proporcionado
- `403`: Token no válido o expirado

## Pruebas con Postman

### Paso 1: Registro
1. Crear solicitud **POST** a `http://localhost:3000/register`
2. Body (JSON):
```json
{
  "email": "juan@example.com",
  "password": "123456"
}
```
3. Enviar

### Paso 2: Login
1. Crear solicitud **POST** a `http://localhost:3000/login`
2. Body (JSON):
```json
{
  "email": "juan@example.com",
  "password": "123456"
}
```
3. Enviar y **copiar el token** de la respuesta

### Paso 3: Acceso protegido
1. Crear solicitud **GET** a `http://localhost:3000/profile`
2. En la pestaña **Headers**, agregar:
   - **Key:** `Authorization`
   - **Value:** `Bearer <tu_token_aqui>`
3. Enviar

## Cómo ejecutar

```bash
# En la terminal, en la carpeta del proyecto
node server.js
```

**Salida esperada:**
```
Servidor ejecutándose en http://localhost:3000
```

## Seguridad

### Importante para producción:
1. Cambiar `SECRET_KEY` por una clave más segura
2. Usar variables de entorno (package dotenv)
3. Implementar hash de contraseñas (bcryptjs)
4. Usar HTTPS
5. Implementar rate limiting
6. Validar emails
7. Usar base de datos real (MongoDB, PostgreSQL, etc.)

## Ejemplo de flujo completo

```
1. Usuario se registra → POST /register
2. Usuario inicia sesión → POST /login (recibe token)
3. Usuario usa token para acceder → GET /profile + Authorization header
4. Servidor verifica token y devuelve datos
```

## Solución de problemas

**Error: "Cannot find module 'express'"**
```bash
npm install
```

**Error: "Port 3000 is already in use"**
- Cambiar el puerto en `server.js` o cerrar la aplicación que está usando el puerto

**Token expirado**
- Los tokens expiran después de 1 hora. Hacer login nuevamente para obtener un nuevo token

## Dependencias utilizadas

- **express** - Framework web
- **jsonwebtoken** - Creación y verificación de JWT
- **body-parser** - Parser de solicitudes JSON

## Referencias

- [JWT.io](https://jwt.io)
- [Express.js Docs](https://expressjs.com)
- [jsonwebtoken npm](https://www.npmjs.com/package/jsonwebtoken)

## Autor

Hector Ignacio Ureta Villarroel

## Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.