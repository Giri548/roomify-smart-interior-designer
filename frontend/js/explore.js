/* ==========================================================================
   Roomify – Explore Designs Filtering, Search & Quick View
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const store = RoomifyStore.getStore();
  let activeStyle = 'All';
  let activeRoom = 'All';
  let searchQuery = '';
  let sortMode = 'featured';

  const grid = document.getElementById('exploreDesignsGrid');
  const countEl = document.getElementById('exploreResultCount');
  const searchInput = document.getElementById('exploreSearchInput');
  const roomSelect = document.getElementById('roomFilterSelect');
  const sortSelect = document.getElementById('sortFilterSelect');
  const resetBtn = document.getElementById('resetExploreFiltersBtn');
  const detailModalEl = document.getElementById('designDetailModal');
  const detailModal = detailModalEl ? new bootstrap.Modal(detailModalEl) : null;

  // Check URL parameters for deep linking
  const params = new URLSearchParams(window.location.search);
  if (params.get('style')) activeStyle = params.get('style');
  if (params.get('room')) {
    activeRoom = params.get('room');
    if (roomSelect) roomSelect.value = activeRoom;
  }

  function updateStyleButtons() {
    document.querySelectorAll('#styleFilterBar .filter-pill').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.style === activeStyle);
    });
  }

  function renderDesigns() {
    const freshStore = RoomifyStore.getStore();
    let list = [...freshStore.designs];

    if (activeStyle !== 'All') {
      list = list.filter(d => d.category.toLowerCase() === activeStyle.toLowerCase());
    }
    if (activeRoom !== 'All') {
      list = list.filter(d => d.room.toLowerCase() === activeRoom.toLowerCase());
    }
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      list = list.filter(d =>
        d.title.toLowerCase().includes(q) ||
        d.category.toLowerCase().includes(q) ||
        d.room.toLowerCase().includes(q) ||
        d.designer.toLowerCase().includes(q) ||
        d.description.toLowerCase().includes(q)
      );
    }

    if (sortMode === 'budget-asc') list.sort((a, b) => a.budget - b.budget);
    else if (sortMode === 'budget-desc') list.sort((a, b) => b.budget - a.budget);
    else list.sort((a, b) => Number(b.featured) - Number(a.featured));

    const hasFilters = activeStyle !== 'All' || activeRoom !== 'All' || searchQuery !== '';
    if (resetBtn) resetBtn.classList.toggle('d-none', !hasFilters);

    if (countEl) {
      countEl.textContent = `Showing ${list.length} curated ${list.length === 1 ? 'design' : 'designs'}`;
    }

    if (!list.length) {
      grid.innerHTML = `
        <div class="col-12">
          <div class="luxury-card p-5 text-center">
            <i class="bi bi-search fs-1 text-muted mb-3 d-block"></i>
            <h4>No matching designs found</h4>
            <p class="text-muted mb-3">Try clearing one of your active filters or search for a different aesthetic.</p>
            <button class="btn btn-luxury-dark" id="emptyResetBtn">Reset All Filters</button>
          </div>
        </div>
      `;
      document.getElementById('emptyResetBtn')?.addEventListener('click', resetAllFilters);
      return;
    }

    grid.innerHTML = list.map(d => `
      <div class="col-md-6 col-lg-4">
        <div class="luxury-card h-100 d-flex flex-column">
          <div class="card-img-wrap" style="height: 260px;">
            <img src="${RoomifyApp.escapeHtml(d.image)}" alt="${RoomifyApp.escapeHtml(d.title)}" loading="lazy">
            <span class="card-badge-float">${RoomifyApp.escapeHtml(d.category)}</span>
            <button class="card-action-float" data-view-design="${d.id}" title="View Design Details">
              <i class="bi bi-eye"></i>
            </button>
          </div>
          <div class="p-4 d-flex flex-column flex-grow-1">
            <div class="d-flex justify-content-between align-items-center small text-muted mb-1">
              <span>${RoomifyApp.escapeHtml(d.room)}</span>
              <span>By ${RoomifyApp.escapeHtml(d.designer)}</span>
            </div>
            <h4 class="mb-2">${RoomifyApp.escapeHtml(d.title)}</h4>
            <p class="small text-muted flex-grow-1 mb-3">${RoomifyApp.escapeHtml(d.description)}</p>
            <div class="d-flex justify-content-between align-items-center pt-3 border-top" style="border-color: var(--border-subtle) !important;">
              <span class="fw-bold">${RoomifyApp.formatCurrency(d.budget)}</span>
              <div class="d-flex gap-2">
                <button class="btn btn-sm btn-luxury-outline px-3" data-view-design="${d.id}">View Design</button>
                <a href="studio.html?preset=${encodeURIComponent(d.id)}" class="btn btn-sm btn-luxury-dark px-3">Studio</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    `).join('');

    grid.querySelectorAll('[data-view-design]').forEach(btn => {
      btn.addEventListener('click', () => openDesignModal(btn.dataset.viewDesign));
    });
  }

  function openDesignModal(designId) {
    const freshStore = RoomifyStore.getStore();
    const d = freshStore.designs.find(x => x.id === designId);
    if (!d || !detailModal) return;

    const wall = freshStore.wallColors.find(w => w.id === d.wallColor);
    const floor = freshStore.flooringStyles.find(f => f.id === d.flooring);
    const light = freshStore.lightingStyles.find(l => l.id === d.lighting);

    document.getElementById('designDetailModalBody').innerHTML = `
      <div class="row g-0">
        <div class="col-lg-6">
          <img src="${RoomifyApp.escapeHtml(d.image)}" alt="${RoomifyApp.escapeHtml(d.title)}" class="w-100 h-100 object-fit-cover" style="min-height: 320px;">
        </div>
        <div class="col-lg-6 p-4 p-lg-5 d-flex flex-column justify-content-between">
          <div>
            <div class="d-flex justify-content-between align-items-start mb-2">
              <span class="eyebrow-tag">${RoomifyApp.escapeHtml(d.category)} · ${RoomifyApp.escapeHtml(d.room)}</span>
              <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <h3 class="mt-2 mb-2">${RoomifyApp.escapeHtml(d.title)}</h3>
            <p class="small text-muted mb-3">Lead Designer: <strong>${RoomifyApp.escapeHtml(d.designer)}</strong> · ${RoomifyApp.escapeHtml(d.area)}</p>
            <p class="mb-4">${RoomifyApp.escapeHtml(d.description)}</p>

            <div class="p-3 rounded-3 mb-4" style="background: var(--bg-beige);">
              <div class="small fw-semibold text-uppercase mb-2" style="letter-spacing:0.1em;">Specification Palette</div>
              <div class="d-flex flex-column gap-2 small">
                <div class="d-flex align-items-center justify-content-between">
                  <span>Wall Finish</span>
                  <span class="d-flex align-items-center gap-2 fw-medium">
                    <span class="rounded-circle border" style="width:14px;height:14px;display:inline-block;background:${wall?.hex || '#E8D8C3'};"></span>
                    ${RoomifyApp.escapeHtml(wall?.name || 'Sandstone Cream')}
                  </span>
                </div>
                <div class="d-flex align-items-center justify-content-between">
                  <span>Flooring</span>
                  <span class="fw-medium">${RoomifyApp.escapeHtml(floor?.name || 'White Oak')}</span>
                </div>
                <div class="d-flex align-items-center justify-content-between">
                  <span>Lighting Mood</span>
                  <span class="fw-medium">${RoomifyApp.escapeHtml(light?.name || 'Warm Chandelier')}</span>
                </div>
                <div class="d-flex align-items-center justify-content-between pt-2 border-top" style="border-color: var(--border-subtle) !important;">
                  <span>Estimated Package</span>
                  <span class="fw-bold fs-6">${RoomifyApp.formatCurrency(d.budget)}</span>
                </div>
              </div>
            </div>
          </div>

          <div class="d-flex flex-wrap gap-2">
            <a href="studio.html?preset=${encodeURIComponent(d.id)}" class="btn btn-luxury-dark flex-grow-1">
              <i class="bi bi-sliders me-1"></i> Customize in Studio
            </a>
            <button type="button" class="btn btn-luxury-outline" id="modalSaveBookmarkBtn">
              <i class="bi bi-bookmark-plus me-1"></i> Save Concept
            </button>
          </div>
        </div>
      </div>
    `;

    document.getElementById('modalSaveBookmarkBtn')?.addEventListener('click', () => {
      const user = RoomifyStore.getCurrentUser();
      const matchedRoom = freshStore.roomCategories.find(r => r.slug === d.room) || freshStore.roomCategories[0];
      RoomifyStore.saveCustomDesign({
        userId: user ? user.id : 'user-claire',
        name: d.title,
        roomId: matchedRoom.id,
        roomName: d.room,
        theme: d.category,
        wallColor: d.wallColor,
        flooring: d.flooring,
        lighting: d.lighting,
        furnitureIds: ['furn-sofa-1', 'furn-table-1'],
        notes: `Saved from Explore Lookbook (${d.designer}).`,
        previewImage: d.image,
        totalEstimate: d.budget
      });
      RoomifyApp.showToast('Design saved to My Designs!', 'success');
      RoomifyApp.renderNavbar();
    });

    detailModal.show();
  }

  function resetAllFilters() {
    activeStyle = 'All';
    activeRoom = 'All';
    searchQuery = '';
    sortMode = 'featured';
    if (searchInput) searchInput.value = '';
    if (roomSelect) roomSelect.value = 'All';
    if (sortSelect) sortSelect.value = 'featured';
    updateStyleButtons();
    renderDesigns();
  }

  document.querySelectorAll('#styleFilterBar .filter-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      activeStyle = btn.dataset.style;
      updateStyleButtons();
      renderDesigns();
    });
  });

  searchInput?.addEventListener('input', (e) => {
    searchQuery = e.target.value.trim();
    renderDesigns();
  });

  roomSelect?.addEventListener('change', (e) => {
    activeRoom = e.target.value;
    renderDesigns();
  });

  sortSelect?.addEventListener('change', (e) => {
    sortMode = e.target.value;
    renderDesigns();
  });

  resetBtn?.addEventListener('click', resetAllFilters);

  updateStyleButtons();
  renderDesigns();
});
