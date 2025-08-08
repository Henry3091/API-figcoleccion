const AUTH = localStorage.getItem('auth');
const ROL = localStorage.getItem('rol');
const URL = 'http://localhost:3001/productos';

if (!AUTH) {
  window.location.href = '/login.html';
}

const headers = {
  'Content-Type': 'application/json',
  'Authorization': 'Basic ' + AUTH
};

const mostrarProductos = (productos) => {
  const contenedor = document.getElementById('productos');
  contenedor.innerHTML = '';
  productos.forEach(p => {
    const div = document.createElement('div');
    div.className = 'producto' + (p.agotado ? ' agotado' : '');
    div.innerHTML = `
      <h3>${p.nombre}</h3>
      <img src="${p.imagen}" alt="${p.nombre}" />
      <p>${p.descripcion}</p>
      <p><strong>Precio:</strong> $${p.precio}</p>
      <p><strong>Estado:</strong> ${p.agotado ? 'Agotado' : 'Disponible'}</p>
      <button onclick="marcarAgotado('${p.id}', ${!p.agotado})">
        ${p.agotado ? 'Marcar como Disponible' : 'Marcar como Agotado'}
      </button>
      <button onclick="editarProducto('${p.id}')">Editar</button>
      ${ROL === 'admin' ? `<button onclick="eliminarProducto('${p.id}')">Eliminar</button>` : ''}
    `;
    contenedor.appendChild(div);
  });
};

const cargarProductos = async () => {
  const res = await fetch(URL, { headers });
  const data = await res.json();
  mostrarProductos(data);
};

const marcarAgotado = async (id, estado) => {
  await fetch(`${URL}/${id}/agotado`, {
    method: 'PUT',
    headers,
    body: JSON.stringify({ agotado: estado })
  });
  cargarProductos();
};

const eliminarProducto = async (id) => {
  if (ROL !== 'admin') return alert('No tienes permisos para eliminar.');
  await fetch(`${URL}/${id}`, {
    method: 'DELETE',
    headers
  });
  cargarProductos();
};

cargarProductos();
