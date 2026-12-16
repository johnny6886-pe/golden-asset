// Navegación móvil.
const menu = document.querySelector('.site-menu');
const nav = document.querySelector('nav');
if (menu && nav) {
  const mobile = window.matchMedia('(max-width: 1000px)');
  const syncMenu = () => { nav.inert = mobile.matches && !nav.classList.contains('open'); };
  const closeMenu = () => {
    nav.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
    nav.querySelectorAll('details').forEach(detail => { detail.open = false; });
    syncMenu();
  };
  menu.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
    syncMenu();
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && mobile.matches && nav.classList.contains('open')) {
      menu.focus();
      closeMenu();
    }
  });
  document.addEventListener('focusin', event => {
    if (mobile.matches && nav.classList.contains('open') && !nav.contains(event.target) && event.target !== menu) closeMenu();
  });
  mobile.addEventListener('change', closeMenu);
  syncMenu();
}
const contactButton = document.querySelector('#contactButton');
const contactNote = document.querySelector('#contactNote');
if (contactButton && contactNote) {
  contactButton.addEventListener('click', () => { contactNote.hidden = false; });
}

const siteHeader = document.querySelector("header");
if (siteHeader) {
  const syncHeader = () => document.documentElement.style.setProperty("--header-height", `${siteHeader.getBoundingClientRect().height}px`);
  syncHeader();
  if (typeof ResizeObserver !== "undefined") {
    new ResizeObserver(syncHeader).observe(siteHeader);
  } else {
    window.addEventListener("resize", syncHeader);
  }
}

// Fit the existing slogan to 115% of the wordmark width.
(() => {
  const fit = () => document.querySelectorAll('.brand').forEach(brand => {
    const word = brand.querySelector('.brand__wordmark');
    const tag = brand.querySelector('.brand__tagline');
    if (!word || !tag) return;
    tag.style.fontSize = '';
    const width = tag.getBoundingClientRect().width;
    if (width > 0) tag.style.fontSize = (parseFloat(getComputedStyle(tag).fontSize) * word.getBoundingClientRect().width * 1.15 / width) + 'px';
  });
  fit();
  if (document.fonts) document.fonts.ready.then(fit);
  window.addEventListener('resize', fit);
})();

// Configure data-endpoint in contacto.html with a verified HTTPS form service URL.
const inquiry = document.querySelector('#inquiry');
if (inquiry) {
 const error = document.querySelector('#inquiry-error'), success = document.querySelector('#inquiry-success'), submit = inquiry.querySelector('button[type=submit]');
 inquiry.addEventListener('submit', async e => {
  e.preventDefault(); error.hidden = true;
  const endpoint = inquiry.dataset.endpoint;
  if (!endpoint) { error.textContent = 'El envío en línea aún no está habilitado. Escríbenos a info@goldenasset.pe.'; error.hidden = false; return; }
  submit.disabled = true; submit.textContent = 'Enviando…';
  try {
   const response = await fetch(endpoint, {method:'POST', body:JSON.stringify(Object.fromEntries(new FormData(inquiry))), headers:{Accept:'application/json','Content-Type':'application/json'}});
   const result = await response.json();
   if (!response.ok || result.success !== true) throw new Error('Error de envío');
   inquiry.reset(); inquiry.hidden = true; success.hidden = false; success.focus();
  } catch (err) { error.textContent = 'No pudimos enviar tu mensaje. Inténtalo nuevamente o escríbenos a info@goldenasset.pe.'; error.hidden = false; }
  finally { submit.disabled = false; submit.textContent = 'Enviar mensaje ↗'; }
 });
 document.querySelector('#inquiry-again').addEventListener('click', () => { success.hidden = true; inquiry.hidden = false; inquiry.elements.nombre.focus(); });
}

if (inquiry) {
 const catalog = {"Consultoría": ["Estrategia y planeamiento empresarial", "Finanzas corporativas", "Valoración e inversiones", "Gestión organizacional y procesos", "Inteligencia empresarial", "Transformación digital"], "Asesoría": ["Asesoría financiera", "Asesoría estratégica", "Asesoría administrativa y operativa", "Asesoría contable y tributaria", "Asesoría legal corporativa"], "Auditoría": ["Revisión financiera", "Auditoría interna", "Auditoría operativa", "Control interno y gestión de riesgos", "Auditoría de cumplimiento"], "Outsourcing": ["Planeamiento y control financiero", "Outsourcing contable", "Tesorería", "Reporting empresarial", "Soporte administrativo", "Administración de personal y planillas"]};
 const line = inquiry.elements.servicio;
 const params = new URLSearchParams(location.search);
 const selected = params.get('servicio');
 const detail = params.get('especialidad');
 if ([...line.options].some(o => o.value && o.value === selected)) line.value = selected;
 if (catalog[line.value]?.includes(detail) && !inquiry.elements.mensaje.value) {
  inquiry.elements.mensaje.value = `Hola, me gustaría recibir información sobre el servicio de ${detail.toLocaleLowerCase('es')}.\n\n`;
  const message = inquiry.elements.mensaje;
  message.setSelectionRange(message.value.length, message.value.length);
 }
}

// Motion 01: sombra discreta del header al desplazar la página.
if (siteHeader) {
  const updateHeaderShadow = () => siteHeader.classList.toggle('is-scrolled', window.scrollY > 8);
  updateHeaderShadow();
  window.addEventListener('scroll', updateHeaderShadow, { passive: true });
}

// Motion 03: preparar fuera de pantalla y revelar sin destellos.
(() => {
  if (!('IntersectionObserver' in window) || !window.matchMedia) return;
  const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
  if (!motion.matches) return;
  const selector = '.section > .eyebrow, .section > h2, .section > .about-page__statement, .section > .firm__copy, .section > .about-page__firm-text, .section.intelligence > div:first-child, .section.contact > div:first-child, .section > .about-page__split > div:not(:has(img))';
  const visualSelector = '.services > article, .inner-cards > article, .service-detail__grid > article, .home-sectors > span, .publication-grid > article, .about-page__grid > article, .matrix > div';
  const pending = new Set();
  const reveal = target => {
    observer.unobserve(target);
    pending.delete(target);
    target.classList.remove('ga-scroll-pending');
  };
  const observer = new IntersectionObserver(entries => {
    entries.forEach(({ target, isIntersecting, boundingClientRect }) => {
      if (isIntersecting || boundingClientRect.bottom <= 0) reveal(target);
    });
  }, { threshold: 0, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll(`${selector}, ${visualSelector}`).forEach(target => {
    if (target.getBoundingClientRect().top >= window.innerHeight + 32 && !target.matches(':focus-within, :target')) {
      target.classList.add('ga-scroll-ready', 'ga-scroll-pending');
      if (target.matches(visualSelector)) {
        target.classList.add('ga-visual');
        const index = [...target.parentElement.children].indexOf(target);
        target.style.setProperty('--ga-card-delay', `${Math.min(index % 3, 2) * 90}ms`);
      }
      pending.add(target);
      observer.observe(target);
    }
  });
  document.addEventListener('focusin', event => {
    pending.forEach(target => { if (target.contains(event.target)) reveal(target); });
  });
  motion.addEventListener?.('change', () => {
    if (!motion.matches) pending.forEach(reveal);
  });
})();
