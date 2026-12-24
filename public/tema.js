// Aplica el tema guardado antes de cargar la app, para que no parpadee.
try {
  if (localStorage.getItem('jm_tema') === 'dark') {
    document.documentElement.setAttribute('data-tema', 'dark');
  }
} catch (e) {}
