/**
 * Landing page behavior: the hero tracking form validates input and
 * routes the user to the shipment flow, since this demo has no live
 * tracking backend.
 */
(function () {
  const form = document.getElementById('tracker-form');
  const input = document.getElementById('tracking-input');
  const msg = document.getElementById('tracker-msg');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const value = input.value.trim();

    msg.classList.remove('is-error', 'is-success');

    if (!value) {
      msg.textContent = 'Enter a tracking or reference number to continue.';
      msg.classList.add('is-error');
      input.focus();
      return;
    }

    msg.textContent = `Looking up shipment "${value}"…`;
    msg.classList.add('is-success');

    setTimeout(() => {
      msg.textContent = `No live tracking backend in this demo — reference "${value}" was received.`;
    }, 900);
  });
})();
