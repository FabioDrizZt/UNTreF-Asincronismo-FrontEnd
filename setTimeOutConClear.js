// Cerrar sesión luego de 15 minutos

console.log('Iniciando setTimeout');

const logout = () => {
  console.log('Cerrando sesión');
  // window.location.href = '/logout';
}

let timeOutId = setTimeout(logout, 15 * 60 * 1000) // 15 minutos

const restablecerTimeout = () => {
  clearTimeout(timeOutId);
  timeOutId = setTimeout(logout, 15 * 60 * 1000)
}

// Si el usuario mueve el mouse o demuestra actividad, NO se cierra la sesión
// Si el usuario hace click, NO se cierra la sesión
window.addEventListener('mousemove', restablecerTimeout);
window.addEventListener('click', restablecerTimeout);