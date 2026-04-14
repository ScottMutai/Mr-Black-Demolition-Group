// Scroll reveal
  const reveals = document.querySelectorAll('.reveal');
  const obs = new IntersectionObserver(entries => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) setTimeout(() => e.target.classList.add('visible'), i * 80);
    });
  }, {threshold: 0.1});
  reveals.forEach(el => obs.observe(el));

  // Lightbox
  function openLightbox(el) {
    document.getElementById('lbImg').src = el.querySelector('img').src;
    document.getElementById('lightbox').classList.add('active');
  }
  function closeLightbox() { document.getElementById('lightbox').classList.remove('active'); }

  // Form
  document.getElementById('consult-form').addEventListener('submit', e => {
    e.preventDefault();
    const t = document.getElementById('toast');
    t.style.display = 'block';
    setTimeout(() => t.style.display = 'none', 4000);
    e.target.reset();
  });

  // Navbar scroll shrink
  window.addEventListener('scroll', () => {
    document.querySelector('.navbar').style.padding = window.scrollY > 50 ? '6px 0' : '12px 0';
  });

  // Active nav link on scroll
  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    let cur = '';
    sections.forEach(s => { if (window.scrollY >= s.offsetTop - 80) cur = s.id; });
    document.querySelectorAll('.nav-link').forEach(l => {
      l.classList.toggle('active', l.getAttribute('href') === '#' + cur);
    });
  });