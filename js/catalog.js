// catalog.js — JS витрины: фильтры товаров. Автор: Марина

document.addEventListener('DOMContentLoaded', () => {
  console.log('Витрина загружена');

  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });
});