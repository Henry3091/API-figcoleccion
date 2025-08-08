const express = require('express');
const cors = require('cors');
const basicAuth = require('express-basic-auth');
const app = express();
const PORT = 3001;
const path = require('path');
const fs = require('fs');



app.use(cors());
app.use(express.json());
app.use(express.static('public'));
app.use(express.static(path.join(__dirname, 'public')));


// 📦 Productos con IDs desde 1 y campo 'agotado'
let productos = [
  {
    id: "1",
    nombre: "Trunks con espada en la piedra",
    descripcion: "Figura de Trunks del futuro con su emblemática espada clavada en la piedra.",
    precio: 21,
    imagen: "https://i.postimg.cc/R02WRdMy/IMG-8914-10a36012-55e0-4864-a19e-16c1ebdef66d-200x.webp",
    agotado: false
  },
  {
    id: "2",
    nombre: "Nezuko Kamado",
    descripcion: "Figura detallada de Nezuko, la hermana demonio de Tanjiro, en pose protectora dentro de su caja.",
    precio: 10,
    imagen: "https://i.postimg.cc/bv17C0kd/IMG-8916-3304f95f-5534-4476-b785-b0c2adae4b1d-200x.avif",
    agotado: false
  },
  {
    id: "3",
    nombre: "Rem",
    descripcion: "Figura de Rem, personaje de Re:Zero, con su característico vestido de sirvienta y expresión serena.",
    precio: 10,
    imagen: "https://i.postimg.cc/HkznssHk/IMG-9004-200x.avif",
    agotado: false
  },
  {
    id: "4",
    nombre: "Kibutsuji Muzan",
    descripcion: "Figura de Kibutsuji Muzan, el villano principal de Kimetsu no Yaiba, con su elegante atuendo oscuro.",
    precio: 4,
    imagen: "https://i.postimg.cc/y60V8YyC/IMG-8998-155e7346-61b6-406c-838a-aed0797bc70d-200x.webp",
    agotado: false
  },
  {
    id: "5",
    nombre: "Harry Potter",
    descripcion: "Figura de Harry Potter con su varita y uniforme de Hogwarts, listo para lanzar un hechizo.",
    precio: 20,
    imagen: "https://i.postimg.cc/xCY6GRhR/IMG-8990-200x.avif",
    agotado: false
  },
  {
    id: "6",
    nombre: "Toy Story",
    descripcion: "Mini figura basada en personajes de Toy Story, ideal para los fans de Woody y Buzz Lightyear.",
    precio: 19,
    imagen: "https://i.postimg.cc/SsyGYKY1/IMG-8984-7cb9e400-6b98-444c-b9a1-51a8548cfb20-200x.avif",
    agotado: false
  },
  {
    id: "7",
    nombre: "Kanroji Mitsuri",
    descripcion: "Figura de Mitsuri Kanroji, la pilar del amor, con su característica expresión dulce y su katana.",
    precio: 8,
    imagen: "https://i.postimg.cc/SsWxGp1Y/IMG-8982-200x.webp",
    agotado: false
  },
  {
    id: "8",
    nombre: "Muñeco Goku",
    descripcion: "Figura clásica de Goku en posición de combate, ideal para coleccionistas de Dragon Ball.",
    precio: 15,
    imagen: "https://i.postimg.cc/qvTQHQMd/IMG-8975-200x.avif",
    agotado: false
  },
  {
    id: "9",
    nombre: "Majin Buu en moto",
    descripcion: "Figura divertida de Majin Buu montado en una motocicleta, mezcla de humor y acción.",
    precio: 8,
    imagen: "https://i.postimg.cc/nLVkCzDR/IMG-8969-200x.avif",
    agotado: false
  },
  {
    id: "10",
    nombre: "figuras naruto",
    descripcion: "Pack de figuras inspiradas en Naruto y sus personajes más icónicos, como Sasuke y Kakashi.",
    precio: 22,
    imagen: "https://i.postimg.cc/J4bcxJ3Y/IMG-8957-200x.avif",
    agotado: false
  },
  {
    id: "11",
    nombre: "Coleccion One Piece",
    descripcion: "Colección de figuras de One Piece con personajes como Luffy, Zoro y Nami.",
    precio: 15,
    imagen: "https://i.postimg.cc/26shF81f/IMG-8949-200x.avif",
    agotado: false
  },
  {
    id: "12",
    nombre: "Sheilong",
    descripcion: "Figura del dragón Shenlong, invocado con las esferas del dragón para conceder deseos.",
    precio: 21,
    imagen: "https://i.postimg.cc/jqHDHyB3/IMG-8918-200x.webp",
    agotado: false
  },
  {
    id: "13",
    nombre: "Cell en Moto",
    descripcion: "Figura de Cell, el villano de Dragon Ball Z, conduciendo una moto en una divertida versión.",
    precio: 8,
    imagen: "https://i.postimg.cc/y819TG8W/IMG-8917-200x.avif",
    agotado: false
  },
  {
    id: "14",
    nombre: "Goku GT",
    descripcion: "Figura coleccionable de Goku en su versión GT.",
    precio: 19,
    imagen: "https://i.postimg.cc/YSvtBb7W/Imagen-de-Whats-App-2025-08-06-a-las-20-39-30-703b9cbd.jpg",
    agotado: false
  },
  {
    id: "15",
    nombre: "Goku vs Freezer",
    descripcion: "Figura de combate entre Goku y Freezer en Namek.",
    precio: 18,
    imagen: "https://i.postimg.cc/W4qcHzmm/Imagen-de-Whats-App-2025-08-06-a-las-20-39-30-09095838.jpg",
    agotado: false
  },
  {
    id: "16",
    nombre: "Familia del Mal",
    descripcion: "Set de figuras de la familia de Freezer: King Cold, Freezer y Cooler.",
    precio: 21,
    imagen: "https://i.postimg.cc/1tphydjf/Imagen-de-Whats-App-2025-08-06-a-las-20-39-30-d1c0764a.jpg",
    agotado: false
  },
  {
    id: "17",
    nombre: "Gohan sentado en la esfera",
    descripcion: "Figura de Gohan niño sentado sobre una esfera del dragón.",
    precio: 19,
    imagen: "https://i.postimg.cc/gkcFPNq2/Imagen-de-Whats-App-2025-08-06-a-las-20-39-30-deea1a67.jpg",
    agotado: false
  },
  {
    id: "18",
    nombre: "Mini Austin con Majin Buu y Mister Satan",
    descripcion: "Mini coche Austin con figuras de Majin Buu y Mr. Satan.",
    precio: 30,
    imagen: "https://i.postimg.cc/Pr5c7NTL/Imagen-de-Whats-App-2025-08-06-a-las-20-39-31-7c022986.jpg",
    agotado: false
  },
  {
    id: "19",
    nombre: "Porunga",
    descripcion: "Figura del dragón sagrado Namekiano, Porunga, invocando deseos.",
    precio: 15,
    imagen: "https://i.postimg.cc/R0LL9QTv/Imagen-de-Whats-App-2025-08-06-a-las-20-39-31-8033418e.jpg",
    agotado: false
  },
  {
    id: "20",
    nombre: "Goku vs Nappa",
    descripcion: "Figura de batalla entre Goku y Nappa durante la saga Saiyajin.",
    precio: 18,
    imagen: "https://i.postimg.cc/pdRK05M4/Imagen-de-Whats-App-2025-08-06-a-las-20-39-32-a5353ff9.jpg",
    agotado: false
  },
  {
    id: "21",
    nombre: "Kaiosama",
    descripcion: "Figura del maestro Kaiosama con su antena característica.",
    precio: 23,
    imagen: "https://i.postimg.cc/L4wfcbMz/Imagen-de-Whats-App-2025-08-06-a-las-20-39-32-d40ec173.jpg",
    agotado: false
  },
  {
    id: "22",
    nombre: "Luffy GT5",
    descripcion: "Figura edición limitada de Luffy en pose dinámica.",
    precio: 20,
    imagen: "https://i.postimg.cc/0jw659q7/Imagen-de-Whats-App-2025-08-06-a-las-20-39-33-88a56a90.jpg",
    agotado: false
  },
  {
    id: "23",
    nombre: "Pilaf",
    descripcion: "Figura del emperador Pilaf con detalles del anime.",
    precio: 26,
    imagen: "https://i.postimg.cc/QMffGZsX/Imagen-de-Whats-App-2025-08-06-a-las-20-39-34-0ce55ff3.jpg",
    agotado: false
  },
  {
    id: "24",
    nombre: "Freezer vs Gohan",
    descripcion: "Figura de la batalla entre Freezer y Gohan adolescente.",
    precio: 42,
    imagen: "https://i.postimg.cc/QN90Pzz3/Imagen-de-Whats-App-2025-08-06-a-las-20-39-34-6fd4cbaf.jpg",
    agotado: false
  },
  {
    id: "25",
    nombre: "Shinobu",
    descripcion: "Figura de Shinobu de Kimetsu no Yaiba en pose elegante.",
    precio: 10,
    imagen: "https://i.postimg.cc/fTY5W9Zq/Imagen-de-Whats-App-2025-08-06-a-las-20-39-34-ac081eb4.jpg",
    agotado: false
  },
  {
    id: "26",
    nombre: "Android Diecinueve",
    descripcion: "Figura del androide 19 con detalles mecánicos.",
    precio: 45,
    imagen: "https://i.postimg.cc/BvnCC7FR/Imagen-de-Whats-App-2025-08-06-a-las-20-39-35-1f5743c3.jpg",
    agotado: false
  },
  {
    id: "27",
    nombre: "Majin Buu",
    descripcion: "Figura de Majin Buu en su forma original.",
    precio: 18,
    imagen: "https://i.postimg.cc/xCWyn0ZS/Imagen-de-Whats-App-2025-08-06-a-las-20-39-35-269f9e14.jpg",
    agotado: false
  },
  {
    id: "28",
    nombre: "Vegeta Super",
    descripcion: "Figura de Vegeta en modo Super Saiyajin.",
    precio: 22,
    imagen: "https://i.postimg.cc/przQdwN5/Imagen-de-Whats-App-2025-08-06-a-las-20-39-35-383d7547.jpg",
    agotado: false
  },
  {
    id: "29",
    nombre: "Mister Satan",
    descripcion: "Figura cómica de Mister Satan con su cinturón de campeón.",
    precio: 35,
    imagen: "https://i.postimg.cc/BQ5cffcd/Imagen-de-Whats-App-2025-08-06-a-las-20-39-35-66701fce.jpg",
    agotado: false
  },
  {
    id: "30",
    nombre: "Android",
    descripcion: "Figura de androide sin número específico (personalizable).",
    precio: 20,
    imagen: "https://i.postimg.cc/pLqfyQSC/Imagen-de-Whats-App-2025-08-06-a-las-20-39-35-a418fe6e.jpg",
    agotado: false
  },
  {
    id: "31",
    nombre: "Vegeta Ultra Ego",
    descripcion: "Figura de Vegeta en su transformación Ultra Ego con detalles de energía púrpura.",
    precio: 22,
    imagen: "https://i.postimg.cc/6QqdZ2JX/Imagen-de-Whats-App-2025-08-06-a-las-20-39-35-da33af47.jpg",
    agotado: false
  },
  {
    id: "32",
    nombre: "Pennywise Mujer",
    descripcion: "Figura alternativa de Pennywise en versión femenina, con detalles terroríficos.",
    precio: 25,
    imagen: "https://i.postimg.cc/RFnKPkZp/Imagen-de-Whats-App-2025-08-06-a-las-20-39-35-de5c7581.jpg",
    agotado: false
  },
  {
    id: "33",
    nombre: "Goku Torso Intercambiable de 45",
    descripcion: "Figura de Goku con torso intercambiable y tamaño ajustable de 45 a 65 cm.",
    precio: 65,
    imagen: "https://i.postimg.cc/66nCCxSy/Imagen-de-Whats-App-2025-08-06-a-las-20-39-36-c7bf5c87.jpg",
    agotado: false
  }
];

// GET todos los productos o filtrados por estado
app.get('/productos', (req, res) => {
  const { agotado } = req.query;
  if (agotado !== undefined) {
    const filtrados = productos.filter(p => String(p.agotado) === agotado);
    return res.json(filtrados);
  }
  res.json(productos);
});

// GET un producto por ID
app.get('/productos/:id', (req, res) => {
  const producto = productos.find(p => p.id === req.params.id);
  if (producto) {
    res.json(producto);
  } else {
    res.status(404).send('Producto no encontrado');
  }
});

// GET buscar por nombre
app.get('/buscar', (req, res) => {
  const q = req.query.nombre?.toLowerCase();
  if (!q) return res.status(400).send('Falta el parámetro de búsqueda');
  const resultados = productos.filter(p => p.nombre.toLowerCase().includes(q));
  res.json(resultados);
});


// 🔐 Leer usuarios desde archivo JSON
const usuariosPath = path.join(__dirname, 'usuarios.json');
let usuarios = JSON.parse(fs.readFileSync(usuariosPath));

// ✅ Función para guardar cambios en usuarios
function guardarUsuarios() {
  fs.writeFileSync(usuariosPath, JSON.stringify(usuarios, null, 2));
}


// ✅ LOGIN (devuelve rol si es válido)
app.post('/login', (req, res) => {
  const { username, password } = req.body;
  const user = usuarios[username];
  if (!user || user.password !== password) {
    return res.status(401).json({ mensaje: 'Credenciales inválidas' });
  }
  res.json({ mensaje: 'Login exitoso', username, role: user.role });
});

// 🔄 CAMBIAR CONTRASEÑA
app.post('/cambiar-clave', (req, res) => {
  const { username, actual, nueva } = req.body;
  const user = usuarios[username];
  if (!user || user.password !== actual) {
    return res.status(401).json({ mensaje: 'Contraseña actual incorrecta' });
  }
  usuarios[username].password = nueva;
  guardarUsuarios();
  res.json({ mensaje: 'Contraseña cambiada exitosamente' });
});

// ✅ Obtener productos
app.get('/productos', (req, res) => {
  const { agotado } = req.query;
  if (agotado !== undefined) {
    const filtrados = productos.filter(p => String(p.agotado) === agotado);
    return res.json(filtrados);
  }
  res.json(productos);
});

// ✅ Buscar por nombre
app.get('/buscar', (req, res) => {
  const q = req.query.nombre?.toLowerCase();
  if (!q) return res.status(400).send('Falta el parámetro de búsqueda');
  const resultados = productos.filter(p => p.nombre.toLowerCase().includes(q));
  res.json(resultados);
});

// ✅ Obtener producto por ID
app.get('/productos/:id', (req, res) => {
  const producto = productos.find(p => p.id === req.params.id);
  if (producto) {
    res.json(producto);
  } else {
    res.status(404).send('Producto no encontrado');
  }
});

// ✅ Crear producto (requiere auth)
app.post('/productos', (req, res) => {
  const { nombre, descripcion, precio, imagen, agotado } = req.body;
  if (!nombre || !descripcion || precio === undefined) {
    return res.status(400).send('Faltan campos requeridos');
  }

  const nuevo = {
    id: Date.now().toString(),
    nombre,
    descripcion,
    precio,
    imagen: imagen || '',
    agotado: agotado || false
  };

  productos.push(nuevo);
  res.status(201).json(nuevo);
});

// ✅ Editar producto
app.put('/productos/:id', (req, res) => {
  const idx = productos.findIndex(p => p.id === req.params.id);
  if (idx !== -1) {
    productos[idx] = {
      ...productos[idx],
      ...req.body,
      id: productos[idx].id
    };
    res.json(productos[idx]);
  } else {
    res.status(404).send('Producto no encontrado');
  }
});

// ✅ Cambiar estado agotado/disponible
app.put('/productos/:id/agotado', (req, res) => {
  const producto = productos.find(p => p.id === req.params.id);
  if (!producto) {
    return res.status(404).json({ mensaje: 'Producto no encontrado' });
  }
  producto.agotado = req.body.agotado;
  res.json({ mensaje: 'Estado actualizado', producto });
});

// ❌ Eliminar producto (solo para admin)
app.delete('/productos/:id', (req, res) => {
  const { role } = req.headers;
  if (role !== 'admin') {
    return res.status(403).json({ mensaje: 'No tienes permisos para eliminar' });
  }

  const antes = productos.length;
  productos = productos.filter(p => p.id !== req.params.id);
  if (productos.length < antes) {
    res.status(204).end();
  } else {
    res.status(404).send('Producto no encontrado');
  }
});

app.listen(PORT, () => {
  console.log(`✅ API corriendo en http://localhost:${PORT}`);
});