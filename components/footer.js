/**
 * <site-footer variant="marketing"></site-footer>
 * Renders the shared LogiSpeed footer in light DOM. The optional
 * "variant" attribute swaps the tagline copy for a given page family.
 */
class SiteFooter extends HTMLElement {
  connectedCallback() {
    const year = new Date().getFullYear();
    const variant = this.getAttribute('variant') || 'default';

    const taglines = {
      default:
        'Engineering the future of high-velocity physical asset transfer.',
      shipping:
        'Pioneering precision logistics with a commitment to high-velocity delivery across global networks.',
      pricing:
        'Delivering reliability, speed, and precision across the globe. Your trusted partner in modern logistics.',
      services:
        'Whether it\'s a single parcel or a full pallet crossing borders, LogiSpeed runs the infrastructure underneath. Pick the service built for your cargo.', 
      support:
        'Our support team covers every tier, every timezone.',   
    };

    this.innerHTML = `
      <footer class="ls-footer">
        <div class="ls-footer__grid">
          <div class="ls-footer__col ls-footer__brand-col">
            <div class="ls-footer__brand">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M1 3h15v13H1z"></path>
                <path d="M16 8h4l3 3v5h-7V8z"></path>
                <circle cx="5.5" cy="18.5" r="2.5"></circle>
                <circle cx="18.5" cy="18.5" r="2.5"></circle>
              </svg>
              LogiSpeed
            </div>
            <p class="ls-footer__tagline">${taglines[variant] || taglines.default}</p>
            <div class="ls-footer__social">
              <a href="#" aria-label="Share">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><line x1="8.6" y1="13.5" x2="15.4" y2="17.5"></line><line x1="15.4" y1="6.5" x2="8.6" y2="10.5"></line></svg>
              </a>
              <a href="#" aria-label="Email">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"></rect><path d="M2 6l10 7 10-7"></path></svg>
              </a>
            </div>
          </div>

          <div class="ls-footer__col">
            <h4>Solutions</h4>
            <ul>
              <li><a href="index.html#tracking">Global Tracking</a></li>
              <li><a href="pricing.html">Express Shipping</a></li>
              <li><a href="pricing.html">Freight Solutions</a></li>
            </ul>
          </div>

          <div class="ls-footer__col">
            <h4>Company</h4>
            <ul>
              <li><a href="#">About Us</a></li>
              <li><a href="#">Careers</a></li>
              <li><a href="#">Press</a></li>
            </ul>
          </div>

          <div class="ls-footer__col">
            <h4>Legal</h4>
            <ul>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms of Service</a></li>
            </ul>
          </div>
        </div>

        <div class="ls-footer__bottom">
          <p>&copy; ${year} LogiSpeed Logistics. All rights reserved.</p>
          <span class="ls-footer__status"><span class="dot"></span> Systems Operational</span>
        </div>
      </footer>
    `;
  }
}

customElements.define('site-footer', SiteFooter);
