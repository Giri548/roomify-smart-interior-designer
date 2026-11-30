/* ==========================================================================
   Roomify – User Profile, Avatar Upload Preview & Saved Designs
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('profileMainContainer');
  if (!container) return;

  const PRESET_AVATARS = [
    'https://randomuser.me/api/portraits/women/44.jpg',
    'https://randomuser.me/api/portraits/men/32.jpg',
    'https://randomuser.me/api/portraits/women/68.jpg'
  ];

  function renderProfile() {
    const user = RoomifyStore.getCurrentUser();
    if (!user) {
      container.innerHTML = `
        <div class="luxury-card p-5 text-center mx-auto" style="max-width: 560px;">
          <i class="bi bi-person-lock fs-1 text-muted mb-3 d-block"></i>
          <h3 class="mb-2">Sign in to view your profile</h3>
          <p class="text-muted mb-4">Log in with your personal credentials or jump straight into our curated Demo Client account.</p>
          <div class="d-flex flex-wrap justify-content-center gap-3">
            <a href="login.html?redirect=profile.html" class="btn btn-luxury-dark px-4">Sign In</a>
            <button type="button" id="quickDemoClientBtn" class="btn btn-luxury-gold px-4">Continue as Demo Client</button>
          </div>
        </div>
      `;
      document.getElementById('quickDemoClientBtn')?.addEventListener('click', () => {
        RoomifyStore.login('claire@roomify.design', 'Claire@123');
        RoomifyApp.renderNavbar();
        renderProfile();
        RoomifyApp.showToast('Signed in as Claire Laurent (Demo Client).', 'success');
      });
      return;
    }

    const savedDesigns = RoomifyStore.getUserDesigns(user.id);
    let pendingAvatar = user.avatar;

    container.innerHTML = `
      <div class="row g-4">
        <!-- Left Summary Card -->
        <div class="col-lg-4">
          <div class="luxury-card p-4 text-center">
            <div class="position-relative d-inline-block mb-3">
              <img src="${RoomifyApp.escapeHtml(user.avatar)}" id="profileAvatarPreview" alt="${RoomifyApp.escapeHtml(user.name)}"
                   class="rounded-circle object-fit-cover border border-3" style="width:128px;height:128px;border-color: var(--accent-gold) !important;">
            </div>
            <h3 class="mb-1">${RoomifyApp.escapeHtml(user.name)}</h3>
            <p class="small text-muted mb-2">${RoomifyApp.escapeHtml(user.email)}</p>
            <span class="eyebrow-tag mb-3">${RoomifyApp.escapeHtml(user.preferredStyle)}</span>
            <p class="small text-muted mb-4">${RoomifyApp.escapeHtml(user.bio || '')}</p>

            <div class="row g-2 p-3 rounded-3 mb-4 text-start small" style="background: var(--bg-cream);">
              <div class="col-6">
                <div class="text-muted">Location</div>
                <div class="fw-semibold">${RoomifyApp.escapeHtml(user.location || 'Studio Member')}</div>
              </div>
              <div class="col-6">
                <div class="text-muted">Saved Designs</div>
                <div class="fw-semibold">${savedDesigns.length} concepts</div>
              </div>
              <div class="col-12 pt-2 border-top" style="border-color: var(--border-subtle) !important;">
                <span class="text-muted">Member since: </span>
                <strong>${RoomifyApp.escapeHtml(user.joinedAt)}</strong>
              </div>
            </div>

            <div class="d-grid gap-2">
              <a href="studio.html" class="btn btn-luxury-dark">Open Design Studio</a>
              <button type="button" id="profileLogoutBtn" class="btn btn-outline-danger rounded-pill">
                <i class="bi bi-box-arrow-right me-1"></i> Sign Out
              </button>
            </div>
          </div>
        </div>

        <!-- Right Edit Form + Saved Designs -->
        <div class="col-lg-8">
          <div class="luxury-card p-4 p-lg-5 mb-4">
            <h4 class="mb-1">Edit Profile &amp; Portrait</h4>
            <p class="small text-muted mb-4">Update your contact details, design preferences, or upload a new profile picture with live preview.</p>

            <form id="editProfileForm" novalidate>
              <div class="row g-3">
                <div class="col-md-6">
                  <label for="profName" class="form-label small fw-semibold">Full Name</label>
                  <input type="text" class="form-control form-control-luxury" id="profName" value="${RoomifyApp.escapeHtml(user.name)}" required>
                  <div class="invalid-feedback">Name must be at least 2 characters.</div>
                </div>
                <div class="col-md-6">
                  <label for="profEmail" class="form-label small fw-semibold">Email Address</label>
                  <input type="email" class="form-control form-control-luxury" id="profEmail" value="${RoomifyApp.escapeHtml(user.email)}" required>
                  <div class="invalid-feedback">Enter a valid email address.</div>
                </div>
                <div class="col-md-6">
                  <label for="profLocation" class="form-label small fw-semibold">City / Studio Location</label>
                  <input type="text" class="form-control form-control-luxury" id="profLocation" value="${RoomifyApp.escapeHtml(user.location || '')}">
                </div>
                <div class="col-md-6">
                  <label for="profStyle" class="form-label small fw-semibold">Preferred Aesthetic</label>
                  <select class="form-select form-select-luxury" id="profStyle">
                    ${['Warm Luxury', 'Modern', 'Minimalist', 'Scandinavian', 'Contemporary', 'Traditional'].map(s =>
                      `<option value="${s}" ${user.preferredStyle === s ? 'selected' : ''}>${s}</option>`
                    ).join('')}
                  </select>
                </div>
                <div class="col-12">
                  <label for="profBio" class="form-label small fw-semibold">Design Bio</label>
                  <textarea class="form-control form-control-luxury" id="profBio" rows="2">${RoomifyApp.escapeHtml(user.bio || '')}</textarea>
                </div>

                <!-- Profile Picture Upload & Presets -->
                <div class="col-12">
                  <label class="form-label small fw-semibold">Profile Picture Preview</label>
                  <div class="d-flex flex-wrap align-items-center gap-3 p-3 rounded-3" style="background: var(--bg-cream); border: 1px solid var(--border-subtle);">
                    <div class="d-flex gap-2">
                      ${PRESET_AVATARS.map(av => `
                        <button type="button" class="btn p-0 rounded-circle border-2 overflow-hidden preset-avatar-btn" data-avatar="${av}" style="width:46px;height:46px;">
                          <img src="${av}" class="w-100 h-100 object-fit-cover" alt="Preset portrait">
                        </button>
                      `).join('')}
                    </div>
                    <div class="vr d-none d-sm-block"></div>
                    <div class="flex-grow-1">
                      <input type="file" id="profAvatarUpload" class="form-control form-control-sm" accept="image/*">
                    </div>
                  </div>
                </div>
              </div>

              <div class="mt-4 d-flex justify-content-end">
                <button type="submit" class="btn btn-luxury-dark px-4">Save Profile Changes</button>
              </div>
            </form>
          </div>

          <!-- Saved Designs Preview -->
          <div class="luxury-card p-4 p-lg-5">
            <div class="d-flex justify-content-between align-items-center mb-3">
              <h4 class="mb-0">My Saved Designs (${savedDesigns.length})</h4>
              <a href="my-designs.html" class="small fw-semibold" style="color: var(--accent-bronze);">Manage All &rarr;</a>
            </div>
            <div class="row g-3">
              ${savedDesigns.length ? savedDesigns.slice(0, 4).map(d => `
                <div class="col-md-6">
                  <div class="p-3 rounded-3 border d-flex gap-3 align-items-center bg-white">
                    <img src="${RoomifyApp.escapeHtml(d.previewImage)}" width="76" height="62" class="rounded object-fit-cover flex-shrink-0" alt="">
                    <div class="min-width-0 flex-grow-1">
                      <div class="fw-semibold small text-truncate">${RoomifyApp.escapeHtml(d.name)}</div>
                      <div class="text-muted" style="font-size:0.75rem;">${RoomifyApp.escapeHtml(d.roomName)} · ${RoomifyApp.escapeHtml(d.theme)}</div>
                      <a href="studio.html?designId=${encodeURIComponent(d.id)}" class="small fw-semibold" style="color: var(--accent-bronze);">Open in Studio</a>
                    </div>
                  </div>
                </div>
              `).join('') : '<div class="col-12 small text-muted">No saved designs yet. <a href="studio.html" class="fw-semibold">Create your first room!</a></div>'}
            </div>
          </div>
        </div>
      </div>
    `;

    const previewImg = document.getElementById('profileAvatarPreview');

    document.querySelectorAll('.preset-avatar-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        pendingAvatar = btn.dataset.avatar;
        previewImg.src = pendingAvatar;
      });
    });

    document.getElementById('profAvatarUpload')?.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        pendingAvatar = ev.target.result;
        previewImg.src = pendingAvatar;
      };
      reader.readAsDataURL(file);
    });

    document.getElementById('editProfileForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const nameEl = document.getElementById('profName');
      const emailEl = document.getElementById('profEmail');
      const name = nameEl.value.trim();
      const email = emailEl.value.trim();

      if (name.length < 2) {
        nameEl.classList.add('is-invalid');
        return;
      }
      nameEl.classList.remove('is-invalid');

      if (!email || !email.includes('@')) {
        emailEl.classList.add('is-invalid');
        return;
      }
      emailEl.classList.remove('is-invalid');

      RoomifyStore.updateUserProfile(user.id, {
        name,
        email,
        location: document.getElementById('profLocation').value.trim(),
        preferredStyle: document.getElementById('profStyle').value,
        bio: document.getElementById('profBio').value.trim(),
        avatar: pendingAvatar
      });

      RoomifyApp.renderNavbar();
      renderProfile();
      RoomifyApp.showToast('Profile updated successfully!', 'success');
    });

    document.getElementById('profileLogoutBtn')?.addEventListener('click', () => {
      RoomifyStore.logout();
      RoomifyApp.renderNavbar();
      RoomifyApp.showToast('You have been logged out.', 'info');
      setTimeout(() => { window.location.href = 'index.html'; }, 600);
    });
  }

  renderProfile();
});
