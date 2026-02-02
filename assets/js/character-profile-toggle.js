document.querySelectorAll('.character-profile-toggle').forEach(wrapper => {
  const btn = wrapper.querySelector('button');
  const detail = wrapper.nextElementSibling;

  btn.addEventListener('click', () => {
    const isOpen = btn.classList.toggle('is-open');
    btn.setAttribute('aria-expanded', isOpen);
    detail.hidden = !isOpen;
  });
});