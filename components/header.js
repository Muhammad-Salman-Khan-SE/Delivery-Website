/**
 * <site-header active="pricing"></site-header>
 * Renders the shared LogiSpeed header in light DOM so the page-level
 * header.css stylesheet applies directly. The "active" attribute
 * highlights the matching nav link.
 */
class SiteHeader extends HTMLElement {
  connectedCallback() {
    const active = (this.getAttribute('active') || '');
    const link = (href, label, key) =>
      `<a href="${href}" ${active === key ? 'class="is-active" aria-current="page"' : ''}>${label}</a>`;

    this.innerHTML = `
      <header class="ls-header">
        <div class="ls-header__bar">
          <a href="index.html" class="ls-header__brand">

          <!-- Truck Icon -->
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M1 3h15v13H1z"></path>
              <path d="M16 8h4l3 3v5h-7V8z"></path>
              <circle cx="5.5" cy="18.5" r="2.5"></circle>
              <circle cx="18.5" cy="18.5" r="2.5"></circle>
            </svg>
            <span class="ls-header__brand-text">LogiSpeed</span>
          </a>

          <button class="ls-header__toggle" type="button" aria-label="Toggle navigation" aria-expanded="false">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          </button>

          <nav class="ls-header__nav" aria-label="Primary">
            ${link('index.html', 'Home', 'Home')}
            ${link('pricing.html', 'Pricing', 'Pricing')}
            ${link('services.html', 'Services', 'Services')}
            ${link('support.html', 'Support', 'Support')}
            <a href="ship.html" class="ls-header__cta" style="display:none" data-mobile-cta>Ship Now</a>
          </nav>

          <div class="ls-header__actions">
            <a href="ship.html" class="ls-header__cta">Ship Now</a>
          </div>
        </div>
        <div class="ls-header__scrim" data-scrim></div>
      </header>
    `;

    const headerEl = this.querySelector('.ls-header');
    const toggle = this.querySelector('.ls-header__toggle');
    const scrim = this.querySelector('[data-scrim]');
    const navLinks = this.querySelectorAll('.ls-header__nav a');

    const closeMenu = () => {
      headerEl.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    };
    const openMenu = () => {
      headerEl.classList.add('is-open');
      toggle.setAttribute('aria-expanded', 'true');
    };

    toggle.addEventListener('click', () => {
      headerEl.classList.contains('is-open') ? closeMenu() : openMenu();
    });
    scrim.addEventListener('click', closeMenu);
    navLinks.forEach((a) => a.addEventListener('click', closeMenu));
    window.addEventListener('resize', () => {
      if (window.innerWidth > 860) closeMenu();
    });
  }
}

customElements.define('site-header', SiteHeader);
