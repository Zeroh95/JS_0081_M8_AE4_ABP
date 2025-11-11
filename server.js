

const express = require('express');
const bodyParser = require('body-parser');
const jwt = require('jsonwebtoken');

const app = express();
const PORT = 3000;
const SECRET_KEY = 'tu_clave_secreta_muy_segura';

// Middleware
app.use(bodyParser.json());

// Base de datos simulada
const users = [];

// Middleware para autenticar JWT
const authenticateJWT = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // "Bearer token"

  if (!token) {
    return res.status(401).json({ message: 'Token no proporcionado' });
  }

  jwt.verify(token, SECRET_KEY, (err, user) => {
    if (err) {
      return res.status(403).json({ message: 'Token no válido o expirado' });
    }
    req.user = user;
    next();
  });
};

// Ruta POST /register - Registro de usuario
app.post('/register', (req, res) => {
  const { email, password } = req.body;

  // Validar que email y password se proporcionen
  if (!email || !password) {
    return res.status(400).json({ message: 'Email y password son requeridos' });
  }

  // Verificar si el usuario ya existe
  const userExists = users.find(user => user.email === email);
  if (userExists) {
    return res.status(409).json({ message: 'El usuario ya está registrado' });
  }

  // Guardar el nuevo usuario
  const newUser = { id: users.length + 1, email, password };
  users.push(newUser);

  res.status(201).json({ 
    message: 'Usuario registrado exitosamente',
    user: { id: newUser.id, email: newUser.email }
  });
});

// Ruta POST /login - Inicio de sesión
app.post('/login', (req, res) => {
  const { email, password } = req.body;

  // Validar que email y password se proporcionen
  if (!email || !password) {
    return res.status(400).json({ message: 'Email y password son requeridos' });
  }

  // Buscar al usuario
  const user = users.find(u => u.email === email);

  if (!user) {
    return res.status(401).json({ message: 'Usuario no encontrado' });
  }

  // Verificar contraseña
  if (user.password !== password) {
    return res.status(401).json({ message: 'Contraseña incorrecta' });
  }

  // Generar JWT
  const token = jwt.sign(
    { id: user.id, email: user.email },
    SECRET_KEY,
    { expiresIn: '1h' }
  );

  res.status(200).json({ 
    message: 'Inicio de sesión exitoso',
    token 
  });
});

// Ruta GET /profile - Ruta protegida
app.get('/profile', authenticateJWT, (req, res) => {
  res.status(200).json({ 
    message: 'Acceso a perfil permitido',
    user: req.user 
  });
});

// Servidor escuchando
app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});