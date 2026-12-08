const nav = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  nav?.classList.toggle('shadow-sm', window.scrollY > 50);
}, { passive: true });

const menuBtn = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
if (menuBtn && mobileMenu) {
  function setMenu(open) {
    mobileMenu.classList.toggle('hidden', !open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  }

  menuBtn.addEventListener('click', () => setMenu(mobileMenu.classList.contains('hidden')));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !mobileMenu.classList.contains('hidden')) {
      setMenu(false);
      menuBtn.focus();
    }
  });
}

const contactForm = document.getElementById('contact-form');
if (contactForm) {
  const { nombre, email, telefono, area, mensaje } = contactForm.elements;
  const requestedArea = new URLSearchParams(location.search).get('area');
  if (Array.from(area.options).some(option => option.value === requestedArea)) area.value = requestedArea;

  contactForm.addEventListener('submit', event => {
    event.preventDefault();
    nombre.setCustomValidity(nombre.value.trim() ? '' : 'Ingrese su nombre.');
    telefono.setCustomValidity(telefono.value.trim() ? '' : 'Ingrese su teléfono.');
    if (!contactForm.reportValidity()) return;

    const areaLabel = area.value ? area.selectedOptions[0].textContent : 'Consulta general';
    const subject = `Consulta web — ${areaLabel}`;
    const body = [
      'Hola, equipo de Cáceres Álvarez Abogados:',
      '', `Área: ${areaLabel}`, `Nombre: ${nombre.value.trim()}`,
      `Correo: ${email.value.trim()}`, `Teléfono: ${telefono.value.trim()}`,
      '', mensaje.value.trim(),
    ].join('\r\n');
    document.getElementById('contact-status').textContent = 'Si se abrió el borrador, revisá los datos y envialo desde tu correo. También podés usar WhatsApp.';
    location.href = `mailto:info@caceresalvarez.com.py?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
  for (const field of [nombre, telefono]) {
    field.addEventListener('input', () => field.setCustomValidity(''));
  }
  contactForm.hidden = false;
}
