/**
 * Shipment booking form: keeps the summary sidebar in sync with the
 * selected service tier, styles the active radio card, and validates
 * required fields before "Continue to Payment".
 */
(function () {
  const form = document.getElementById('ship-form');
  const serviceOptions = document.querySelectorAll('.service-option');
  const errorBox = document.getElementById('form-error');

  const els = {
    base: document.getElementById('sum-base'),
    fuel: document.getElementById('sum-fuel'),
    insurance: document.getElementById('sum-insurance'),
    total: document.getElementById('sum-total'),
  };

  const money = (n) => `$${n.toFixed(2)}`;

  function currentBaseRate() {
    const checked = form.querySelector('input[name="service"]:checked');
    return checked ? parseFloat(checked.value) : 8;
  }

  function recalc() {
    const base = currentBaseRate();
    const fuel = +(base * 0.15625).toFixed(2); // mirrors the $8 -> $1.25 ratio in the design
    const weight = parseFloat(document.getElementById('pkg-weight').value) || 0;
    const insurance = weight > 20 ? Math.round(weight * 0.1 * 100) / 100 : 0;
    const total = base + fuel + insurance;

    els.base.textContent = money(base);
    els.fuel.textContent = money(fuel);
    els.insurance.textContent = money(insurance);
    els.total.textContent = money(total);
  }

  serviceOptions.forEach((option) => {
    const input = option.querySelector('input[type="radio"]');
    option.addEventListener('click', () => {
      serviceOptions.forEach((o) => o.classList.remove('is-selected'));
      option.classList.add('is-selected');
      input.checked = true;
      recalc();
    });
    option.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        option.click();
      }
    });
  });

  document.getElementById('pkg-weight').addEventListener('input', recalc);

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    errorBox.textContent = '';

    const required = form.querySelectorAll('input[required]');
    let firstInvalid = null;

    required.forEach((input) => {
      if (!input.value.trim()) {
        input.style.borderColor = 'var(--danger-500)';
        if (!firstInvalid) firstInvalid = input;
      } else {
        input.style.borderColor = '';
      }
    });

    if (firstInvalid) {
      errorBox.textContent = 'Please fill in all required sender and recipient fields.';
      firstInvalid.focus();
      return;
    }

    errorBox.style.color = 'var(--success-500)';
    errorBox.textContent = 'Shipment details saved. Payment step is not part of this demo.';
  });

  recalc();
})();
