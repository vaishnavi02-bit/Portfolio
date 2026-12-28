const menu = document.getElementById('menu');
const links = document.getElementById('links');
function setMenu(open) {
  links.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', open);
}
menu.onclick = () => setMenu(!links.classList.contains('open'));
links.onclick = () => setMenu(false);

if ('IntersectionObserver' in window) {
  document.documentElement.classList.add('js');
  const reveal = new IntersectionObserver(list => list.forEach(x => {
    if (x.isIntersecting) x.target.classList.add('show');
  }), { threshold: 0.05 });
  document.querySelectorAll('.reveal').forEach(s => reveal.observe(s));

  const active = new IntersectionObserver(list => list.forEach(x => {
    if (!x.isIntersecting) return;
    links.querySelectorAll('a').forEach(a =>
      a.classList.toggle('on', a.hash === '#' + x.target.id));
  }), { rootMargin: '-40% 0px -55% 0px' });
  document.querySelectorAll('section').forEach(s => active.observe(s));
}
