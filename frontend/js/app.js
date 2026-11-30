/* ==========================================================================
   Roomify – Shared Application UI, Navigation, Footer & Helpers
   ========================================================================== */

const RoomifyApp = {
  init() {
    this.renderNavbar();
    this.renderFooter();
    this.initScrollEffects();
    this.initRevealObserver();
  },

  getCurrentPage() {
    const path = window.location.pathname.split('/').pop() || 'index.html';
    return path.toLowerCase();
  },

  renderNavbar() {
    const navMount = document.getElementById('roomify-navbar-mount');
    if (!navMount) return;

    const page = this.getCurrentPage();
    const user = RoomifyStore.getCurrentUser();
    const savedCount = user ? RoomifyStore.getUserDesigns(user.id).length : 0;

    const navLinks = [
      { href: 'index.html', label: 'Home' },
      { href: 'explore.html', label: 'Explore Designs' },
      { href: 'rooms.html', label: 'Rooms' },
      { href: 'studio.html', label: 'Design Studio' },
      { href: 'my-designs.html', label: 'My Designs', badge: savedCount > 0 ? savedCount : null },
    ];

    const linksHtml = navLinks.map(link => {
      const isActive = page === link.href || (page === '' && link.href === 'index.html');
      const badgeHtml = link.badge
        ? `<span class="badge rounded-pill ms-1" style="background: var(--accent-bronze); font-size:0.68rem;">${link.badge}</span>`
        : '';
      return `
        <li class="nav-item">
          <a class="nav-link ${isActive ? 'active' : ''}" href="${link.href}">${link.label}${badgeHtml}</a>
        </li>
      `;
    }).join('');

    let authHtml = '';
    if (user) {
      const adminLink = user.role === 'admin'
        ? `<li><a class="dropdown-item py-2" href="admin.html"><i class="bi bi-speedometer2 me-2"></i>Admin Dashboard</a></li>`
        : `<li><a class="dropdown-item py-2" href="admin.html"><i class="bi bi-shield-lock me-2"></i>Admin Portal</a></li>`;

      authHtml = `
        <div class="dropdown">
          <button class="btn btn-sm d-flex align-items-center gap-2 rounded-pill px-2 py-1 border"
                  style="background: var(--bg-white); border-color: var(--border-strong) !important;"
                  type="button" data-bs-toggle="dropdown" aria-expanded="false">
            <img src="${this.escapeHtml(user.avatar)}" alt="${this.escapeHtml(user.name)}" class="nav-avatar">
            <span class="fw-medium small d-none d-sm-inline pe-1">${this.escapeHtml(user.name.split(' ')[0])}</span>
            <i class="bi bi-chevron-down small text-muted pe-1"></i>
          </button>
          <ul class="dropdown-menu dropdown-menu-end shadow-lg border-0 rounded-4 p-2 mt-2" style="min-width: 220px;">
            <li class="px-3 py-2 border-bottom mb-1">
              <div class="fw-semibold small">${this.escapeHtml(user.name)}</div>
              <div class="text-muted" style="font-size:0.75rem;">${this.escapeHtml(user.email)}</div>
            </li>
            <li><a class="dropdown-item rounded-3 py-2" href="profile.html"><i class="bi bi-person me-2"></i>My Profile</a></li>
            <li><a class="dropdown-item rounded-3 py-2" href="my-designs.html"><i class="bi bi-collection me-2"></i>My Saved Designs</a></li>
            <li><a class="dropdown-item rounded-3 py-2" href="studio.html"><i class="bi bi-sliders me-2"></i>Open Studio</a></li>
            ${adminLink}
            <li><hr class="dropdown-divider my-1"></li>
            <li><button class="dropdown-item rounded-3 py-2 text-danger" id="navLogoutBtn"><i class="bi bi-box-arrow-right me-2"></i>Sign Out</button></li>
          </ul>
        </div>
      `;
    } else {
      authHtml = `
        <div class="d-flex align-items-center gap-2">
          <a href="login.html" class="btn btn-sm btn-luxury-outline px-3 py-2">Sign In</a>
          <a href="studio.html" class="btn btn-sm btn-luxury-dark px-3 py-2">Start Designing</a>
        </div>
      `;
    }

    navMount.innerHTML = `
      <nav class="navbar navbar-expand-lg roomify-navbar sticky-top" id="mainNavbar">
        <div class="container">
          <a class="brand-logo" href="index.html">
            <span class="brand-mark">R</span>
            <span class="brand-text">
              <span class="brand-name">Roomify</span>
              <span class="brand-sub">Atelier &amp; Studio</span>
            </span>
          </a>

          <button class="navbar-toggler border-0 shadow-none" type="button" data-bs-toggle="collapse" data-bs-target="#roomifyNavMenu" aria-controls="roomifyNavMenu" aria-expanded="false" aria-label="Toggle navigation">
            <i class="bi bi-list fs-2"></i>
          </button>

          <div class="collapse navbar-collapse" id="roomifyNavMenu">
            <ul class="navbar-nav mx-auto mb-2 mb-lg-0 align-items-lg-center">
              ${linksHtml}
            </ul>
            <div class="d-flex align-items-center gap-2 mt-3 mt-lg-0">
              ${authHtml}
            </div>
          </div>
        </div>
      </nav>
    `;

    const logoutBtn = document.getElementById('navLogoutBtn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', () => {
        RoomifyStore.logout();
        this.showToast('Signed out gracefully. Come back soon!', 'info');
        setTimeout(() => {
          window.location.href = 'index.html';
        }, 650);
      });
    }
  },

  renderFooter() {
    const footerMount = document.getElementById('roomify-footer-mount');
    if (!footerMount) return;

    footerMount.innerHTML = `
      <footer class="roomify-footer">
        <div class="container">
          <div class="row g-5 pb-5 border-bottom" style="border-color: rgba(255,255,255,0.1) !important;">
            <div class="col-lg-4">
              <a class="brand-logo mb-3" href="index.html">
                <span class="brand-mark" style="background: var(--accent-bronze); color: #fff;">R</span>
                <span class="brand-text">
                  <span class="brand-name text-white">Roomify</span>
                  <span class="brand-sub" style="color: var(--accent-gold);">Smart Interior Designer</span>
                </span>
              </a>
              <p class="small mb-4" style="color: rgba(250,247,242,0.68); max-width: 330px;">
                Curated architectural finishes, bespoke furniture curation, and real-time interactive room styling crafted for modern living.
              </p>
              <div class="d-flex gap-2">
                <a href="https://instagram.com" target="_blank" rel="noopener" class="social-btn" aria-label="Instagram"><i class="bi bi-instagram"></i></a>
                <a href="https://pinterest.com" target="_blank" rel="noopener" class="social-btn" aria-label="Pinterest"><i class="bi bi-pinterest"></i></a>
                <a href="https://linkedin.com" target="_blank" rel="noopener" class="social-btn" aria-label="LinkedIn"><i class="bi bi-linkedin"></i></a>
                <a href="https://youtube.com" target="_blank" rel="noopener" class="social-btn" aria-label="YouTube"><i class="bi bi-youtube"></i></a>
              </div>
            </div>

            <div class="col-6 col-lg-2">
              <h6 class="text-white fw-semibold mb-3 text-uppercase" style="font-size:0.76rem; letter-spacing:0.14em;">Platform</h6>
              <a href="index.html" class="footer-link">Home</a>
              <a href="explore.html" class="footer-link">Explore Designs</a>
              <a href="rooms.html" class="footer-link">Room Selection</a>
              <a href="studio.html" class="footer-link">Design Studio</a>
            </div>

            <div class="col-6 col-lg-2">
              <h6 class="text-white fw-semibold mb-3 text-uppercase" style="font-size:0.76rem; letter-spacing:0.14em;">Workspace</h6>
              <a href="my-designs.html" class="footer-link">My Designs</a>
              <a href="profile.html" class="footer-link">User Profile</a>
              <a href="login.html" class="footer-link">Client Sign In</a>
              <a href="admin.html" class="footer-link">Admin Dashboard</a>
            </div>

            <div class="col-lg-4">
              <h6 class="text-white fw-semibold mb-3 text-uppercase" style="font-size:0.76rem; letter-spacing:0.14em;">Request a Design Consultation</h6>
              <p class="small mb-3" style="color: rgba(250,247,242,0.65);">
                Have a bespoke space in mind? Send a quick enquiry to our lead interior stylists.
              </p>
              <form id="footerEnquiryForm" class="d-flex flex-column gap-2" novalidate>
                <div class="row g-2">
                  <div class="col-6">
                    <input type="text" id="enqName" class="form-control form-control-sm bg-dark text-white border-secondary" placeholder="Your name" required>
                  </div>
                  <div class="col-6">
                    <input type="email" id="enqEmail" class="form-control form-control-sm bg-dark text-white border-secondary" placeholder="Email address" required>
                  </div>
                </div>
                <div class="input-group input-group-sm">
                  <input type="text" id="enqMessage" class="form-control bg-dark text-white border-secondary" placeholder="Room & style goals (e.g. Living Room)" required>
                  <button class="btn px-3 fw-semibold" style="background: var(--accent-bronze); color:#fff;" type="submit">Send</button>
                </div>
              </form>
            </div>
          </div>

          <div class="d-flex flex-column flex-md-row justify-content-between align-items-center pt-4 gap-2 small" style="color: rgba(250,247,242,0.52);">
            <span>&copy; ${new Date().getFullYear()} Roomify Atelier Inc. All rights reserved.</span>
            <span>Crafted with architectural precision &middot; Beige, Cream &amp; Obsidian Edition</span>
          </div>
        </div>
      </footer>
    `;

    const enquiryForm = document.getElementById('footerEnquiryForm');
    if (enquiryForm) {
      enquiryForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('enqName').value.trim();
        const email = document.getElementById('enqEmail').value.trim();
        const message = document.getElementById('enqMessage').value.trim();

        if (!name || !email || !email.includes('@') || !message) {
          this.showToast('Please enter your name, a valid email, and enquiry details.', 'warning');
          return;
        }
        RoomifyStore.addEnquiry({ name, email, message, subject: 'Consultation Request' });
        enquiryForm.reset();
        this.showToast('Enquiry sent! Our design team will respond within 24 hours.', 'success');
      });
    }
  },

  initScrollEffects() {
    const nav = document.getElementById('mainNavbar');
    if (!nav) return;
    window.addEventListener('scroll', () => {
      if (window.scrollY > 30) {
        nav.classList.add('scrolled');
      } else {
        nav.classList.remove('scrolled');
      }
    }, { passive: true });
  },

  initRevealObserver() {
    const items = document.querySelectorAll('.reveal');
    if (!items.length) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    items.forEach(el => observer.observe(el));
  },

  showToast(message, type = 'success') {
    let container = document.getElementById('roomifyToastContainer');
    if (!container) {
      container = document.createElement('div');
      container.id = 'roomifyToastContainer';
      container.className = 'roomify-toast-container';
      document.body.appendChild(container);
    }

    const iconMap = {
      success: 'bi-check-circle-fill text-success',
      warning: 'bi-exclamation-triangle-fill text-warning',
      danger: 'bi-x-circle-fill text-danger',
      info: 'bi-stars text-info',
    };

    const toast = document.createElement('div');
    toast.className = 'roomify-toast';
    toast.innerHTML = `
      <i class="bi ${iconMap[type] || iconMap.info} fs-5"></i>
      <div class="small fw-medium flex-grow-1">${this.escapeHtml(message)}</div>
    `;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      toast.style.transition = 'all 0.25s ease';
      setTimeout(() => toast.remove(), 260);
    }, 3400);
  },

  formatCurrency(num) {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(num || 0);
  },

  escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }
};

document.addEventListener('DOMContentLoaded', () => {
  RoomifyApp.init();
});
