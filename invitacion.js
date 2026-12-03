const cancion = document.querySelector('#cancion');
const musica = document.querySelector('.musica');
const boton = musica.querySelector('button');
const accion = musica.querySelector('.accion-musica');
const estado = musica.querySelector('.estado-musica');
const bienvenida = document.querySelector('.bienvenida');
const abrir = document.querySelector('.abrir-sobre');
const cuenta = document.querySelector('.cuenta');
const fin = document.querySelector('.cuenta-fin');
const fechaCena = Date.parse(document.querySelector('#fecha-cena').dateTime);
const unidades = Array.from(cuenta.querySelectorAll('[data-unidad]'));
let intervalo;

musica.hidden = false;

cancion.addEventListener('playing', () => {
  accion.textContent = 'Pausar la canción';
  estado.textContent = '';
});

cancion.addEventListener('pause', () => {
  accion.textContent = 'Escuchar la canción';
});

async function reproducirCancion() {
  try {
    await cancion.play();
  } catch (error) {
    if (error.name !== 'AbortError') {
      estado.textContent = 'No se pudo reproducir la canción. Inténtalo de nuevo.';
    }
  }
}

boton.addEventListener('click', () => {
  if (cancion.paused) {
    reproducirCancion();
  } else {
    cancion.pause();
  }
});

function actualizarCuenta() {
  const restante = Math.ceil((fechaCena - Date.now()) / 1000);

  if (restante <= 0) {
    clearInterval(intervalo);
    cuenta.hidden = true;
    fin.textContent = 'La cuenta regresiva terminó.';
    return;
  }

  const valores = [
    Math.floor(restante / 86400),
    Math.floor(restante / 3600) % 24,
    Math.floor(restante / 60) % 60,
    restante % 60,
  ];

  unidades.forEach((unidad, indice) => {
    unidad.textContent = String(valores[indice]).padStart(2, '0');
  });
  cuenta.hidden = false;
}

abrir.addEventListener('click', async () => {
  reproducirCancion();
  abrir.disabled = true;
  bienvenida.classList.add('abriendo');

  const animaciones = bienvenida.getAnimations?.({ subtree: true }) ?? [];
  await Promise.allSettled(animaciones.map(animacion => animacion.finished));

  document.documentElement.classList.remove('sobre-cerrado');
  intervalo = setInterval(actualizarCuenta, 1000);
  actualizarCuenta();
  window.scrollTo({ top: 0, behavior: 'instant' });
  document.querySelector('#nombres').focus({ preventScroll: true });
});
