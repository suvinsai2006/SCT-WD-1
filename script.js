const nav = document.getElementById('nav');
const box = document.getElementById('box');

// Smoothly transition navbar background style on scroll
window.addEventListener('scroll', () => {
  window.scrollY > 50 ? nav.classList.add('scrolled') : nav.classList.remove('scrolled');
});

// Toggle responsive mobile overlay menu via toggle element
document.getElementById('bar').addEventListener('click', () => box.classList.toggle('open'));

// Auto close panel context mapping upon selecting navigation items
document.querySelectorAll('.item').forEach(el => el.addEventListener('click', () => box.classList.remove('open')));