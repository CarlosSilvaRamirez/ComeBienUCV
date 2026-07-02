// ============================================
// Come Bien UCV — Profile Page
// ============================================

const ProfilePage = {
  avatarEmojis: [
    '🐯', '🦁', '🐻', '🐼', '🐨', '🐰', '🦊', '🐱', '🐶', '🐸',
    '🦄', '🐲', '🦋', '🌺', '🌻', '🌟', '⭐', '🎓', '📚', '💪',
    '🧠', '❤️', '🔥', '🎯', '🏆', '👑', '🎭', '🎨', '🎵', '🌈'
  ],
  avatarColors: [
    '#EF4444', '#F97316', '#F59E0B', '#84CC16', '#22C55E', '#14B8A6',
    '#06B6D4', '#3B82F6', '#6366F1', '#8B5CF6', '#A855F7', '#EC4899',
    '#1A3A74', '#8B1A2B', '#0F172A', '#6B7280'
  ],

  render() {
    const user = AuthService.getCurrentUser();
    const fullUser = AuthService.getFullUser();
    if (!user) { Router.navigate('#/login'); return ''; }

    const favCount = FavoritesService.getFavoritesCount();
    const daysActive = Helpers.daysSince(fullUser?.createdAt);
    const estimatedSavings = Math.floor(favCount * 3.5 + daysActive * 2);
    const avatarColor = fullUser?.avatarColor || '#1A3A74';
    const goal = PreferencesService.getGoal();
    const theme = PreferencesService.getTheme();
    const allergies = PreferencesService.getAllergies();

    const goalChips = Object.values(PreferencesService.GOALS).map(g => `
      <button class="chip ${goal === g.id ? 'active' : ''}" data-goal="${g.id}"
              onclick="ProfilePage.setGoal('${g.id}')">${g.emoji} ${g.label}</button>`).join('');

    const themeChips = [
      { id: 'light', label: '☀️ Claro' },
      { id: 'dark', label: '🌙 Oscuro' },
      { id: 'auto', label: '🌗 Auto' }
    ].map(t => `<button class="chip ${theme === t.id ? 'active' : ''}" data-theme="${t.id}"
              onclick="ProfilePage.setTheme('${t.id}')">${t.label}</button>`).join('');

    return `
      <div class="profile-page">
        <!-- Header -->
        <div class="profile-header hero-animated">
          <div class="hero-blobs" aria-hidden="true"><span class="hero-blob b1"></span><span class="hero-blob b2"></span></div>
          <div>
            <div class="profile-avatar" id="profile-avatar-display"
                 style="background:${avatarColor}; cursor:pointer; border-color:rgba(255,255,255,0.5)"
                 role="button" tabindex="0" onclick="ProfilePage.showAvatarPicker()">
              ${user.avatar || '🐯'}
              <div class="avatar-edit-dot">✏️</div>
            </div>
            <div class="profile-info">
              <div class="profile-name">${Helpers.escapeHtml(user.name)}</div>
              <div class="profile-career">Estudiante UCV · ${Helpers.escapeHtml(user.career || 'Nutrición')}</div>
              <span class="profile-badge"><i class="bi bi-check-circle-fill"></i> Plan Universitario</span>
            </div>
          </div>
          <div class="profile-ucv-logo">
            <img src="assets/images/logo-main.svg" alt="UCV" onerror="this.outerHTML='<span style=\\'font-size:1.5rem\\'>🛡️</span>'">
          </div>
        </div>

        <!-- Body -->
        <div class="profile-body container-app">
          <div class="profile-grid">
            <!-- LEFT: stats -->
            <div class="profile-col reveal-left">
              <div class="stats-bar stats-bar-light">
                <div class="stat-card"><div class="stat-value" data-count="${daysActive}">0</div><div class="stat-label">Días activa</div></div>
                <div class="stat-card"><div class="stat-value" data-count="${favCount}">0</div><div class="stat-label">Favoritos</div></div>
                <div class="stat-card"><div class="stat-value" data-count="${estimatedSavings}" data-count-prefix="S/.">0</div><div class="stat-label">Ahorrado</div></div>
              </div>

              <!-- Goal selector -->
              <div class="settings-block mt-4">
                <div class="settings-block-head"><span class="setting-icon">🎯</span> Mi objetivo nutricional</div>
                <p class="settings-block-hint">Personaliza tus recomendaciones en Inicio.</p>
                <div class="chips">${goalChips}</div>
              </div>

              <!-- Theme selector -->
              <div class="settings-block mt-4">
                <div class="settings-block-head"><span class="setting-icon">🎨</span> Apariencia</div>
                <div class="chips">${themeChips}</div>
              </div>

              <!-- Allergies -->
              <div class="settings-block mt-4">
                <div class="settings-block-head"><span class="setting-icon">⚠️</span> Mis alergias</div>
                <p class="settings-block-hint">Te avisaremos si un plato contiene alguno de estos alimentos.</p>
                <div class="chips">
                  ${Object.entries(Helpers.ALLERGENS).map(([key, a]) => `
                    <button class="chip ${allergies.includes(key) ? 'active' : ''}" data-allergy="${key}"
                            onclick="ProfilePage.toggleAllergy('${key}')">${a.emoji} ${a.label}</button>`).join('')}
                </div>
              </div>
            </div>

            <!-- RIGHT: settings -->
            <div class="profile-col reveal-right">
              <div class="settings-list">
                <div class="settings-item" onclick="ProfilePage.showAvatarPicker()">
                  <div class="setting-left"><span class="setting-icon">🖼️</span><span class="setting-label">Personalizar avatar</span></div>
                  <span class="setting-arrow"><i class="bi bi-chevron-right"></i></span>
                </div>

                <div class="settings-item" onclick="ProfilePage.toggleNotifications()">
                  <div class="setting-left"><span class="setting-icon">🔔</span><span class="setting-label">Notificaciones</span></div>
                  <label class="toggle-switch" onclick="event.stopPropagation()">
                    <input type="checkbox" id="notifications-toggle" ${fullUser?.notifications !== false ? 'checked' : ''}
                           onchange="ProfilePage.toggleNotifications()">
                    <span class="toggle-slider"></span>
                  </label>
                </div>

                <div class="settings-item" onclick="Router.navigate('#/favorites')">
                  <div class="setting-left"><span class="setting-icon">📊</span><span class="setting-label">Mi historial</span></div>
                  <span class="setting-arrow"><i class="bi bi-chevron-right"></i></span>
                </div>

                <div class="settings-item" onclick="Router.navigate('#/search')">
                  <div class="setting-left"><span class="setting-icon">🔍</span><span class="setting-label">Buscar y filtrar</span></div>
                  <span class="setting-arrow"><i class="bi bi-chevron-right"></i></span>
                </div>

                <div class="settings-item" onclick="ProfilePage.showPasswordModal()">
                  <div class="setting-left"><span class="setting-icon">🔒</span><span class="setting-label">Cambiar contraseña</span></div>
                  <span class="setting-arrow"><i class="bi bi-chevron-right"></i></span>
                </div>
              </div>

              <div class="logout-btn">
                <button class="btn-ucv btn-danger-outline btn-block" onclick="ProfilePage.logout()">
                  <i class="bi bi-box-arrow-left"></i> Cerrar sesión
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Avatar Picker Modal -->
      <div class="modal-backdrop" id="avatar-modal">
        <div class="modal-content" style="max-height:75vh">
          <div class="modal-handle"></div>
          <h3 class="mb-4" style="font-size:var(--text-lg)">🎨 Personalizar avatar</h3>
          <div class="text-center mb-4">
            <div id="avatar-preview" style="width:80px;height:80px;border-radius:50%;margin:0 auto;display:flex;align-items:center;justify-content:center;font-size:2.5rem;border:3px solid var(--border-color);transition:all 0.3s ease;background:${avatarColor}">
              ${user.avatar || '🐯'}
            </div>
          </div>
          <p class="text-sm fw-semibold mb-2">Elige un emoji</p>
          <div style="display:grid;grid-template-columns:repeat(6,1fr);gap:8px;margin-bottom:var(--space-4)">
            ${this.avatarEmojis.map(emoji => `
              <button onclick="ProfilePage.selectEmoji('${emoji}')" class="avatar-emoji-btn"
                      style="width:44px;height:44px;border-radius:var(--radius-md);border:2px solid var(--border-light);background:var(--bg-card);font-size:1.4rem;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all 0.15s ease"
                      data-emoji="${emoji}">${emoji}</button>`).join('')}
          </div>
          <p class="text-sm fw-semibold mb-2">Color de fondo</p>
          <div style="display:grid;grid-template-columns:repeat(8,1fr);gap:8px;margin-bottom:var(--space-6)">
            ${this.avatarColors.map(color => `
              <button onclick="ProfilePage.selectColor('${color}')" class="avatar-color-btn"
                      style="width:36px;height:36px;border-radius:50%;background:${color};border:3px solid transparent;cursor:pointer;transition:all 0.15s ease"
                      data-color="${color}"></button>`).join('')}
          </div>
          <div class="flex gap-3">
            <button class="btn-ucv btn-ghost flex-1" onclick="ProfilePage.closeAvatarPicker()">Cancelar</button>
            <button class="btn-ucv btn-primary flex-1" onclick="ProfilePage.saveAvatar()">Guardar</button>
          </div>
        </div>
      </div>
    `;
  },

  _tempEmoji: null,
  _tempColor: null,

  setGoal(goal) {
    PreferencesService.setGoal(goal);
    document.querySelectorAll('.chip[data-goal]').forEach(c => c.classList.toggle('active', c.dataset.goal === goal));
    Toast.success(`Objetivo: ${PreferencesService.getGoalInfo(goal).label} ${PreferencesService.getGoalInfo(goal).emoji}`);
  },

  setTheme(theme) {
    PreferencesService.setTheme(theme);
    document.querySelectorAll('.chip[data-theme]').forEach(c => c.classList.toggle('active', c.dataset.theme === theme));
    const labels = { light: 'Modo claro ☀️', dark: 'Modo oscuro 🌙', auto: 'Modo automático 🌗' };
    Toast.success(labels[theme] || 'Tema actualizado');
  },

  toggleAllergy(key) {
    const now = PreferencesService.toggleAllergy(key);
    const btn = document.querySelector(`.chip[data-allergy="${key}"]`);
    if (btn) btn.classList.toggle('active', now);
    const info = Helpers.ALLERGENS[key];
    Toast.success(now ? `Alergia a ${info.label} añadida ⚠️` : `${info.label} eliminado`);
  },

  showPasswordModal() {
    Modal.open({
      title: '🔒 Cambiar contraseña',
      body: `
        <form id="pw-form" onsubmit="return false">
          <div class="form-group">
            <label for="pw-current">Contraseña actual</label>
            <input type="password" class="form-control-ucv" id="pw-current" autocomplete="current-password" placeholder="Tu contraseña actual">
          </div>
          <div class="form-group">
            <label for="pw-new">Nueva contraseña</label>
            <input type="password" class="form-control-ucv" id="pw-new" autocomplete="new-password" placeholder="Mínimo 6 caracteres">
          </div>
          <div class="form-group" style="margin-bottom:0">
            <label for="pw-confirm">Confirmar nueva contraseña</label>
            <input type="password" class="form-control-ucv" id="pw-confirm" autocomplete="new-password" placeholder="Repite la nueva contraseña">
          </div>
          <div class="form-error" id="pw-error" style="margin-top:var(--space-2)"></div>
        </form>`,
      actions: `
        <button class="btn-ucv btn-ghost" onclick="Modal.close()">Cancelar</button>
        <button class="btn-ucv btn-primary" id="pw-save" onclick="ProfilePage.submitPassword()">Guardar</button>`
    });
  },

  async submitPassword() {
    const cur = document.getElementById('pw-current').value;
    const nw = document.getElementById('pw-new').value;
    const cf = document.getElementById('pw-confirm').value;
    const err = document.getElementById('pw-error');
    const show = (m) => { if (err) { err.textContent = m; err.classList.add('visible'); } };
    if (err) { err.textContent = ''; err.classList.remove('visible'); }

    if (!cur || !nw) return show('Completa todos los campos.');
    if (nw.length < 6) return show('La nueva contraseña debe tener al menos 6 caracteres.');
    if (nw !== cf) return show('Las contraseñas no coinciden.');

    const btn = document.getElementById('pw-save');
    if (btn) btn.classList.add('btn-loading');
    const result = await AuthService.changePassword(cur, nw);
    if (btn) btn.classList.remove('btn-loading');

    if (result.success) {
      Modal.close();
      Toast.success('Contraseña actualizada 🔒');
    } else {
      show(result.error);
    }
  },

  showAvatarPicker() {
    const user = AuthService.getCurrentUser();
    const fullUser = AuthService.getFullUser();
    this._tempEmoji = user?.avatar || '🐯';
    this._tempColor = fullUser?.avatarColor || '#1A3A74';
    const modal = document.getElementById('avatar-modal');
    if (modal) modal.classList.add('active');
  },

  closeAvatarPicker() {
    const modal = document.getElementById('avatar-modal');
    if (modal) modal.classList.remove('active');
  },

  selectEmoji(emoji) {
    this._tempEmoji = emoji;
    const preview = document.getElementById('avatar-preview');
    if (preview) preview.textContent = emoji;
    document.querySelectorAll('.avatar-emoji-btn').forEach(btn => {
      const on = btn.dataset.emoji === emoji;
      btn.style.borderColor = on ? 'var(--primary-500)' : 'var(--border-light)';
      btn.style.background = on ? 'var(--primary-50)' : 'var(--bg-card)';
    });
  },

  selectColor(color) {
    this._tempColor = color;
    const preview = document.getElementById('avatar-preview');
    if (preview) preview.style.background = color;
    document.querySelectorAll('.avatar-color-btn').forEach(btn => {
      btn.style.borderColor = btn.dataset.color === color ? 'var(--text-primary)' : 'transparent';
    });
  },

  saveAvatar() {
    AuthService.updateProfile({ avatar: this._tempEmoji, avatarColor: this._tempColor });
    const display = document.getElementById('profile-avatar-display');
    if (display) {
      display.style.background = this._tempColor;
      display.innerHTML = `${this._tempEmoji}<div class="avatar-edit-dot">✏️</div>`;
    }
    Navbar.refresh();
    this.closeAvatarPicker();
    Toast.success('¡Avatar actualizado! 🎨');
    Helpers.showConfetti();
  },

  toggleNotifications() {
    const toggle = document.getElementById('notifications-toggle');
    const enabled = toggle ? toggle.checked : true;
    AuthService.updateProfile({ notifications: enabled });
    Toast.success(enabled ? 'Notificaciones activadas 🔔' : 'Notificaciones desactivadas 🔕');
  },

  logout() {
    if (confirm('¿Seguro que quieres cerrar sesión?')) {
      AuthService.logout();
      Toast.info('Sesión cerrada. ¡Hasta pronto! 👋');
      Router.navigate('#/landing');
    }
  },

  afterRender() {
    const modal = document.getElementById('avatar-modal');
    if (modal) {
      modal.addEventListener('click', (e) => { if (e.target === modal) this.closeAvatarPicker(); });
    }
  }
};
