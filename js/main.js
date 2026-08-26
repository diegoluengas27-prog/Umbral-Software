// ==========================================================
// Umbral Software — main.js
// Controla: año dinámico del footer, menú móvil y validación
// básica del formulario de contacto.
// ==========================================================

document.addEventListener('DOMContentLoaded', () => {

  // 1. Año dinámico en el footer
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 2. Menú de navegación en móvil
  const navToggle = document.querySelector('.nav-toggle');
  const mainNav = document.querySelector('.main-nav');

  if (navToggle && mainNav) {
    navToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    // Cierra el menú al hacer clic en un enlace
    mainNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 3. Validación y envío simulado del formulario de contacto
  const form = document.getElementById('contact-form');
  const note = document.getElementById('form-note');

  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();

      const nombre = form.nombre.value.trim();
      const email = form.email.value.trim();
      const mensaje = form.mensaje.value.trim();

      if (!nombre || !email || !mensaje) {
        note.textContent = 'Por favor completa todos los campos antes de enviar.';
        return;
      }

      const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      if (!emailValido) {
        note.textContent = 'Ingresa un correo electrónico válido.';
        return;
      }

      // Aquí, en un proyecto real, se enviaría el formulario a un
      // servidor o servicio externo (por ejemplo, mediante fetch()).
      note.textContent = `¡Gracias, ${nombre}! Hemos recibido tu mensaje y te contactaremos pronto.`;
      form.reset();
    });
  }

});
