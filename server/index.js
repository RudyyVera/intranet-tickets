const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST']
  }
});

app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));
app.use(express.json());

// Configuración de conexión MySQL
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root', // Cambia el usuario si es necesario
  password: '', // Cambia la contraseña si es necesario
  database: 'intranet_operativa'
});

db.connect((err) => {
  if (err) {
    console.error('Error de conexión a MySQL:', err);
  } else {
    console.log('Conectado a MySQL');
  }
});

// Endpoint para probar la conexión y obtener mensajes del chat

// Endpoint para probar conexión y ver tablas
app.get('/tablas', (req, res) => {
  db.query('SHOW TABLES', (err, results) => {
    if (err) {
      return res.status(500).json({ error: 'Error al consultar tablas', detalle: err });
    }
    res.json(results);
  });
});

// Endpoint para probar la conexión y obtener mensajes del chat
app.get('/mensajes', (req, res) => {
  db.query('SELECT * FROM mensajes_chat', (err, results) => {
    if (err) {
      return res.status(500).json({ error: 'Error al consultar mensajes_chat' });
    }
    res.json(results);
  });
});

// Socket.io para chat en tiempo real
io.on('connection', (socket) => {
  console.log('Usuario conectado:', socket.id);

  socket.on('nuevo_mensaje', (mensaje) => {
    // Guardar mensaje en la base de datos
    db.query('INSERT INTO mensajes_chat (usuario, mensaje) VALUES (?, ?)', [mensaje.usuario, mensaje.mensaje], (err) => {
      if (err) {
        console.error('Error al guardar mensaje:', err);
        return;
      }
      // Emitir el mensaje a todos los clientes conectados
      io.emit('mensaje_recibido', mensaje);
    });
  });

  socket.on('disconnect', () => {
    console.log('Usuario desconectado:', socket.id);
  });
});

const PORT = 3001;
server.listen(PORT, () => {
  console.log(`Servidor backend escuchando en el puerto ${PORT}`);
});
