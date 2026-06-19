// Active nav link on scroll
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      navLinks.forEach(l => l.style.color = '');
      const active = document.querySelector(`.nav-links a[href="#${e.target.id}"]`);
      if (active) active.style.color = '#fff';
    }
  });
}, { threshold: 0.5 });

sections.forEach(s => sectionObserver.observe(s));

// Add-to-cart button feedback
document.querySelectorAll('.add-btn').forEach(btn => {
  btn.addEventListener('click', function () {
    const orig = this.textContent;
    this.textContent = '✓';
    this.style.background = '#22c55e';
    setTimeout(() => {
      this.textContent = orig;
      this.style.background = '';
    }, 1200);
  });
});

// Nav background on scroll
window.addEventListener('scroll', () => {
  document.querySelector('nav').style.background =
    window.scrollY > 60 ? 'rgba(10,10,10,.97)' : 'rgba(10,10,10,.85)';
});
