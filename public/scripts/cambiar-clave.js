const AUTH = localStorage.getItem('auth');
if (!AUTH) window.location.href = '/login.html';

document.getElementById('cambioClaveForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const nuevaClave = e.target.nuevaClave.value;

  const res = await fetch('/cambiar-clave', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Basic ' + AUTH
    },
    body: JSON.stringify({ nuevaClave })
  });

  const mensaje = document.getElementById('mensaje');

  if (res.ok) {
    alert('Contraseña actualizada. Vuelve a iniciar sesión.');
    localStorage.clear();
    window.location.href = '/login.html';
  } else {
    mensaje.textContent = 'Error al cambiar la clave';
  }
});
