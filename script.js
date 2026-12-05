// Mobile menu
const btn = document.getElementById('menu-btn'), menu = document.getElementById('mobile-menu');
btn.addEventListener('click', () => menu.classList.toggle('hidden'));
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => menu.classList.add('hidden')));
// Nav shadow on scroll
const nav = document.getElementById('nav');
addEventListener('scroll', () => nav.classList.toggle('shadow-lg', scrollY > 10));
// Reveal on scroll
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('show'); io.unobserve(e.target); } }), { threshold: .12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));
// Count-up stats
const cio = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  const el = e.target, end = +el.dataset.count, suf = el.dataset.suffix || '';
  let t0; const step = ts => { t0 ??= ts; const p = Math.min((ts - t0) / 1200, 1); el.textContent = Math.floor(end * p) + suf; if (p < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step); cio.unobserve(el);
}), { threshold: .5 });
document.querySelectorAll('[data-count]').forEach(el => cio.observe(el));
// Contact form (front-end only demo)
document.getElementById('contact-form').addEventListener('submit', e => {
  e.preventDefault();
  const f = new FormData(e.target);
  location.href = `mailto:info@rdecker.com?subject=${encodeURIComponent('Assessment request from ' + f.get('name'))}&body=${encodeURIComponent(f.get('message') + '\n\n' + f.get('email'))}`;
});
document.getElementById('year').textContent = new Date().getFullYear();
// Service filter tabs
document.querySelectorAll('.svc-tab').forEach(tab => tab.addEventListener('click', () => {
  document.querySelectorAll('.svc-tab').forEach(t => t.classList.remove('active'));
  tab.classList.add('active');
  const f = tab.dataset.filter;
  document.querySelectorAll('.svc').forEach(c => { c.style.display = (f === 'all' || c.dataset.cat === f) ? '' : 'none'; if (c.style.display === '') c.classList.add('show'); });
}));
// Service detail modal
const modal = document.getElementById('svc-modal');
const closeModal = () => { modal.classList.add('hidden'); modal.classList.remove('flex'); };
document.querySelectorAll('.svc-more').forEach(b => b.addEventListener('click', () => {
  document.getElementById('svc-m-title').textContent = b.dataset.title;
  document.getElementById('svc-m-desc').textContent = b.dataset.desc;
  document.getElementById('svc-m-list').innerHTML = JSON.parse(b.dataset.features).map(x => `<li class="flex gap-2"><span class="text-cyan-400">✓</span>${x}</li>`).join('');
  modal.classList.remove('hidden'); modal.classList.add('flex');
}));
document.getElementById('svc-close').addEventListener('click', closeModal);
document.getElementById('svc-m-cta').addEventListener('click', closeModal);
modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
