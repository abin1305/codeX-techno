const toggleBtn = document.getElementById('menu');
const mobileMenu = document.getElementById('mobile-view');

toggleBtn.addEventListener('click', () => {
  mobileMenu.classList.toggle('show');
  toggleBtn.textContent = mobileMenu.classList.contains('show') ? '✖' : '☰';
});
