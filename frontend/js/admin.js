/* ==========================================================================
   Roomify – Admin Executive Dashboard (Charts, Stats & LocalStorage CRUD)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const crudModalEl = document.getElementById('adminCrudModal');
  const crudModal = crudModalEl ? new bootstrap.Modal(crudModalEl) : null;

  let activityChart = null;
  let stylesChart = null;
  let currentCrudSubmit = null;

  const currentUser = RoomifyStore.getCurrentUser();
  if (currentUser) {
    document.getElementById('adminUserLabel').textContent = currentUser.name;
  }

  // Sidebar Navigation
  const sectionTitles = {
    overview: 'Dashboard Overview',
    categories: 'Room Categories',
    furniture: 'Furniture Catalog',
    collections: 'Interior Design Collections',
    users: 'Users & Saved Designs',
    enquiries: 'Customer Enquiries'
  };

  document.querySelectorAll('#adminSidebarNav .admin-nav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.section;
      document.querySelectorAll('#adminSidebarNav .admin-nav-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      document.querySelectorAll('.admin-section').forEach(s => s.classList.add('d-none'));
      document.getElementById(`section-${target}`)?.classList.remove('d-none');
      document.getElementById('adminSectionTitle').textContent = sectionTitles[target] || 'Dashboard';
    });
  });

  function renderAll() {
    const store = RoomifyStore.getStore();
    renderOverview(store);
    renderCategories(store);
    renderFurniture(store);
    renderCollections(store);
    renderUsersAndSaved(store);
    renderEnquiries(store);
  }

  function renderOverview(store) {
    const totalSaved = store.savedDesigns.length;
    const totalDesigns = store.designs.length + totalSaved;
    const newEnquiries = store.enquiries.filter(e => e.status === 'New').length;

    document.getElementById('adminKpiRow').innerHTML = `
      <div class="col-sm-6 col-xl-3">
        <div class="admin-kpi-card d-flex align-items-center justify-content-between">
          <div>
            <div class="small text-muted">Total Users</div>
            <div class="fs-2 fw-bold">${store.users.length}</div>
            <div class="small text-success"><i class="bi bi-arrow-up-short"></i>Active Studio Members</div>
          </div>
          <div class="admin-kpi-icon"><i class="bi bi-people-fill"></i></div>
        </div>
      </div>
      <div class="col-sm-6 col-xl-3">
        <div class="admin-kpi-card d-flex align-items-center justify-content-between">
          <div>
            <div class="small text-muted">Total Designs</div>
            <div class="fs-2 fw-bold">${totalDesigns}</div>
            <div class="small text-muted">${store.designs.length} curated · ${totalSaved} custom</div>
          </div>
          <div class="admin-kpi-icon"><i class="bi bi-layers-fill"></i></div>
        </div>
      </div>
      <div class="col-sm-6 col-xl-3">
        <div class="admin-kpi-card d-flex align-items-center justify-content-between">
          <div>
            <div class="small text-muted">Furniture Catalog</div>
            <div class="fs-2 fw-bold">${store.furniture.length}</div>
            <div class="small text-muted">Across ${store.roomCategories.length} room types</div>
          </div>
          <div class="admin-kpi-icon"><i class="bi bi-lamp-fill"></i></div>
        </div>
      </div>
      <div class="col-sm-6 col-xl-3">
        <div class="admin-kpi-card d-flex align-items-center justify-content-between">
          <div>
            <div class="small text-muted">User Enquiries</div>
            <div class="fs-2 fw-bold">${store.enquiries.length}</div>
            <div class="small" style="color: var(--accent-bronze);">${newEnquiries} awaiting reply</div>
          </div>
          <div class="admin-kpi-icon"><i class="bi bi-envelope-paper-fill"></i></div>
        </div>
      </div>
    `;

    // Charts
    if (typeof Chart === 'undefined') return;

    const actCtx = document.getElementById('activityChart');
    if (actCtx) {
      if (activityChart) activityChart.destroy();
      activityChart = new Chart(actCtx, {
        type: 'bar',
        data: {
          labels: ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'],
          datasets: [
            {
              label: 'Custom Room Designs',
              data: [28, 36, 44, 52, 68, 84 + store.savedDesigns.length],
              backgroundColor: '#8B6B4A',
              borderRadius: 8
            },
            {
              label: 'Consultations',
              data: [12, 16, 19, 24, 29, 34 + store.enquiries.length],
              backgroundColor: '#151311',
              borderRadius: 8
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { position: 'bottom' } },
          scales: {
            y: { beginAtZero: true, grid: { color: 'rgba(0,0,0,0.05)' } },
            x: { grid: { display: false } }
          }
        }
      });
    }

    const stylesCtx = document.getElementById('stylesChart');
    if (stylesCtx) {
      if (stylesChart) stylesChart.destroy();
      const styleNames = ['Luxury', 'Modern', 'Minimalist', 'Scandinavian', 'Traditional', 'Contemporary'];
      const counts = styleNames.map(s => store.designs.filter(d => d.category === s).length);
      stylesChart = new Chart(stylesCtx, {
        type: 'doughnut',
        data: {
          labels: styleNames,
          datasets: [{
            data: counts,
            backgroundColor: ['#8B6B4A', '#151311', '#C6A87D', '#B3BAAC', '#5C4638', '#D8C7B2'],
            borderWidth: 2,
            borderColor: '#FFFFFF'
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          cutout: '62%',
          plugins: { legend: { position: 'bottom' } }
        }
      });
    }
  }

  // Room Categories CRUD
  function renderCategories(store) {
    const tbody = document.getElementById('adminCategoriesTbody');
    tbody.innerHTML = store.roomCategories.map(c => `
      <tr>
        <td><img src="${RoomifyApp.escapeHtml(c.image)}" class="admin-thumb" alt=""></td>
        <td class="fw-semibold">${RoomifyApp.escapeHtml(c.name)}</td>
        <td class="text-muted">${RoomifyApp.escapeHtml(c.dimensions)}</td>
        <td><span class="badge rounded-pill text-bg-light border">${c.designCount}</span></td>
        <td>
          <button class="btn btn-sm btn-outline-dark me-1" data-edit-cat="${c.id}"><i class="bi bi-pencil"></i></button>
          <button class="btn btn-sm btn-outline-danger" data-del-cat="${c.id}"><i class="bi bi-trash"></i></button>
        </td>
      </tr>
    `).join('');

    tbody.querySelectorAll('[data-edit-cat]').forEach(b => {
      b.addEventListener('click', () => openCategoryModal(b.dataset.editCat));
    });
    tbody.querySelectorAll('[data-del-cat]').forEach(b => {
      b.addEventListener('click', () => {
        const s = RoomifyStore.getStore();
        s.roomCategories = s.roomCategories.filter(x => x.id !== b.dataset.delCat);
        RoomifyStore.saveStore(s);
        renderAll();
        RoomifyApp.showToast('Room category deleted.', 'info');
      });
    });
  }

  function openCategoryModal(catId = null) {
    const store = RoomifyStore.getStore();
    const existing = catId ? store.roomCategories.find(c => c.id === catId) : null;
    document.getElementById('adminCrudTitle').textContent = existing ? 'Edit Room Category' : 'Add Room Category';
    document.getElementById('adminCrudBody').innerHTML = `
      <div class="mb-3">
        <label class="form-label small fw-semibold">Room Name</label>
        <input type="text" id="crudCatName" class="form-control form-control-luxury" value="${RoomifyApp.escapeHtml(existing?.name || '')}" required>
      </div>
      <div class="mb-3">
        <label class="form-label small fw-semibold">Dimensions</label>
        <input type="text" id="crudCatDim" class="form-control form-control-luxury" value="${RoomifyApp.escapeHtml(existing?.dimensions || '16 × 14 ft · Custom')}" required>
      </div>
      <div class="mb-3">
        <label class="form-label small fw-semibold">Subtitle</label>
        <input type="text" id="crudCatSub" class="form-control form-control-luxury" value="${RoomifyApp.escapeHtml(existing?.subtitle || '')}" required>
      </div>
      <div class="mb-2">
        <label class="form-label small fw-semibold">Image URL</label>
        <input type="url" id="crudCatImg" class="form-control form-control-luxury" value="${RoomifyApp.escapeHtml(existing?.image || 'https://images.unsplash.com/photo-1617806372549-3b1097c6d7e2?auto=format&fit=crop&w=1200&q=85')}" required>
      </div>
    `;

    currentCrudSubmit = () => {
      const name = document.getElementById('crudCatName').value.trim();
      const dimensions = document.getElementById('crudCatDim').value.trim();
      const subtitle = document.getElementById('crudCatSub').value.trim();
      const image = document.getElementById('crudCatImg').value.trim();
      if (!name || !image) return false;

      const s = RoomifyStore.getStore();
      if (existing) {
        const idx = s.roomCategories.findIndex(c => c.id === existing.id);
        s.roomCategories[idx] = { ...s.roomCategories[idx], name, slug: name, dimensions, subtitle, image };
      } else {
        s.roomCategories.push({
          id: name.toLowerCase().replace(/\s+/g, '-') + '-' + Date.now(),
          name, slug: name, dimensions, subtitle, designCount: 12, image, studioBaseImage: image,
          defaultWall: 'sand-dune', defaultFloor: 'white-oak', defaultLighting: 'daylight'
        });
      }
      RoomifyStore.saveStore(s);
      renderAll();
      RoomifyApp.showToast('Room category saved!', 'success');
      return true;
    };
    crudModal?.show();
  }

  // Furniture CRUD
  function renderFurniture(store) {
    const tbody = document.getElementById('adminFurnitureTbody');
    tbody.innerHTML = store.furniture.map(f => `
      <tr>
        <td><img src="${RoomifyApp.escapeHtml(f.image)}" class="admin-thumb" alt=""></td>
        <td class="fw-semibold">${RoomifyApp.escapeHtml(f.name)}</td>
        <td><span class="badge rounded-pill text-bg-light border">${RoomifyApp.escapeHtml(f.category)}</span></td>
        <td class="text-muted">${RoomifyApp.escapeHtml(f.material)}</td>
        <td class="fw-bold">${RoomifyApp.formatCurrency(f.price)}</td>
        <td>
          <button class="btn btn-sm btn-outline-dark me-1" data-edit-furn="${f.id}"><i class="bi bi-pencil"></i></button>
          <button class="btn btn-sm btn-outline-danger" data-del-furn="${f.id}"><i class="bi bi-trash"></i></button>
        </td>
      </tr>
    `).join('');

    tbody.querySelectorAll('[data-edit-furn]').forEach(b => {
      b.addEventListener('click', () => openFurnitureModal(b.dataset.editFurn));
    });
    tbody.querySelectorAll('[data-del-furn]').forEach(b => {
      b.addEventListener('click', () => {
        const s = RoomifyStore.getStore();
        s.furniture = s.furniture.filter(x => x.id !== b.dataset.delFurn);
        RoomifyStore.saveStore(s);
        renderAll();
        RoomifyApp.showToast('Furniture item deleted.', 'info');
      });
    });
  }

  function openFurnitureModal(furnId = null) {
    const store = RoomifyStore.getStore();
    const existing = furnId ? store.furniture.find(f => f.id === furnId) : null;
    document.getElementById('adminCrudTitle').textContent = existing ? 'Edit Furniture Item' : 'Add Furniture Item';
    document.getElementById('adminCrudBody').innerHTML = `
      <div class="mb-3">
        <label class="form-label small fw-semibold">Furniture Name</label>
        <input type="text" id="crudFurnName" class="form-control form-control-luxury" value="${RoomifyApp.escapeHtml(existing?.name || '')}" required>
      </div>
      <div class="row g-2 mb-3">
        <div class="col-6">
          <label class="form-label small fw-semibold">Category</label>
          <select id="crudFurnCat" class="form-select form-select-luxury">
            ${['Sofas', 'Beds', 'Tables', 'Chairs'].map(c =>
              `<option value="${c}" ${existing?.category === c ? 'selected' : ''}>${c}</option>`
            ).join('')}
          </select>
        </div>
        <div class="col-6">
          <label class="form-label small fw-semibold">Price (USD)</label>
          <input type="number" id="crudFurnPrice" class="form-control form-control-luxury" value="${existing?.price || 1200}" min="50" required>
        </div>
      </div>
      <div class="mb-3">
        <label class="form-label small fw-semibold">Material / Finish</label>
        <input type="text" id="crudFurnMat" class="form-control form-control-luxury" value="${RoomifyApp.escapeHtml(existing?.material || '')}" required>
      </div>
      <div class="mb-2">
        <label class="form-label small fw-semibold">Image URL</label>
        <input type="url" id="crudFurnImg" class="form-control form-control-luxury" value="${RoomifyApp.escapeHtml(existing?.image || 'https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-sofa/thumbnail.webp')}" required>
      </div>
    `;

    currentCrudSubmit = () => {
      const name = document.getElementById('crudFurnName').value.trim();
      const category = document.getElementById('crudFurnCat').value;
      const price = Number(document.getElementById('crudFurnPrice').value);
      const material = document.getElementById('crudFurnMat').value.trim();
      const image = document.getElementById('crudFurnImg').value.trim();
      if (!name || !material || !image || price <= 0) return false;

      const s = RoomifyStore.getStore();
      if (existing) {
        const idx = s.furniture.findIndex(f => f.id === existing.id);
        s.furniture[idx] = { ...s.furniture[idx], name, category, price, material, image };
      } else {
        s.furniture.unshift({
          id: 'furn-' + Date.now(),
          name, category, price, material, dimensions: 'Standard Atelier', image
        });
      }
      RoomifyStore.saveStore(s);
      renderAll();
      RoomifyApp.showToast('Furniture catalog updated!', 'success');
      return true;
    };
    crudModal?.show();
  }

  // Design Collections CRUD
  function renderCollections(store) {
    const tbody = document.getElementById('adminCollectionsTbody');
    tbody.innerHTML = store.designs.map(d => `
      <tr>
        <td><img src="${RoomifyApp.escapeHtml(d.image)}" class="admin-thumb" alt=""></td>
        <td class="fw-semibold">${RoomifyApp.escapeHtml(d.title)}</td>
        <td><span class="badge rounded-pill text-bg-light border">${RoomifyApp.escapeHtml(d.category)}</span></td>
        <td>${RoomifyApp.escapeHtml(d.room)}</td>
        <td>${RoomifyApp.formatCurrency(d.budget)}</td>
        <td>
          <button class="btn btn-sm ${d.featured ? 'btn-dark' : 'btn-outline-secondary'}" data-toggle-feat="${d.id}">
            ${d.featured ? 'Featured' : 'Standard'}
          </button>
        </td>
        <td>
          <button class="btn btn-sm btn-outline-dark me-1" data-edit-des="${d.id}"><i class="bi bi-pencil"></i></button>
          <button class="btn btn-sm btn-outline-danger" data-del-des="${d.id}"><i class="bi bi-trash"></i></button>
        </td>
      </tr>
    `).join('');

    tbody.querySelectorAll('[data-toggle-feat]').forEach(b => {
      b.addEventListener('click', () => {
        const s = RoomifyStore.getStore();
        const item = s.designs.find(x => x.id === b.dataset.toggleFeat);
        if (item) item.featured = !item.featured;
        RoomifyStore.saveStore(s);
        renderAll();
      });
    });

    tbody.querySelectorAll('[data-edit-des]').forEach(b => {
      b.addEventListener('click', () => openDesignModal(b.dataset.editDes));
    });

    tbody.querySelectorAll('[data-del-des]').forEach(b => {
      b.addEventListener('click', () => {
        const s = RoomifyStore.getStore();
        s.designs = s.designs.filter(x => x.id !== b.dataset.delDes);
        RoomifyStore.saveStore(s);
        renderAll();
        RoomifyApp.showToast('Collection removed.', 'info');
      });
    });
  }

  function openDesignModal(desId = null) {
    const store = RoomifyStore.getStore();
    const existing = desId ? store.designs.find(d => d.id === desId) : null;
    document.getElementById('adminCrudTitle').textContent = existing ? 'Edit Design Collection' : 'Add Design Collection';
    document.getElementById('adminCrudBody').innerHTML = `
      <div class="mb-3">
        <label class="form-label small fw-semibold">Collection Title</label>
        <input type="text" id="crudDesTitle" class="form-control form-control-luxury" value="${RoomifyApp.escapeHtml(existing?.title || '')}" required>
      </div>
      <div class="row g-2 mb-3">
        <div class="col-6">
          <label class="form-label small fw-semibold">Style</label>
          <select id="crudDesStyle" class="form-select form-select-luxury">
            ${['Modern', 'Minimalist', 'Luxury', 'Scandinavian', 'Traditional', 'Contemporary'].map(c =>
              `<option value="${c}" ${existing?.category === c ? 'selected' : ''}>${c}</option>`
            ).join('')}
          </select>
        </div>
        <div class="col-6">
          <label class="form-label small fw-semibold">Room</label>
          <select id="crudDesRoom" class="form-select form-select-luxury">
            ${store.roomCategories.map(r =>
              `<option value="${RoomifyApp.escapeHtml(r.slug)}" ${existing?.room === r.slug ? 'selected' : ''}>${RoomifyApp.escapeHtml(r.name)}</option>`
            ).join('')}
          </select>
        </div>
      </div>
      <div class="row g-2 mb-3">
        <div class="col-6">
          <label class="form-label small fw-semibold">Designer</label>
          <input type="text" id="crudDesDesigner" class="form-control form-control-luxury" value="${RoomifyApp.escapeHtml(existing?.designer || 'Sienna Moreau')}" required>
        </div>
        <div class="col-6">
          <label class="form-label small fw-semibold">Budget (USD)</label>
          <input type="number" id="crudDesBudget" class="form-control form-control-luxury" value="${existing?.budget || 14500}" required>
        </div>
      </div>
      <div class="mb-3">
        <label class="form-label small fw-semibold">Description</label>
        <textarea id="crudDesDesc" class="form-control form-control-luxury" rows="2">${RoomifyApp.escapeHtml(existing?.description || '')}</textarea>
      </div>
      <div class="mb-2">
        <label class="form-label small fw-semibold">Image URL</label>
        <input type="url" id="crudDesImg" class="form-control form-control-luxury" value="${RoomifyApp.escapeHtml(existing?.image || 'https://images.unsplash.com/photo-1688912741262-3722700fd39c?auto=format&fit=crop&w=1200&q=85')}" required>
      </div>
    `;

    currentCrudSubmit = () => {
      const title = document.getElementById('crudDesTitle').value.trim();
      const category = document.getElementById('crudDesStyle').value;
      const room = document.getElementById('crudDesRoom').value;
      const designer = document.getElementById('crudDesDesigner').value.trim();
      const budget = Number(document.getElementById('crudDesBudget').value);
      const description = document.getElementById('crudDesDesc').value.trim();
      const image = document.getElementById('crudDesImg').value.trim();
      if (!title || !designer || !image) return false;

      const s = RoomifyStore.getStore();
      if (existing) {
        const idx = s.designs.findIndex(d => d.id === existing.id);
        s.designs[idx] = { ...s.designs[idx], title, category, room, designer, budget, description, image };
      } else {
        s.designs.unshift({
          id: 'des-' + Date.now(),
          title, category, room, designer, area: '350 sq ft', budget,
          wallColor: 'sand-dune', flooring: 'white-oak', lighting: 'warm-chandelier',
          featured: true, image, description
        });
      }
      RoomifyStore.saveStore(s);
      renderAll();
      RoomifyApp.showToast('Design collection saved!', 'success');
      return true;
    };
    crudModal?.show();
  }

  // Users & Saved Designs
  function renderUsersAndSaved(store) {
    document.getElementById('adminUsersTbody').innerHTML = store.users.map(u => `
      <tr>
        <td>
          <div class="d-flex align-items-center gap-2">
            <img src="${RoomifyApp.escapeHtml(u.avatar)}" width="34" height="34" class="rounded-circle object-fit-cover" alt="">
            <div>
              <div class="fw-semibold">${RoomifyApp.escapeHtml(u.name)}</div>
              <div class="text-muted" style="font-size:0.75rem;">${RoomifyApp.escapeHtml(u.email)}</div>
            </div>
          </div>
        </td>
        <td><span class="badge rounded-pill ${u.role === 'admin' ? 'text-bg-dark' : 'text-bg-light border'}">${RoomifyApp.escapeHtml(u.role)}</span></td>
        <td>${RoomifyApp.escapeHtml(u.preferredStyle || 'Modern')}</td>
        <td class="text-muted">${RoomifyApp.escapeHtml(u.joinedAt)}</td>
      </tr>
    `).join('');

    document.getElementById('adminSavedTbody').innerHTML = store.savedDesigns.map(d => `
      <tr>
        <td class="fw-semibold">${RoomifyApp.escapeHtml(d.name)}</td>
        <td>${RoomifyApp.escapeHtml(d.roomName)}</td>
        <td><span class="badge rounded-pill text-bg-light border">${RoomifyApp.escapeHtml(d.theme)}</span></td>
        <td class="fw-bold">${RoomifyApp.formatCurrency(d.totalEstimate)}</td>
      </tr>
    `).join('');
  }

  // Enquiries
  function renderEnquiries(store) {
    const tbody = document.getElementById('adminEnquiriesTbody');
    tbody.innerHTML = store.enquiries.map(e => `
      <tr>
        <td>
          <div class="fw-semibold">${RoomifyApp.escapeHtml(e.name)}</div>
          <div class="text-muted" style="font-size:0.75rem;">${RoomifyApp.escapeHtml(e.email)}</div>
        </td>
        <td>
          <div class="fw-medium">${RoomifyApp.escapeHtml(e.subject)}</div>
          <div class="small text-muted">${RoomifyApp.escapeHtml(e.message)}</div>
        </td>
        <td class="text-muted">${RoomifyApp.escapeHtml(e.createdAt)}</td>
        <td>
          <select class="form-select form-select-sm" data-enq-status="${e.id}" style="min-width:120px;">
            ${['New', 'In Review', 'Resolved'].map(st =>
              `<option value="${st}" ${e.status === st ? 'selected' : ''}>${st}</option>`
            ).join('')}
          </select>
        </td>
        <td>
          <button class="btn btn-sm btn-outline-danger" data-del-enq="${e.id}"><i class="bi bi-trash"></i></button>
        </td>
      </tr>
    `).join('');

    tbody.querySelectorAll('[data-enq-status]').forEach(sel => {
      sel.addEventListener('change', () => {
        const s = RoomifyStore.getStore();
        const item = s.enquiries.find(x => x.id === sel.dataset.enqStatus);
        if (item) item.status = sel.value;
        RoomifyStore.saveStore(s);
        renderOverview(s);
        RoomifyApp.showToast(`Enquiry status updated to ${sel.value}.`, 'info');
      });
    });

    tbody.querySelectorAll('[data-del-enq]').forEach(btn => {
      btn.addEventListener('click', () => {
        const s = RoomifyStore.getStore();
        s.enquiries = s.enquiries.filter(x => x.id !== btn.dataset.delEnq);
        RoomifyStore.saveStore(s);
        renderAll();
        RoomifyApp.showToast('Enquiry deleted.', 'info');
      });
    });
  }

  // Wire buttons
  document.getElementById('addCategoryBtn')?.addEventListener('click', () => openCategoryModal());
  document.getElementById('addFurnitureBtn')?.addEventListener('click', () => openFurnitureModal());
  document.getElementById('addDesignBtn')?.addEventListener('click', () => openDesignModal());

  document.getElementById('adminCrudForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (currentCrudSubmit && currentCrudSubmit()) {
      crudModal?.hide();
    } else {
      RoomifyApp.showToast('Please fill all required fields cleanly.', 'warning');
    }
  });

  document.getElementById('resetDemoDataBtn')?.addEventListener('click', () => {
    RoomifyStore.resetDemoData();
    renderAll();
    RoomifyApp.showToast('Demo dataset restored to defaults.', 'info');
  });

  renderAll();
});
