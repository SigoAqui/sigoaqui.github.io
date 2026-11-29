// Menú en móvil
const boton = document.querySelector('.abrir-menu');
const menu = document.getElementById('menu');
boton.addEventListener('click', () => {
  const abierto = menu.classList.toggle('abierto');
  boton.setAttribute('aria-expanded', abierto);
});
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  menu.classList.remove('abierto');
  boton.setAttribute('aria-expanded', 'false');
}));

// Sombra de la cabecera al bajar
const cabecera = document.getElementById('cabecera');
addEventListener('scroll', () => cabecera.classList.toggle('con-sombra', scrollY > 10), { passive: true });

// Aparición suave al hacer scroll
const io = new IntersectionObserver(entradas => entradas.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
}), { threshold: 0.15 });
document.querySelectorAll('.aparece').forEach(el => io.observe(el));

document.getElementById('anio').textContent = new Date().getFullYear();

// Envío de los formularios sin salir de la página
document.querySelectorAll('.formulario').forEach(form => {
  const aviso = form.querySelector('.aviso');
  form.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    aviso.className = 'aviso';
    // Si el enlace no empieza por http, se añade https:// automáticamente
    const enlace = form.querySelector('[name="enlace"]');
    if (enlace) {
      const v = enlace.value.trim();
      if (v && !/^https?:\/\//i.test(v)) enlace.value = 'https://' + v.replace(/^\/+/, '');
    }
    const enviar = form.querySelector('button[type="submit"]');
    enviar.disabled = true;
    try {
      const r = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      const datos = await r.json().catch(() => ({}));
      if (!r.ok || String(datos.success) === 'false') throw new Error();
      form.reset();
      aviso.textContent = form.dataset.gracias;
      aviso.classList.add('ok');
    } catch {
      aviso.textContent = 'No se pudo enviar. Inténtalo de nuevo en unos minutos.';
      aviso.classList.add('error');
    } finally {
      enviar.disabled = false;
    }
  });
});
