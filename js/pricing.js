/**
 * Pricing page behavior: the "Get a Quote" CTA has no backend in this
 * demo, so it gives the user clear inline feedback instead of doing
 * nothing on click.
 */
(function () {
  const btn = document.getElementById('quote-btn');
  const msg = document.getElementById('quote-msg');
  if (!btn) return;

  btn.addEventListener('click', () => {
    msg.textContent = 'Thanks! A LogiSpeed enterprise specialist will reach out within one business day.';
    btn.disabled = true;
    btn.style.opacity = '0.7';
    btn.style.cursor = 'default';
  });
})();
