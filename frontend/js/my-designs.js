/* ==========================================================================
   Roomify – My Designs Portfolio Management
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const grid = document.getElementById('myDesignsGrid');
  const countEl = document.getElementById('myDesignsCount');
  const searchInput = document.getElementById('myDesignsSearch');
  const detailModalEl = document.getElementById('savedDetailModal');
  const detailModal = detailModalEl ? new bootstrap.Modal(detailModalEl) : null;
  const deleteModalEl = document.getElementById('deleteConfirmModal');
  const deleteModal = deleteModalEl ? new bootstrap.Modal(deleteModalEl) : null;

  let pendingDeleteId = null;

  function renderDesigns() {
    const store = RoomifyStore.getStore();
    const user = RoomifyStore.getCurrentUser();
    const q = (searchInput?.value || '').trim().toLowerCase();

    // Show designs belonging to signed-in user, or all demo designs if browsing as guest
    let designs = user
      ? store.savedDesigns.filter(d => d.userId === user.id)
      : store.savedDesigns;

    if (q) {
      designs = designs.filter(d =>
        d.name.toLowerCase().includes(q) ||
        d.roomName.toLowerCase().includes(q) ||
        d.theme.toLowerCase().includes(q) ||
        (d.notes || '').toLowerCase().includes(q)
      );
    }

    countEl.textContent = `${designs.length} saved ${designs.length === 1 ? 'design' : 'designs'}`;

    if (!designs.length) {
      grid.innerHTML = `
        <div class="col-12">
          <div class="luxury-card p-5 text-center">
            <i class="bi bi-layers fs-1 text-muted mb-3 d-block"></i>
            <h4>No Saved Designs Yet</h4>
            <p class="text-muted mb-4">Launch our interactive studio to paint walls, select flooring, stage furniture, and save your room concept.</p>
            <a href="studio.html" class="btn btn-luxury-dark px-4">Open Design Studio</a>
          </div>
        </div>
      `;
      return;
    }

    grid.innerHTML = designs.map(d => {
      const wall = store.wallColors.find(w => w.id === d.wallColor);
      const floor = store.flooringStyles.find(f => f.id === d.flooring);
      const wallHex = d.customWallHex || wall?.hex || '#E8D8C3';

      return `
        <div class="col-md-6 col-lg-4">
          <div class="luxury-card h-100 d-flex flex-column">
            <div class="card-img-wrap" style="height: 240px;">
              <img src="${RoomifyApp.escapeHtml(d.previewImage)}" alt="${RoomifyApp.escapeHtml(d.name)}" loading="lazy">
              <span class="card-badge-float">${RoomifyApp.escapeHtml(d.theme)} · ${RoomifyApp.escapeHtml(d.roomName)}</span>
            </div>
            <div class="p-4 d-flex flex-column flex-grow-1">
              <div class="d-flex justify-content-between align-items-center small text-muted mb-2">
                <span class="d-inline-flex align-items-center gap-1">
                  <span class="rounded-circle border" style="width:12px;height:12px;display:inline-block;background:${wallHex};"></span>
                  ${RoomifyApp.escapeHtml(wall?.name || 'Custom Shade')}
                </span>
                <span>Updated ${RoomifyApp.escapeHtml(d.updatedAt)}</span>
              </div>
              <h4 class="mb-2">${RoomifyApp.escapeHtml(d.name)}</h4>
              <p class="small text-muted flex-grow-1 mb-3">${RoomifyApp.escapeHtml(d.notes || 'Custom Roomify studio styling concept.')}</p>
              <div class="small text-muted mb-3">
                <i class="bi bi-grid-3x3 me-1"></i>${RoomifyApp.escapeHtml(floor?.name || 'White Oak')} &middot;
                <strong>${(d.furnitureIds || []).length}</strong> items &middot;
                <strong>${RoomifyApp.formatCurrency(d.totalEstimate)}</strong>
              </div>
              <div class="d-flex gap-2 pt-3 border-top" style="border-color: var(--border-subtle) !important;">
                <button type="button" class="btn btn-sm btn-luxury-outline flex-grow-1" data-view-id="${d.id}">
                  <i class="bi bi-eye me-1"></i> Details
                </button>
                <a href="studio.html?designId=${encodeURIComponent(d.id)}" class="btn btn-sm btn-luxury-dark flex-grow-1">
                  <i class="bi bi-pencil-square me-1"></i> Edit
                </a>
                <button type="button" class="btn btn-sm btn-outline-danger rounded-pill px-3" data-delete-id="${d.id}" title="Delete Design">
                  <i class="bi bi-trash"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      `;
    }).join('');

    grid.querySelectorAll('[data-view-id]').forEach(btn => {
      btn.addEventListener('click', () => openDetails(btn.dataset.viewId));
    });

    grid.querySelectorAll('[data-delete-id]').forEach(btn => {
      btn.addEventListener('click', () => {
        pendingDeleteId = btn.dataset.deleteId;
        deleteModal?.show();
      });
    });
  }

  function openDetails(id) {
    const store = RoomifyStore.getStore();
    const d = store.savedDesigns.find(x => x.id === id);
    if (!d || !detailModal) return;

    const wall = store.wallColors.find(w => w.id === d.wallColor);
    const floor = store.flooringStyles.find(f => f.id === d.flooring);
    const light = store.lightingStyles.find(l => l.id === d.lighting);
    const wallHex = d.customWallHex || wall?.hex || '#E8D8C3';

    const items = (d.furnitureIds || [])
      .map(fid => store.furniture.find(f => f.id === fid))
      .filter(Boolean);

    document.getElementById('savedDetailBody').innerHTML = `
      <div class="row g-0">
        <div class="col-lg-5">
          <img src="${RoomifyApp.escapeHtml(d.previewImage)}" alt="${RoomifyApp.escapeHtml(d.name)}" class="w-100 h-100 object-fit-cover" style="min-height: 300px;">
        </div>
        <div class="col-lg-7 p-4 p-lg-5">
          <div class="d-flex justify-content-between align-items-start mb-2">
            <span class="eyebrow-tag">${RoomifyApp.escapeHtml(d.roomName)} · ${RoomifyApp.escapeHtml(d.theme)}</span>
            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <h3 class="mt-2 mb-1">${RoomifyApp.escapeHtml(d.name)}</h3>
          <p class="small text-muted mb-3">Saved on ${RoomifyApp.escapeHtml(d.updatedAt)}</p>
          <p class="small mb-4">${RoomifyApp.escapeHtml(d.notes || 'No styling notes added.')}</p>

          <div class="row g-2 small mb-4">
            <div class="col-4">
              <div class="p-2 rounded-3 bg-white border">
                <div class="text-muted" style="font-size:0.7rem;">Wall</div>
                <div class="fw-semibold d-flex align-items-center gap-1 mt-1">
                  <span class="rounded-circle border" style="width:12px;height:12px;display:inline-block;background:${wallHex};"></span>
                  <span class="text-truncate">${RoomifyApp.escapeHtml(wall?.name || wallHex)}</span>
                </div>
              </div>
            </div>
            <div class="col-4">
              <div class="p-2 rounded-3 bg-white border">
                <div class="text-muted" style="font-size:0.7rem;">Flooring</div>
                <div class="fw-semibold text-truncate mt-1">${RoomifyApp.escapeHtml(floor?.name || 'White Oak')}</div>
              </div>
            </div>
            <div class="col-4">
              <div class="p-2 rounded-3 bg-white border">
                <div class="text-muted" style="font-size:0.7rem;">Lighting</div>
                <div class="fw-semibold text-truncate mt-1">${RoomifyApp.escapeHtml(light?.name || 'Warm Glow')}</div>
              </div>
            </div>
          </div>

          <h6 class="small fw-semibold text-uppercase mb-2" style="letter-spacing:0.1em;">Curated Furniture (${items.length})</h6>
          <div class="d-flex flex-column gap-2 mb-4" style="max-height: 150px; overflow-y: auto;">
            ${items.length ? items.map(f => `
              <div class="d-flex align-items-center justify-content-between p-2 rounded-3 bg-white border small">
                <div class="d-flex align-items-center gap-2">
                  <img src="${RoomifyApp.escapeHtml(f.image)}" width="38" height="30" class="rounded object-fit-cover" alt="">
                  <span>${RoomifyApp.escapeHtml(f.name)}</span>
                </div>
                <strong>${RoomifyApp.formatCurrency(f.price)}</strong>
              </div>
            `).join('') : '<div class="small text-muted">No furniture pieces selected.</div>'}
          </div>

          <div class="d-flex justify-content-between align-items-center pt-3 border-top" style="border-color: var(--border-subtle) !important;">
            <div>
              <div class="small text-muted">Estimated Total</div>
              <div class="fs-5 fw-bold">${RoomifyApp.formatCurrency(d.totalEstimate)}</div>
            </div>
            <a href="studio.html?designId=${encodeURIComponent(d.id)}" class="btn btn-luxury-dark px-4">
              <i class="bi bi-sliders me-1"></i> Edit in Studio
            </a>
          </div>
        </div>
      </div>
    `;

    detailModal.show();
  }

  document.getElementById('confirmDeleteDesignBtn')?.addEventListener('click', () => {
    if (!pendingDeleteId) return;
    RoomifyStore.deleteSavedDesign(pendingDeleteId);
    pendingDeleteId = null;
    deleteModal?.hide();
    RoomifyApp.renderNavbar();
    renderDesigns();
    RoomifyApp.showToast('Design removed from your portfolio.', 'info');
  });

  searchInput?.addEventListener('input', renderDesigns);
  renderDesigns();
});
