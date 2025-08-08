document.getElementById('loginForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const usuario = e.target.usuario.value;
  const clave = e.target.clave.value;

  const res = await fetch('/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ usuario, clave })
  });

  if (res.ok) {
    const data = await res.json();
    localStorage.setItem('auth', btoa(`${usuario}:${clave}`));
    localStorage.setItem('rol', data.role);
    window.location.href = '/productos.html';
  } else {
    document.getElementById('mensaje').innerText = 'Credenciales incorrectas';
  }
});
