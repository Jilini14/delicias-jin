/* Registro del service worker, instalación y estado de red. */
(() => {
  'use strict';
  let deferred = null;
  const standalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const panel = document.createElement('section');
  panel.className = 'pwa-panel';
  panel.setAttribute('aria-label','Aplicación Delicias Jin');
  panel.innerHTML = '<span class="pwa-status" role="status"></span><button type="button" class="pwa-install">Instalar app</button><p class="pwa-help" hidden></p>';
  const status = panel.querySelector('.pwa-status'), install = panel.querySelector('.pwa-install'), help = panel.querySelector('.pwa-help');
  let ready = false;
  function update() {
    status.textContent = !navigator.onLine ? 'Sin conexión · catálogo guardado' : ready ? 'En línea · contenido disponible sin conexión' : 'En línea';
    install.hidden = standalone();
  }
  window.addEventListener('beforeinstallprompt', event => { event.preventDefault(); deferred = event; update(); });
  window.addEventListener('appinstalled', () => { deferred = null; install.hidden = true; help.hidden = true; });
  install.addEventListener('click', async () => {
    if (deferred) { const prompt = deferred; deferred = null; try { await prompt.prompt(); await prompt.userChoice; } catch { help.hidden = false; help.textContent = 'Usa el menú de tu navegador para instalar la aplicación.'; } }
    else { help.hidden = !help.hidden; help.textContent = 'En Chrome o Edge, abre el menú del navegador y busca Instalar aplicación. En iPhone, usa Safari → Compartir → Añadir a pantalla de inicio.'; }
  });
  window.addEventListener('online',update); window.addEventListener('offline',update);
  document.addEventListener('DOMContentLoaded', () => {
    const header = document.getElementById('site-header');
    if (header) header.after(panel); else document.body.prepend(panel);
    update();
    if (window.DJ_STATIC) {
      for (const form of document.querySelectorAll('#contact-form,#quote-form')) {
        const msg = document.createElement('p'); msg.className='pwa-notice'; msg.textContent='Versión académica estática: puedes validar el formulario, pero el envío real necesita el servidor FastAPI. No se enviarán tus datos desde GitHub Pages.'; form.prepend(msg);
      }
    }
  });
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', async () => {
      try {
        const reg = await navigator.serviceWorker.register('./sw.js');
        console.log('SW registrado:', reg.scope);
        await navigator.serviceWorker.ready;
        ready = true; update();
      } catch (error) { console.error('Error al registrar SW:', error); }
    });
  }
})();
