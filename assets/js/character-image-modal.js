// character-image-modal.js

const modal = document.querySelector('.image-modal');
const modalImg = modal.querySelector('.image-modal__img');
const closeBtn = modal.querySelector('.image-modal__close');
const modalBg = modal.querySelector('.image-modal__bg');

/* =========================
   画像クリックでモーダル表示
========================= */
document.querySelectorAll('.js-image-modal').forEach(img => {
  img.addEventListener('click', () => {
    modalImg.src = img.src;
    modal.hidden = false;

    // モーダル表示中は背景スクロール禁止
    document.body.style.overflow = 'hidden';
  });
});

/* =========================
   閉じる処理（共通関数）
========================= */
function closeModal() {
  modal.hidden = true;
  modalImg.src = '';
  document.body.style.overflow = '';
}

/* =========================
   戻るボタン
========================= */
closeBtn.addEventListener('click', closeModal);

/* =========================
   背景クリック
========================= */
modalBg.addEventListener('click', closeModal);

/* =========================
   ESCキーで閉じる
========================= */
document.addEventListener('keydown', e => {
  if (!modal.hidden && e.key === 'Escape') {
    closeModal();
  }
});
