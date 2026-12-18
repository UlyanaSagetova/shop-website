// home.js — JS главной страницы. Автор: Ульяна

document.addEventListener('DOMContentLoaded', () => {
  console.log('Главная страница загружена');

  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  const form = document.querySelector('.contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Спасибо! Мы свяжемся с вами в ближайшее время.');
      form.reset();
    });
  }
});