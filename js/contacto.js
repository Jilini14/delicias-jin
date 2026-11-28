document.addEventListener('DOMContentLoaded', () => {
  const D = window.Dulce;
  const form = document.querySelector('#contact-form');
  const status = document.querySelector('#form-status');
  const counter = document.querySelector('#message-count');
  const fields = ['nombre', 'email', 'telefono', 'asunto', 'mensaje', 'acepto'];
  const touched = new Set();
  const submit = form.querySelector('[type="submit"]');
  function validate(name) {
    const el = form.elements[name];
    const val = el.type === 'checkbox' ? el.checked : el.value.trim();
    let error = '';
    if (name === 'nombre' && val.length < 3) error = 'Escribe al menos 3 caracteres.';
    if (name === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val)) error = 'Introduce un correo electrónico válido.';
    if (name === 'telefono' && val && val.replace(/\D/g, '').length !== 10) error = 'Introduce 10 dígitos o deja el campo vacío.';
    if (name === 'asunto' && !val) error = 'Selecciona un motivo.';
    if (name === 'mensaje' && val.length < 20) error = 'El mensaje debe tener al menos 20 caracteres.';
    if (name === 'acepto' && !val) error = 'Debes aceptar el uso de datos para atender tu consulta.';
    const errorEl = form.querySelector(`[data-error-for="${name}"]`);
    if (errorEl) errorEl.textContent = touched.has(name) ? error : '';
    el.setAttribute('aria-invalid', String(touched.has(name) && !!error));
    return !error;
  }
  function showStatus(message, ok) {
    status.hidden = false;
    status.className = `form-status form-status--${ok ? 'success' : 'error'}`;
    status.textContent = message;
  }
  for (const name of fields) {
    const el = form.elements[name];
    el.addEventListener(el.type === 'checkbox' || el.tagName === 'SELECT' ? 'change' : 'input', () => {
      touched.add(name); validate(name);
      if (name === 'mensaje') counter.textContent = String(el.value.length);
    });
    el.addEventListener('blur', () => { touched.add(name); validate(name); });
  }
  form.addEventListener('submit', async event => {
    event.preventDefault();
    for (const name of fields) touched.add(name);
    if (!fields.map(validate).every(Boolean)) {
      showStatus('Corrige los campos señalados antes de enviar.', false);
      form.querySelector('[aria-invalid="true"]')?.focus();
      return;
    }
    if (!navigator.onLine || window.DJ_STATIC) { showStatus(!navigator.onLine ? 'Sin conexión. No se envió el mensaje; vuelve a intentarlo con internet y el servidor activo.' : 'Formulario validado. El envío real requiere FastAPI; no se enviaron datos.', false); return; }
    submit.disabled = true;
    submit.textContent = 'Enviando mensaje…';
    status.hidden = true;
    try {
      const payload = {
        nombre: form.elements.nombre.value.trim(),
        email: form.elements.email.value.trim(),
        telefono: form.elements.telefono.value.trim(),
        asunto: form.elements.asunto.value,
        mensaje: form.elements.mensaje.value.trim(),
        acepto: form.elements.acepto.checked,
        website: form.elements.website.value,
      };
      const response = await fetch('/api/contacto', {
        method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(payload), signal: AbortSignal.timeout(12000),
      });
      if (!response.ok) throw new Error(response.status === 429 ? 'Límite de envíos alcanzado. Inténtalo más tarde.' : 'El servidor no pudo recibir tu mensaje.');
      const data = await response.json();
      if (!data.ok) throw new Error('El servidor no confirmó la recepción.');
      showStatus(`Mensaje recibido y almacenado. Tu folio es ${data.folio || 'RECIBIDO'}. Conserva este dato para cualquier seguimiento.`, true);
      form.reset(); touched.clear(); counter.textContent = '0';
      for (const name of fields) { form.elements[name].setAttribute('aria-invalid', 'false'); const err = form.querySelector(`[data-error-for="${name}"]`); if (err) err.textContent = ''; }
      D.toast('Mensaje registrado correctamente.');
    } catch (error) {
      const hint = location.protocol === 'file:' || location.port === '5500' ? ' Abre el proyecto mediante el servidor FastAPI indicado en README.md para poder enviar mensajes.' : '';
      showStatus((error.name === 'TimeoutError' ? 'La solicitud excedió el tiempo de respuesta.' : error.message || 'No se pudo conectar.') + hint, false);
    } finally {
      submit.disabled = false;
      submit.innerHTML = 'Enviar mensaje <span aria-hidden="true">→</span>';
      status.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  });
});
