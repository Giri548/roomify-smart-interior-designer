/* ==========================================================================
   Roomify – Room Selection Page
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const grid = document.getElementById('roomsSelectionGrid');
  if (!grid) return;

  const store = RoomifyStore.getStore();

  grid.innerHTML = store.roomCategories.map((room, idx) => {
    const wall = store.wallColors.find(w => w.id === room.defaultWall);
    const floor = store.flooringStyles.find(f => f.id === room.defaultFloor);
    return `
      <div class="col-md-6 col-lg-4">
        <div class="luxury-card h-100 d-flex flex-column">
          <div class="card-img-wrap" style="height: 290px;">
            <img src="${RoomifyApp.escapeHtml(room.image)}" alt="${RoomifyApp.escapeHtml(room.name)}" loading="lazy">
            <span class="card-badge-float">0${idx + 1} · ${RoomifyApp.escapeHtml(room.name)}</span>
          </div>
          <div class="p-4 d-flex flex-column flex-grow-1">
            <div class="d-flex justify-content-between align-items-center small text-muted mb-2">
              <span><i class="bi bi-aspect-ratio me-1"></i>${RoomifyApp.escapeHtml(room.dimensions)}</span>
              <span>${room.designCount} Looks</span>
            </div>
            <h3 class="mb-2">${RoomifyApp.escapeHtml(room.name)}</h3>
            <p class="small text-muted flex-grow-1 mb-3">${RoomifyApp.escapeHtml(room.subtitle)}</p>

            <div class="p-3 rounded-3 mb-3 small" style="background: var(--bg-cream); border: 1px solid var(--border-subtle);">
              <div class="d-flex justify-content-between mb-1">
                <span class="text-muted">Starter Wall</span>
                <span class="fw-medium d-flex align-items-center gap-1">
                  <span class="rounded-circle border" style="width:12px;height:12px;display:inline-block;background:${wall?.hex || '#E8D8C3'};"></span>
                  ${RoomifyApp.escapeHtml(wall?.name || 'Sandstone')}
                </span>
              </div>
              <div class="d-flex justify-content-between">
                <span class="text-muted">Recommended Floor</span>
                <span class="fw-medium">${RoomifyApp.escapeHtml(floor?.name || 'White Oak')}</span>
              </div>
            </div>

            <div class="d-flex gap-2">
              <a href="studio.html?room=${encodeURIComponent(room.id)}" class="btn btn-luxury-dark flex-grow-1">
                <i class="bi bi-sliders me-1"></i> Design This Room
              </a>
              <a href="explore.html?room=${encodeURIComponent(room.slug)}" class="btn btn-luxury-outline px-3" title="Browse Inspirations">
                <i class="bi bi-images"></i>
              </a>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join('');
});
