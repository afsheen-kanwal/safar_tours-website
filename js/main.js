/* local-images helper: "images/..." paths ko page ke hisaab se sahi prefix deta hai */
function safarImg(p) {
  if (typeof p !== 'string' || p.indexOf('images/') !== 0) return p;
  return (window.location.pathname.includes('/pages/') ? '../' : './') + p;
}


(function initThemeImmediately() {
  const savedTheme = localStorage.getItem('safar_theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);
})();

const SafarApp = (() => {
  const isSubPage = window.location.pathname.includes('/pages/');
  const rootPrefix = isSubPage ? '../' : './';
  const pagesPrefix = isSubPage ? './' : './pages/';

  const WHATSAPP_NUMBER = '923008245910';
  const WHATSAPP_TEXT = encodeURIComponent(
    'Assalam-o-Alaikum Safar Tours! I would like to inquire about a Northern Pakistan tour package.'
  );

  const FALLBACK_SVG =
    'data:image/svg+xml;utf8,' +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
        <defs>
          <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#2E7D32"/>
            <stop offset="100%" stop-color="#0288D1"/>
          </linearGradient>
        </defs>
        <rect width="800" height="500" fill="url(#g)"/>
        <polygon points="120,420 310,170 490,420" fill="rgba(255,255,255,0.22)"/>
        <polygon points="340,420 530,140 710,420" fill="rgba(255,255,255,0.32)"/>
        <circle cx="630" cy="110" r="36" fill="rgba(255,255,255,0.35)"/>
        <text x="50%" y="88%" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-size="24" font-weight="bold">Safar Tours • Northern Pakistan</text>
      </svg>`
    );

  function getActiveFileName() {
    const path = window.location.pathname;
    const file = path.substring(path.lastIndexOf('/') + 1);
    return file || 'index.html';
  }

  function getCurrentUser() {
    try {
      return JSON.parse(localStorage.getItem('safar_current_user'));
    } catch {
      return null;
    }
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&')
      .replace(/</g, '<')
      .replace(/>/g, '>')
      .replace(/"/g, '"')
      .replace(/'/g, '');
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme') || 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('safar_theme', next);

    const icon = document.getElementById('themeToggleIcon');
    if (icon) {
      icon.className = next === 'dark' ? 'bi bi-sun-fill' : 'bi bi-moon-stars-fill';
    }
  }

  function renderNavbar() {
    const mount = document.getElementById('navbar-placeholder');
    if (!mount) return;

    const activeFile = getActiveFileName();
    const user = getCurrentUser();

    const navItems = [
      { label: 'Home', href: `${rootPrefix}index.html`, file: 'index.html' },
      { label: 'Destinations', href: `${pagesPrefix}destinations.html`, file: 'destinations.html' },
      { label: 'Packages', href: `${pagesPrefix}packages.html`, file: 'packages.html' },
      { label: 'Hotels', href: `${pagesPrefix}hotels.html`, file: 'hotels.html' },
      { label: 'Gallery', href: `${pagesPrefix}gallery.html`, file: 'gallery.html' },
      { label: 'Reviews', href: `${pagesPrefix}reviews.html`, file: 'reviews.html' },
      { label: 'Blog', href: `${pagesPrefix}blog.html`, file: 'blog.html' },
      { label: 'About', href: `${pagesPrefix}about.html`, file: 'about.html' },
      { label: 'FAQ', href: `${pagesPrefix}faq.html`, file: 'faq.html' },
      { label: 'Contact', href: `${pagesPrefix}contact.html`, file: 'contact.html' }
    ];

    const linksHtml = navItems
      .map((item) => {
        const isActive =
          activeFile === item.file ||
          (item.file === 'destinations.html' && activeFile === 'destination-detail.html') ||
          (item.file === 'packages.html' && activeFile === 'package-detail.html');
        return `
          <li class="nav-item">
            <a class="nav-link ${isActive ? 'active' : ''}" href="${item.href}" ${
          isActive ? 'aria-current="page"' : ''
        }>${item.label}</a>
          </li>
        `;
      })
      .join('');

    const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
    const themeIcon = currentTheme === 'dark' ? 'bi-sun-fill' : 'bi-moon-stars-fill';

    const authButtonHtml = user
      ? `<a href="${pagesPrefix}auth.html" class="btn btn-sm btn-outline-brand d-flex align-items-center gap-1" title="Account Dashboard">
           <i class="bi bi-person-check-fill"></i>
           <span>${escapeHtml(user.name.split(' ')[0])}</span>
         </a>`
      : `<a href="${pagesPrefix}auth.html" class="btn btn-sm btn-outline-brand">
           <i class="bi bi-person-circle me-1"></i>Login
         </a>`;

    mount.innerHTML = `
      <nav class="navbar navbar-expand-xl sticky-top safar-navbar" aria-label="Main Navigation">
        <div class="container">
          <a class="navbar-brand" href="${rootPrefix}index.html">
            <i class="bi bi-compass-fill fs-3 text-brand-blue"></i>
            <span>Safar <span class="text-brand-blue">Tours</span></span>
          </a>

          <div class="d-flex align-items-center gap-2 order-xl-3">
            <button type="button" class="theme-toggle-btn" id="themeToggleBtn" aria-label="Toggle Light or Dark Mode" title="Switch Theme">
              <i class="bi ${themeIcon}" id="themeToggleIcon"></i>
            </button>
            ${authButtonHtml}
            <a href="${pagesPrefix}booking.html" class="btn btn-sm btn-brand d-none d-sm-inline-flex align-items-center gap-1">
              <i class="bi bi-calendar2-check"></i> Book Now
            </a>
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#safarNavMenu"
              aria-controls="safarNavMenu" aria-expanded="false" aria-label="Toggle navigation menu">
              <span class="navbar-toggler-icon"></span>
            </button>
          </div>

          <div class="collapse navbar-collapse order-xl-2" id="safarNavMenu">
            <ul class="navbar-nav mx-auto mb-2 mb-xl-0">
              ${linksHtml}
              <li class="nav-item d-sm-none mt-2">
                <a class="btn btn-brand w-100" href="${pagesPrefix}booking.html">Book a Tour</a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    `;

    document.getElementById('themeToggleBtn')?.addEventListener('click', toggleTheme);
  }

  function renderFooter() {
    const mount = document.getElementById('footer-placeholder');
    if (!mount) return;

    mount.innerHTML = `
      <footer class="safar-footer mt-5">
        <div class="container">
          <div class="row g-4 pb-4 border-bottom border-secondary">
            <div class="col-lg-4 col-md-6">
              <h5 class="text-white fw-bold d-flex align-items-center gap-2 mb-3">
                <i class="bi bi-compass-fill text-info"></i> Safar Tours
              </h5>
              <p class="small text-light opacity-75">
                Karachi-based Northern Pakistan tour operator crafting safe, comfortable, and memorable family, honeymoon, and group journeys across Gilgit-Baltistan, Swat, Kashmir, and Galiyat.
              </p>
              <div class="d-flex gap-3 mt-3">
                <a href="https://wa.me/${WHATSAPP_NUMBER}" target="_blank" rel="noopener" aria-label="WhatsApp"><i class="bi bi-whatsapp fs-5"></i></a>
                <a href="${pagesPrefix}contact.html" aria-label="Instagram"><i class="bi bi-instagram fs-5"></i></a>
                <a href="${pagesPrefix}contact.html" aria-label="Facebook"><i class="bi bi-facebook fs-5"></i></a>
                <a href="${pagesPrefix}contact.html" aria-label="YouTube"><i class="bi bi-youtube fs-5"></i></a>
              </div>
            </div>

            <div class="col-lg-2 col-md-6 col-6">
              <h6 class="text-white fw-semibold mb-3">Quick Links</h6>
              <ul class="list-unstyled small d-grid gap-2">
                <li><a href="${rootPrefix}index.html">Home</a></li>
                <li><a href="${pagesPrefix}packages.html">Tour Packages</a></li>
                <li><a href="${pagesPrefix}hotels.html">Partner Hotels</a></li>
                <li><a href="${pagesPrefix}booking.html">Book a Trip</a></li>
                <li><a href="${pagesPrefix}reviews.html">Traveler Reviews</a></li>
                <li><a href="${pagesPrefix}blog.html">Travel Tips Blog</a></li>
              </ul>
            </div>

            <div class="col-lg-3 col-md-6 col-6">
              <h6 class="text-white fw-semibold mb-3">Top Destinations</h6>
              <ul class="list-unstyled small d-grid gap-2">
                <li><a href="${pagesPrefix}destination-detail.html?dest=hunza">Hunza Valley & Attabad</a></li>
                <li><a href="${pagesPrefix}destination-detail.html?dest=skardu">Skardu & Deosai Plains</a></li>
                <li><a href="${pagesPrefix}destination-detail.html?dest=swat">Swat, Kalam & Malam Jabba</a></li>
                <li><a href="${pagesPrefix}destination-detail.html?dest=neelum-valley">Neelum Valley & Arang Kel</a></li>
                <li><a href="${pagesPrefix}destination-detail.html?dest=murree">Murree & Nathia Gali</a></li>
              </ul>
            </div>

            <div class="col-lg-3 col-md-6">
              <h6 class="text-white fw-semibold mb-3">Karachi Head Office</h6>
              <ul class="list-unstyled small d-grid gap-2 text-light opacity-75">
                <li><i class="bi bi-geo-alt-fill text-info me-2"></i>Suite 304, Emerald Tower, Block 5 Clifton, Karachi</li>
                <li><i class="bi bi-telephone-fill text-info me-2"></i>+92 21 3586 4410 / +92 300 8245910</li>
                <li><i class="bi bi-envelope-fill text-info me-2"></i>bookings@safartours.pk</li>
                <li><i class="bi bi-clock-fill text-info me-2"></i>Mon – Sat: 10:00 AM – 8:00 PM</li>
              </ul>
            </div>
          </div>

          <div class="d-flex flex-column flex-sm-row justify-content-between align-items-center pt-3 small opacity-75">
            <p class="mb-2 mb-sm-0">© ${new Date().getFullYear()} Safar Tours (Pvt.) Ltd. Karachi, Pakistan. All rights reserved.</p>
            <div class="d-flex gap-3">
              <a href="${pagesPrefix}faq.html">Cancellation Policy</a>
              <a href="${pagesPrefix}about.html">About Us</a>
              <a href="${pagesPrefix}contact.html">Support</a>
            </div>
          </div>
        </div>
      </footer>

      <a href="https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_TEXT}"
         class="floating-whatsapp"
         target="_blank"
         rel="noopener noreferrer"
         aria-label="Chat with Safar Tours on WhatsApp"
         title="Chat on WhatsApp">
        <i class="bi bi-whatsapp"></i>
      </a>

      <button type="button" class="back-to-top" id="backToTopBtn" aria-label="Scroll back to top" title="Back to Top">
        <i class="bi bi-arrow-up fs-5"></i>
      </button>
    `;

    const backBtn = document.getElementById('backToTopBtn');
    if (backBtn) {
      window.addEventListener('scroll', () => {
        backBtn.classList.toggle('show', window.scrollY > 320);
      });
      backBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  function formatPKR(amount) {
    return 'PKR ' + Number(amount).toLocaleString('en-PK');
  }

  function renderStars(rating) {
    const full = Math.floor(rating);
    const half = rating % 1 >= 0.5;
    let html = '';
    for (let i = 0; i < full; i++) html += '<i class="bi bi-star-fill text-warning"></i>';
    if (half) html += '<i class="bi bi-star-half text-warning"></i>';
    const empty = 5 - full - (half ? 1 : 0);
    for (let i = 0; i < empty; i++) html += '<i class="bi bi-star text-warning"></i>';
    return html;
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderNavbar();
    renderFooter();
  });

  return {
    rootPrefix,
    pagesPrefix,
    FALLBACK_SVG,
    formatPKR,
    escapeHtml,
    renderStars,
    getCurrentUser
  };
})();