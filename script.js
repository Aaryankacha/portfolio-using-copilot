// Minimal JavaScript (no external libraries)

// TODO: Attach form submission handler if backend is added
const form = document.querySelector('.contact-form');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Thanks! This is a placeholder form.');
  });
}