/* ==========================================================================
   Roomify – Interactive Design Studio Engine
   Supports: Wall Colors + Custom Hex, Flooring Materials, Furniture Staging
             + Image Swapping + Drag Placement, Lighting Moods, Themes,
             Interactive Before/After Slider, Reset, Save & Edit in LocalStorage
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const store = RoomifyStore.getStore();

  // Studio State
  const state = {
    editingDesignId: null,
    designName: '',
    notes: '',
    roomId: 'living-room',
    wallColorId: 'sand-dune',
    customWallHex: null,
    wallIntensity: 38,
    flooringId: 'white-oak',
    lightingId: 'warm-chandelier',
    brightness: 100,
    themeId: 'Luxury',
    furnCategoryFilter: 'All',
    // Selected furniture items: [{ id, x, y, customImage, customLabel }]
    placedFurniture: [
      { id: 'furn-sofa-1', x: 20, y: 54 },
      { id: 'furn-table-1', x: 52, y: 63 },
      { id: 'furn-chair-1', x: 76, y: 54 }
    ],
    compareMode: false,
    comparePercent: 50
  };

  // DOM References
  const roomSelect = document.getElementById('studioRoomSelect');
  const beforeImg = document.getElementById('beforeBaseImg');
  const afterImg = document.getElementById('afterBaseImg');
  const wallOverlay = document.getElementById('studioWallOverlay');
  const floorOverlay = document.getElementById('studioFloorOverlay');
  const lightingOverlay = document.getElementById('studioLightingOverlay');
  const fixtureLabel = document.getElementById('fixtureBadgeLabel');
  const stagedItemsEl = document.getElementById('studioStagedItems');
  const activeTrayEl = document.getElementById('activeFurnitureTray');
  const afterLayer = document.getElementById('studioAfterLayer');
  const baDivider = document.getElementById('baDivider');
  const baBeforeTag = document.getElementById('baBeforeTag');
  const baAfterTag = document.getElementById('baAfterTag');
  const toggleCompareBtn = document.getElementById('toggleCompareBtn');
  const viewport = document.getElementById('studioViewport');

  const saveModalEl = document.getElementById('saveDesignModal');
  const saveModal = saveModalEl ? new bootstrap.Modal(saveModalEl) : null;
  const swapModalEl = document.getElementById('swapFurnitureModal');
  const swapModal = swapModalEl ? new bootstrap.Modal(swapModalEl) : null;

  // Populate Room Dropdown
  function populateRoomDropdown() {
    roomSelect.innerHTML = store.roomCategories.map(r =>
      `<option value="${r.id}">${RoomifyApp.escapeHtml(r.name)}</option>`
    ).join('');
  }

  // Hydrate from URL query parameters (?room=..., ?preset=..., ?designId=..., ?addFurniture=...)
  function initFromQuery() {
    const params = new URLSearchParams(window.location.search);
    const designId = params.get('designId');
    const presetId = params.get('preset');
    const roomParam = params.get('room');
    const addFurnParam = params.get('addFurniture');

    if (designId) {
      const saved = RoomifyStore.getDesignById(designId);
      if (saved) {
        state.editingDesignId = saved.id;
        state.designName = saved.name;
        state.notes = saved.notes || '';
        state.roomId = saved.roomId || 'living-room';
        state.wallColorId = saved.wallColor || 'sand-dune';
        state.customWallHex = saved.customWallHex || null;
        state.flooringId = saved.flooring || 'white-oak';
        state.lightingId = saved.lighting || 'warm-chandelier';
        state.themeId = saved.theme || 'Luxury';
        state.placedFurniture = (saved.furnitureIds || []).map((fid, i) => ({
          id: fid,
          x: 18 + (i % 3) * 28,
          y: 54 + (i % 2) * 8
        }));
        document.getElementById('studioHeading').textContent = `Editing: ${saved.name}`;
        return;
      }
    }

    if (presetId) {
      const preset = store.designs.find(d => d.id === presetId);
      if (preset) {
        const matchedRoom = store.roomCategories.find(r => r.slug === preset.room) || store.roomCategories[0];
        state.roomId = matchedRoom.id;
        state.wallColorId = preset.wallColor;
        state.flooringId = preset.flooring;
        state.lightingId = preset.lighting;
        state.themeId = preset.category;
        state.designName = preset.title + ' (Custom)';
        applyRoomDefaultFurniture(matchedRoom.id);
        return;
      }
    }

    if (roomParam) {
      const matched = store.roomCategories.find(r => r.id === roomParam || r.slug === roomParam);
      if (matched) {
        loadRoomDefaults(matched.id);
      }
    } else {
      loadRoomDefaults('living-room');
    }

    if (addFurnParam) {
      const f = store.furniture.find(x => x.id === addFurnParam);
      if (f && !state.placedFurniture.some(p => p.id === f.id)) {
        state.placedFurniture.push({ id: f.id, x: 42, y: 58 });
      }
    }
  }

  function applyRoomDefaultFurniture(roomId) {
    if (roomId === 'bedroom') {
      state.placedFurniture = [
        { id: 'furn-bed-2', x: 35, y: 52 },
        { id: 'furn-table-3', x: 16, y: 60 },
        { id: 'furn-chair-3', x: 74, y: 56 }
      ];
    } else if (roomId === 'dining-room') {
      state.placedFurniture = [
        { id: 'furn-table-2', x: 38, y: 56 },
        { id: 'furn-chair-1', x: 70, y: 56 }
      ];
    } else if (roomId === 'office-room') {
      state.placedFurniture = [
        { id: 'furn-table-2', x: 38, y: 55 },
        { id: 'furn-chair-2', x: 68, y: 54 }
      ];
    } else if (roomId === 'kitchen') {
      state.placedFurniture = [
        { id: 'furn-table-1', x: 38, y: 58 },
        { id: 'furn-chair-2', x: 66, y: 55 }
      ];
    } else if (roomId === 'bathroom') {
      state.placedFurniture = [
        { id: 'furn-table-3', x: 24, y: 58 },
        { id: 'furn-chair-3', x: 72, y: 56 }
      ];
    } else {
      state.placedFurniture = [
        { id: 'furn-sofa-1', x: 18, y: 53 },
        { id: 'furn-table-1', x: 48, y: 62 },
        { id: 'furn-chair-1', x: 76, y: 54 }
      ];
    }
  }

  function loadRoomDefaults(roomId) {
    const room = store.roomCategories.find(r => r.id === roomId) || store.roomCategories[0];
    state.roomId = room.id;
    state.wallColorId = room.defaultWall;
    state.customWallHex = null;
    state.flooringId = room.defaultFloor;
    state.lightingId = room.defaultLighting;
    applyRoomDefaultFurniture(room.id);
  }

  // Render Live Preview Stage
  function renderStage() {
    const room = store.roomCategories.find(r => r.id === state.roomId) || store.roomCategories[0];
    roomSelect.value = room.id;

    // Room Base Images
    if (beforeImg.src !== room.studioBaseImage) {
      beforeImg.src = room.studioBaseImage;
      afterImg.src = room.studioBaseImage;
    }

    // Wall Tint Overlay
    const wallObj = store.wallColors.find(w => w.id === state.wallColorId) || store.wallColors[1];
    const activeHex = state.customWallHex || wallObj.hex;
    wallOverlay.style.backgroundColor = activeHex;
    wallOverlay.style.opacity = (state.wallIntensity / 100).toFixed(2);
    document.getElementById('customWallColorPicker').value = activeHex;
    document.getElementById('customHexLabel').textContent = activeHex.toUpperCase();
    document.getElementById('wallIntensityVal').textContent = `${state.wallIntensity}%`;
    document.getElementById('wallIntensityRange').value = state.wallIntensity;

    // Flooring Overlay
    const floorObj = store.flooringStyles.find(f => f.id === state.flooringId) || store.flooringStyles[0];
    floorOverlay.style.background = floorObj.overlayCss;
    floorOverlay.style.opacity = '0.88';

    // Lighting Mood & Brightness
    const lightObj = store.lightingStyles.find(l => l.id === state.lightingId) || store.lightingStyles[1];
    lightingOverlay.style.background = lightObj.overlayCss;
    afterImg.style.filter = `${lightObj.filterCss} brightness(${(state.brightness / 100).toFixed(2)})`;
    fixtureLabel.textContent = `${lightObj.fixture} · ${lightObj.kelvin}`;
    document.getElementById('lightDimmerVal').textContent = `${state.brightness}%`;
    document.getElementById('lightDimmerRange').value = state.brightness;

    // Staged Furniture Cards
    renderPlacedFurniture();

    // Update Summary Bar
    document.getElementById('summaryWallDot').style.backgroundColor = activeHex;
    document.getElementById('summaryWallText').textContent = state.customWallHex ? `Custom (${activeHex.toUpperCase()})` : wallObj.name;
    document.getElementById('summaryFloorText').textContent = floorObj.name;
    document.getElementById('summaryThemeText').textContent = state.themeId;

    const total = state.placedFurniture.reduce((acc, pf) => {
      const item = store.furniture.find(f => f.id === pf.id);
      return acc + (item ? item.price : 0);
    }, 0);
    document.getElementById('summaryBudgetText').textContent = RoomifyApp.formatCurrency(total);

    // Before / After Comparison Mode
    updateCompareUI();
  }

  function renderPlacedFurniture() {
    stagedItemsEl.innerHTML = state.placedFurniture.map((pf, idx) => {
      const item = store.furniture.find(f => f.id === pf.id);
      if (!item) return '';
      const imgUrl = pf.customImage || item.image;
      const label = pf.customLabel || item.name;
      return `
        <div class="staged-furniture-pin" data-pin-idx="${idx}" style="left: ${pf.x}%; top: ${pf.y}%;">
          <div class="staged-item-card">
            <img src="${RoomifyApp.escapeHtml(imgUrl)}" alt="${RoomifyApp.escapeHtml(label)}">
            <div class="staged-item-label">${RoomifyApp.escapeHtml(label)}</div>
            <div class="staged-item-sub">${RoomifyApp.formatCurrency(item.price)}</div>
          </div>
        </div>
      `;
    }).join('');

    // Enable drag repositioning on stage
    stagedItemsEl.querySelectorAll('.staged-furniture-pin').forEach(pin => {
      pin.addEventListener('pointerdown', startFurnitureDrag);
    });

    // Active Furniture Tray below canvas
    document.getElementById('placedCountBadge').textContent = `${state.placedFurniture.length} items`;
    if (!state.placedFurniture.length) {
      activeTrayEl.innerHTML = `<span class="small text-muted">No furniture placed yet. Add sofas, beds, tables, or chairs from the Furniture tab.</span>`;
      return;
    }

    activeTrayEl.innerHTML = state.placedFurniture.map((pf, idx) => {
      const item = store.furniture.find(f => f.id === pf.id);
      if (!item) return '';
      const imgUrl = pf.customImage || item.image;
      return `
        <div class="d-inline-flex align-items-center gap-2 p-2 rounded-3 border bg-light" style="border-color: var(--border-subtle) !important;">
          <img src="${RoomifyApp.escapeHtml(imgUrl)}" alt="${RoomifyApp.escapeHtml(item.name)}" width="40" height="32" class="rounded object-fit-cover">
          <div class="small">
            <div class="fw-semibold" style="font-size:0.78rem;">${RoomifyApp.escapeHtml(item.name)}</div>
            <div class="text-muted" style="font-size:0.68rem;">${RoomifyApp.escapeHtml(item.category)}</div>
          </div>
          <button type="button" class="btn btn-sm btn-outline-dark py-0 px-2 ms-1" data-swap-idx="${idx}" title="Change Furniture Image">
            <i class="bi bi-arrow-repeat"></i>
          </button>
          <button type="button" class="btn btn-sm btn-outline-danger py-0 px-2" data-remove-idx="${idx}" title="Remove">
            <i class="bi bi-x"></i>
          </button>
        </div>
      `;
    }).join('');

    activeTrayEl.querySelectorAll('[data-swap-idx]').forEach(btn => {
      btn.addEventListener('click', () => openSwapFurnitureModal(Number(btn.dataset.swapIdx)));
    });
    activeTrayEl.querySelectorAll('[data-remove-idx]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.removeIdx);
        state.placedFurniture.splice(idx, 1);
        renderStage();
        renderControls();
      });
    });
  }

  // Drag placed furniture on canvas
  function startFurnitureDrag(e) {
    e.preventDefault();
    const pin = e.currentTarget;
    const idx = Number(pin.dataset.pinIdx);
    const rect = viewport.getBoundingClientRect();

    function onMove(ev) {
      const pctX = Math.max(2, Math.min(82, ((ev.clientX - rect.left - 55) / rect.width) * 100));
      const pctY = Math.max(18, Math.min(76, ((ev.clientY - rect.top - 45) / rect.height) * 100));
      state.placedFurniture[idx].x = Math.round(pctX);
      state.placedFurniture[idx].y = Math.round(pctY);
      pin.style.left = `${state.placedFurniture[idx].x}%`;
      pin.style.top = `${state.placedFurniture[idx].y}%`;
    }

    function onUp() {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    }

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  }

  // Swap Furniture Image Modal (cycles between items of same category OR custom image URL)
  function openSwapFurnitureModal(pinIdx) {
    const placed = state.placedFurniture[pinIdx];
    const currentItem = store.furniture.find(f => f.id === placed?.id);
    if (!placed || !currentItem || !swapModal) return;

    const alternatives = store.furniture.filter(f => f.category === currentItem.category);
    const body = document.getElementById('swapFurnitureModalBody');

    body.innerHTML = `
      <p class="small text-muted mb-3">Choose a different <strong>${RoomifyApp.escapeHtml(currentItem.category)}</strong> style or paste a custom furniture image URL:</p>
      <div class="d-flex flex-column gap-2 mb-3">
        ${alternatives.map(alt => `
          <div class="furniture-pick-card ${alt.id === placed.id && !placed.customImage ? 'active' : ''}" data-pick-alt="${alt.id}">
            <img src="${RoomifyApp.escapeHtml(alt.image)}" alt="${RoomifyApp.escapeHtml(alt.name)}">
            <div class="flex-grow-1">
              <div class="fw-semibold small">${RoomifyApp.escapeHtml(alt.name)}</div>
              <div class="text-muted" style="font-size:0.74rem;">${RoomifyApp.escapeHtml(alt.material)} · ${RoomifyApp.formatCurrency(alt.price)}</div>
            </div>
            <span class="badge rounded-pill text-bg-dark">Select</span>
          </div>
        `).join('')}
      </div>
      <div class="pt-3 border-top" style="border-color: var(--border-subtle) !important;">
        <label class="form-label small fw-semibold">Or Custom Furniture Image URL</label>
        <div class="input-group input-group-sm">
          <input type="url" id="customFurnImgInput" class="form-control" placeholder="https://..." value="${RoomifyApp.escapeHtml(placed.customImage || '')}">
          <button class="btn btn-dark" type="button" id="applyCustomFurnImgBtn">Apply Image</button>
        </div>
      </div>
    `;

    body.querySelectorAll('[data-pick-alt]').forEach(el => {
      el.addEventListener('click', () => {
        state.placedFurniture[pinIdx].id = el.dataset.pickAlt;
        delete state.placedFurniture[pinIdx].customImage;
        swapModal.hide();
        renderStage();
        renderControls();
        RoomifyApp.showToast('Furniture piece updated in room!', 'success');
      });
    });

    document.getElementById('applyCustomFurnImgBtn')?.addEventListener('click', () => {
      const url = document.getElementById('customFurnImgInput').value.trim();
      if (!url || !url.startsWith('http')) {
        RoomifyApp.showToast('Please enter a valid http/https image URL.', 'warning');
        return;
      }
      state.placedFurniture[pinIdx].customImage = url;
      swapModal.hide();
      renderStage();
      RoomifyApp.showToast('Custom furniture image applied!', 'success');
    });

    swapModal.show();
  }

  // Before / After Comparison Slider Logic
  function updateCompareUI() {
    baDivider.classList.toggle('active', state.compareMode);
    baBeforeTag.classList.toggle('active', state.compareMode);
    baAfterTag.classList.toggle('active', state.compareMode);
    toggleCompareBtn.classList.toggle('btn-luxury-dark', state.compareMode);
    toggleCompareBtn.classList.toggle('btn-luxury-outline', !state.compareMode);

    if (state.compareMode) {
      baDivider.style.left = `${state.comparePercent}%`;
      afterLayer.style.clipPath = `inset(0 0 0 ${state.comparePercent}%)`;
    } else {
      afterLayer.style.clipPath = 'inset(0 0 0 0)';
    }
  }

  toggleCompareBtn.addEventListener('click', () => {
    state.compareMode = !state.compareMode;
    updateCompareUI();
  });

  baDivider.addEventListener('pointerdown', (e) => {
    if (!state.compareMode) return;
    e.preventDefault();
    const rect = viewport.getBoundingClientRect();

    function moveSlider(ev) {
      const pct = Math.max(5, Math.min(95, ((ev.clientX - rect.left) / rect.width) * 100));
      state.comparePercent = Math.round(pct);
      baDivider.setAttribute('aria-valuenow', state.comparePercent);
      updateCompareUI();
    }

    function stopSlider() {
      window.removeEventListener('pointermove', moveSlider);
      window.removeEventListener('pointerup', stopSlider);
    }

    window.addEventListener('pointermove', moveSlider);
    window.addEventListener('pointerup', stopSlider);
  });

  // Render Right-Side Controls
  function renderControls() {
    // 1. Wall Swatches
    const wallGrid = document.getElementById('wallSwatchesGrid');
    wallGrid.innerHTML = store.wallColors.map(w => {
      const isActive = !state.customWallHex && state.wallColorId === w.id;
      return `
        <div class="col-3 text-center">
          <button type="button" class="wall-swatch ${isActive ? 'active' : ''}" data-wall-id="${w.id}" style="background:${w.hex};" title="${RoomifyApp.escapeHtml(w.name)}"></button>
          <div class="mt-1 text-truncate" style="font-size:0.68rem;">${RoomifyApp.escapeHtml(w.name)}</div>
        </div>
      `;
    }).join('');

    wallGrid.querySelectorAll('[data-wall-id]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.wallColorId = btn.dataset.wallId;
        state.customWallHex = null;
        const w = store.wallColors.find(x => x.id === state.wallColorId);
        if (w) state.wallIntensity = Math.round(w.opacity * 100);
        renderStage();
        renderControls();
      });
    });

    // 2. Flooring Options
    const floorGrid = document.getElementById('flooringOptionsGrid');
    floorGrid.innerHTML = store.flooringStyles.map(f => `
      <div class="col-6">
        <div class="material-option ${state.flooringId === f.id ? 'active' : ''}" data-floor-id="${f.id}">
          <div class="material-preview-chip" style="background:${f.swatchCss};"></div>
          <div class="fw-semibold" style="font-size:0.78rem;">${RoomifyApp.escapeHtml(f.name)}</div>
          <div class="text-muted" style="font-size:0.68rem;">${RoomifyApp.escapeHtml(f.finish)}</div>
        </div>
      </div>
    `).join('');

    floorGrid.querySelectorAll('[data-floor-id]').forEach(el => {
      el.addEventListener('click', () => {
        state.flooringId = el.dataset.floorId;
        renderStage();
        renderControls();
      });
    });

    // 3. Furniture Catalog
    const furnList = document.getElementById('furnitureCatalogList');
    const items = state.furnCategoryFilter === 'All'
      ? store.furniture
      : store.furniture.filter(f => f.category === state.furnCategoryFilter);

    furnList.innerHTML = items.map(f => {
      const placed = state.placedFurniture.some(pf => pf.id === f.id);
      return `
        <div class="furniture-pick-card ${placed ? 'active' : ''}" data-furn-toggle="${f.id}">
          <img src="${RoomifyApp.escapeHtml(f.image)}" alt="${RoomifyApp.escapeHtml(f.name)}">
          <div class="flex-grow-1 min-width-0">
            <div class="fw-semibold small text-truncate">${RoomifyApp.escapeHtml(f.name)}</div>
            <div class="text-muted" style="font-size:0.72rem;">${RoomifyApp.escapeHtml(f.category)} · ${RoomifyApp.formatCurrency(f.price)}</div>
          </div>
          <span class="badge rounded-pill ${placed ? 'text-bg-dark' : 'text-bg-light border'}">
            ${placed ? 'Added' : '+ Add'}
          </span>
        </div>
      `;
    }).join('');

    furnList.querySelectorAll('[data-furn-toggle]').forEach(el => {
      el.addEventListener('click', () => {
        const fid = el.dataset.furnToggle;
        const existingIdx = state.placedFurniture.findIndex(pf => pf.id === fid);
        if (existingIdx !== -1) {
          state.placedFurniture.splice(existingIdx, 1);
        } else {
          const offset = (state.placedFurniture.length * 17) % 58;
          state.placedFurniture.push({ id: fid, x: 16 + offset, y: 52 + (state.placedFurniture.length % 2) * 10 });
        }
        renderStage();
        renderControls();
      });
    });

    // 4. Lighting Options
    const lightList = document.getElementById('lightingOptionsList');
    lightList.innerHTML = store.lightingStyles.map(l => `
      <div class="material-option ${state.lightingId === l.id ? 'active' : ''}" data-light-id="${l.id}">
        <div class="d-flex justify-content-between align-items-center">
          <div>
            <div class="fw-semibold small">${RoomifyApp.escapeHtml(l.name)}</div>
            <div class="text-muted" style="font-size:0.72rem;">${RoomifyApp.escapeHtml(l.fixture)} · ${RoomifyApp.escapeHtml(l.kelvin)}</div>
          </div>
          <i class="bi bi-brightness-high-fill" style="color: var(--accent-bronze);"></i>
        </div>
      </div>
    `).join('');

    lightList.querySelectorAll('[data-light-id]').forEach(el => {
      el.addEventListener('click', () => {
        state.lightingId = el.dataset.lightId;
        renderStage();
        renderControls();
      });
    });

    // 5. Interior Themes
    const themesList = document.getElementById('themesOptionsList');
    themesList.innerHTML = store.themes.map(t => `
      <div class="material-option ${state.themeId === t.id ? 'active' : ''}" data-theme-id="${t.id}">
        <div class="d-flex justify-content-between align-items-center mb-1">
          <span class="fw-semibold small">${RoomifyApp.escapeHtml(t.name)}</span>
          <span class="badge rounded-pill text-bg-light border">${RoomifyApp.escapeHtml(t.id)}</span>
        </div>
        <div class="text-muted" style="font-size:0.74rem;">${RoomifyApp.escapeHtml(t.tagline)}</div>
      </div>
    `).join('');

    themesList.querySelectorAll('[data-theme-id]').forEach(el => {
      el.addEventListener('click', () => {
        const theme = store.themes.find(t => t.id === el.dataset.themeId);
        if (!theme) return;
        state.themeId = theme.id;
        state.wallColorId = theme.wallColor;
        state.customWallHex = null;
        state.flooringId = theme.flooring;
        state.lightingId = theme.lighting;
        const w = store.wallColors.find(x => x.id === theme.wallColor);
        if (w) state.wallIntensity = Math.round(w.opacity * 100);
        renderStage();
        renderControls();
        RoomifyApp.showToast(`Applied "${theme.name}" theme!`, 'info');
      });
    });
  }

  // Event Listeners
  roomSelect.addEventListener('change', (e) => {
    loadRoomDefaults(e.target.value);
    renderStage();
    renderControls();
  });

  document.getElementById('customWallColorPicker').addEventListener('input', (e) => {
    state.customWallHex = e.target.value;
    renderStage();
    renderControls();
  });

  document.getElementById('wallIntensityRange').addEventListener('input', (e) => {
    state.wallIntensity = Number(e.target.value);
    renderStage();
  });

  document.getElementById('lightDimmerRange').addEventListener('input', (e) => {
    state.brightness = Number(e.target.value);
    renderStage();
  });

  // Tab Switching
  document.querySelectorAll('.studio-tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.studio-tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      document.querySelectorAll('.studio-tab-pane').forEach(p => p.classList.add('d-none'));
      document.getElementById(`tab-${btn.dataset.tab}`)?.classList.remove('d-none');
    });
  });

  // Furniture Category Sub-Filter
  document.querySelectorAll('#furnCategoryFilter .filter-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#furnCategoryFilter .filter-pill').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.furnCategoryFilter = btn.dataset.fcat;
      renderControls();
    });
  });

  // Reset Design
  document.getElementById('resetStudioBtn').addEventListener('click', () => {
    loadRoomDefaults(state.roomId);
    state.wallIntensity = 38;
    state.brightness = 100;
    state.compareMode = false;
    renderStage();
    renderControls();
    RoomifyApp.showToast('Room customization reset to baseline.', 'info');
  });

  // Save Design Modal
  document.getElementById('openSaveModalBtn').addEventListener('click', () => {
    const room = store.roomCategories.find(r => r.id === state.roomId) || store.roomCategories[0];
    const wall = store.wallColors.find(w => w.id === state.wallColorId);
    const floor = store.flooringStyles.find(f => f.id === state.flooringId);
    const light = store.lightingStyles.find(l => l.id === state.lightingId);

    document.getElementById('saveModalTitle').textContent = state.editingDesignId ? 'Update Saved Design' : 'Save Custom Room Design';
    document.getElementById('designTitleInput').value = state.designName || `${state.themeId} ${room.name}`;
    document.getElementById('designNotesInput').value = state.notes || '';
    document.getElementById('saveModalSummary').innerHTML = `
      <div><strong>Room:</strong> ${RoomifyApp.escapeHtml(room.name)}</div>
      <div><strong>Wall:</strong> ${state.customWallHex ? state.customWallHex : RoomifyApp.escapeHtml(wall?.name || '')} · <strong>Floor:</strong> ${RoomifyApp.escapeHtml(floor?.name || '')}</div>
      <div><strong>Lighting:</strong> ${RoomifyApp.escapeHtml(light?.name || '')} · <strong>Items:</strong> ${state.placedFurniture.length}</div>
    `;
    saveModal?.show();
  });

  document.getElementById('saveDesignForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const titleInput = document.getElementById('designTitleInput');
    const title = titleInput.value.trim();
    if (!title) {
      titleInput.classList.add('is-invalid');
      return;
    }
    titleInput.classList.remove('is-invalid');

    const user = RoomifyStore.getCurrentUser();
    const room = store.roomCategories.find(r => r.id === state.roomId) || store.roomCategories[0];
    const total = state.placedFurniture.reduce((acc, pf) => {
      const item = store.furniture.find(f => f.id === pf.id);
      return acc + (item ? item.price : 0);
    }, 0);

    const saved = RoomifyStore.saveCustomDesign({
      id: state.editingDesignId,
      userId: user ? user.id : 'user-claire',
      name: title,
      roomId: room.id,
      roomName: room.name,
      theme: state.themeId,
      wallColor: state.wallColorId,
      customWallHex: state.customWallHex,
      flooring: state.flooringId,
      lighting: state.lightingId,
      furnitureIds: state.placedFurniture.map(p => p.id),
      notes: document.getElementById('designNotesInput').value.trim(),
      previewImage: room.studioBaseImage,
      totalEstimate: total
    });

    state.editingDesignId = saved.id;
    state.designName = saved.name;
    state.notes = saved.notes;
    document.getElementById('studioHeading').textContent = `Editing: ${saved.name}`;

    saveModal?.hide();
    RoomifyApp.renderNavbar();
    RoomifyApp.showToast(`"${saved.name}" saved to My Designs!`, 'success');
  });

  // Boot
  populateRoomDropdown();
  initFromQuery();
  renderStage();
  renderControls();
});
