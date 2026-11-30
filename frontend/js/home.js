/* ==========================================================================
   Roomify – Home Page Dynamic Sections
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const store = RoomifyStore.getStore();

  // 1. Featured Designs (first 3 featured)
  const featuredEl = document.getElementById('featuredDesignsGrid');
  if (featuredEl) {
    const featured = store.designs.filter(d => d.featured).slice(0, 3);
    featuredEl.innerHTML = featured.map(d => `
      <div class="col-md-6 col-lg-4 reveal">
        <div class="luxury-card h-100 d-flex flex-column">
          <div class="card-img-wrap" style="height: 270px;">
            <img src="${RoomifyApp.escapeHtml(d.image)}" alt="${RoomifyApp.escapeHtml(d.title)}" loading="lazy">
            <span class="card-badge-float">${RoomifyApp.escapeHtml(d.category)}</span>
          </div>
          <div class="p-4 d-flex flex-column flex-grow-1">
            <div class="d-flex justify-content-between align-items-center small text-muted mb-2">
              <span><i class="bi bi-door-open me-1"></i>${RoomifyApp.escapeHtml(d.room)}</span>
              <span>${RoomifyApp.escapeHtml(d.area)}</span>
            </div>
            <h4 class="mb-2">${RoomifyApp.escapeHtml(d.title)}</h4>
            <p class="small text-muted flex-grow-1 mb-3">${RoomifyApp.escapeHtml(d.description)}</p>
            <div class="d-flex justify-content-between align-items-center pt-3 border-top" style="border-color: var(--border-subtle) !important;">
              <div>
                <div class="small text-muted">Curated Budget</div>
                <div class="fw-bold">${RoomifyApp.formatCurrency(d.budget)}</div>
              </div>
              <a href="studio.html?preset=${encodeURIComponent(d.id)}" class="btn btn-sm btn-luxury-dark px-3 py-2">
                Customize <i class="bi bi-sliders ms-1"></i>
              </a>
            </div>
          </div>
        </div>
      </div>
    `).join('');
  }

  // 2. Room Categories (all 6)
  const roomsEl = document.getElementById('homeRoomsGrid');
  if (roomsEl) {
    roomsEl.innerHTML = store.roomCategories.map(r => `
      <div class="col-md-6 col-lg-4 reveal">
        <a href="studio.html?room=${encodeURIComponent(r.id)}" class="room-overlay-card">
          <img src="${RoomifyApp.escapeHtml(r.image)}" alt="${RoomifyApp.escapeHtml(r.name)}" loading="lazy">
          <div class="room-overlay-scrim">
            <span class="small text-uppercase mb-1" style="letter-spacing: 0.16em; color: var(--accent-gold);">${r.designCount} Curated Styles</span>
            <h4>${RoomifyApp.escapeHtml(r.name)}</h4>
            <p class="small mb-2" style="color: rgba(255,255,255,0.8);">${RoomifyApp.escapeHtml(r.subtitle)}</p>
            <span class="small fw-semibold text-white">Launch in Studio <i class="bi bi-arrow-right ms-1"></i></span>
          </div>
        </a>
      </div>
    `).join('');
  }

  // 3. Popular Furniture Collections (first 4 diverse items)
  const furnEl = document.getElementById('homeFurnitureGrid');
  if (furnEl) {
    const picks = [
      store.furniture.find(f => f.category === 'Sofas'),
      store.furniture.find(f => f.category === 'Beds'),
      store.furniture.find(f => f.category === 'Tables'),
      store.furniture.find(f => f.category === 'Chairs')
    ].filter(Boolean);

    furnEl.innerHTML = picks.map(f => `
      <div class="col-sm-6 col-lg-3 reveal">
        <div class="luxury-card h-100 d-flex flex-column">
          <div class="card-img-wrap" style="height: 220px;">
            <img src="${RoomifyApp.escapeHtml(f.image)}" alt="${RoomifyApp.escapeHtml(f.name)}" loading="lazy">
            <span class="card-badge-float">${RoomifyApp.escapeHtml(f.category)}</span>
          </div>
          <div class="p-3 p-md-4 d-flex flex-column flex-grow-1">
            <h5 class="mb-1">${RoomifyApp.escapeHtml(f.name)}</h5>
            <p class="small text-muted mb-3 flex-grow-1">${RoomifyApp.escapeHtml(f.material)}</p>
            <div class="d-flex justify-content-between align-items-center">
              <span class="fw-bold" style="color: var(--accent-espresso);">${RoomifyApp.formatCurrency(f.price)}</span>
              <a href="studio.html?addFurniture=${encodeURIComponent(f.id)}" class="btn btn-sm btn-luxury-outline py-1 px-3">Try in Room</a>
            </div>
          </div>
        </div>
      </div>
    `).join('');
  }

  // 4. Testimonials
  const testEl = document.getElementById('homeTestimonialsGrid');
  if (testEl) {
    testEl.innerHTML = store.testimonials.map(t => `
      <div class="col-md-4">
        <div class="testimonial-card d-flex flex-column justify-content-between">
          <div>
            <div class="testimonial-stars">
              <i class="bi bi-star-fill"></i>
              <i class="bi bi-star-fill"></i>
              <i class="bi bi-star-fill"></i>
              <i class="bi bi-star-fill"></i>
              <i class="bi bi-star-fill"></i>
            </div>
            <p class="mb-4" style="color: var(--text-charcoal);">"${RoomifyApp.escapeHtml(t.quote)}"</p>
          </div>
          <div class="d-flex align-items-center gap-3 pt-3 border-top" style="border-color: var(--border-subtle) !important;">
            <img src="${RoomifyApp.escapeHtml(t.avatar)}" alt="${RoomifyApp.escapeHtml(t.name)}" class="rounded-circle object-fit-cover" width="46" height="46">
            <div>
              <div class="fw-semibold small">${RoomifyApp.escapeHtml(t.name)}</div>
              <div class="text-muted" style="font-size: 0.78rem;">${RoomifyApp.escapeHtml(t.role)}</div>
            </div>
          </div>
        </div>
      </div>
    `).join('');
  }

  // Re-run reveal observer for newly injected elements
  RoomifyApp.initRevealObserver();
});
