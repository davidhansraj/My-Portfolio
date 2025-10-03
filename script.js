document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.getElementById('menu-toggle');
  const nav = document.getElementById('nav');

  toggle.addEventListener('click', () => {
    nav.classList.toggle('open');
  });

  // Set current year in footer
  const year = document.getElementById('year');
  if(year) {
    year.textContent = new Date().getFullYear();
  }
});
