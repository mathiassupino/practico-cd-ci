const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json()); // para leer JSON en requests

// Mock de usuarios en memoria
let usuarios = [
  { id: 1, nombre: 'Juan' },
  { id: 2, nombre: 'María' },
];

// Ruta de prueba
app.get('/', (req, res) => {
  res.send('¡Hola desde Node.js con Express!');
});

// Obtener todos los usuarios
app.get('/usuarios', (req, res) => {
  res.json(usuarios);
});

// Crear un nuevo usuario
app.post('/usuarios', (req, res) => {
  const { nombre } = req.body;

  if (!nombre) {
    return res.status(400).json({ error: 'Falta el nombre del usuario' });
  }

  const nuevoUsuario = {
    id: usuarios.length + 1,
    nombre,
  };

  usuarios.push(nuevoUsuario);
  res.status(201).json(nuevoUsuario);
});

// Iniciar el servidor
app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});