// Menu mobile
const toggle = document.getElementById('navToggle');
const links = document.getElementById('navLinks');

if (toggle && links) {
  toggle.addEventListener('click', () => {
    links.classList.toggle('open');
  });
  // Fecha o menu ao clicar num link
  links.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => links.classList.remove('open'));
  });
}

// Seleção do método Pix (feedback visual)
const pix = document.querySelector('.pix-option');
if (pix) {
  pix.addEventListener('click', () => {
    pix.classList.add('selected');
  });
}
