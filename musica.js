const cancion = document.querySelector('#cancion');
const musica = document.querySelector('.musica');
const boton = musica.querySelector('button');
const accion = musica.querySelector('.accion-musica');
const estado = musica.querySelector('.estado-musica');

musica.hidden = false;

cancion.addEventListener('playing', () => {
  accion.textContent = 'Pausar la canción';
  estado.textContent = '';
});

cancion.addEventListener('pause', () => {
  accion.textContent = 'Escuchar la canción';
});

boton.addEventListener('click', async () => {
  if (!cancion.paused) {
    cancion.pause();
    return;
  }

  try {
    await cancion.play();
  } catch (error) {
    if (error.name !== 'AbortError') {
      estado.textContent = 'No se pudo reproducir la canción. Inténtalo de nuevo.';
    }
  }
});
