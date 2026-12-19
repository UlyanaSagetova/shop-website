// product.js — JS карточки товара. Автор: Алина

document.addEventListener('DOMContentLoaded', () => {
  console.log('Страница товара загружена');

  const thumbnails = document.querySelectorAll('.thumbnail');
  const mainImage = document.querySelector('.product-main-image');

  thumbnails.forEach(thumb => {
    thumb.addEventListener('click', () => {
      thumbnails.forEach(t => t.classList.remove('active'));
      thumb.classList.add('active');
      if (mainImage) {
        mainImage.innerHTML = thumb.innerHTML;
      }
    });
  });

  const cartBtn = document.querySelector('.btn-cart');
  if (cartBtn) {
    cartBtn.addEventListener('click', () => {
      const originalText = cartBtn.textContent;
      cartBtn.textContent = '✓ Добавлено';
      cartBtn.style.background = 'var(--green)';
      setTimeout(() => {
        cartBtn.textContent = originalText;
        cartBtn.style.background = '';
      }, 1500);
    });
  }

  const favBtn = document.querySelector('.btn-favorite');
  if (favBtn) {
    favBtn.addEventListener('click', () => {
      favBtn.classList.toggle('active');
      if (favBtn.classList.contains('active')) {
        favBtn.textContent = '♥ В избранном';
        favBtn.style.background = 'var(--red)';
        favBtn.style.color = 'var(--cream)';
      } else {
        favBtn.textContent = '♥ В избранное';
        favBtn.style.background = '';
        favBtn.style.color = '';
      }
    });
  }
});