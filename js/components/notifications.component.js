// ============================================
// Come Bien UCV — Notifications Panel
// Slide-in panel with contextual notifications.
// ============================================

const Notifications = {
  _el: null,

  toggle() {
    if (this._el) { this.close(); return; }
    this.open();
  },

  open() {
    const items = NotificationsService.getAll();

    const el = document.createElement('div');
    el.className = 'notifications-backdrop';
    el.innerHTML = `
      <div class="notifications-panel" role="dialog" aria-label="Notificaciones">
        <div class="notifications-head">
          <h3>Notificaciones</h3>
          <button class="notif-close" aria-label="Cerrar" onclick="Notifications.close()">
            <i class="bi bi-x-lg"></i>
          </button>
        </div>
        <div class="notifications-body">
          ${items.length ? items.map(n => `
            <div class="notif-item ${n.read ? '' : 'unread'}" onclick="Notifications.go('${n.hash}')">
              <div class="notif-icon">${n.icon}</div>
              <div class="notif-text">
                <div class="notif-title">${n.title}</div>
                <div class="notif-body">${n.body}</div>
              </div>
              ${n.read ? '' : '<span class="notif-dot"></span>'}
            </div>
          `).join('') : `
            <div class="empty-state" style="padding:var(--space-10) var(--space-4)">
              <div class="empty-icon">🔔</div>
              <p>Sin notificaciones por ahora.</p>
            </div>`}
        </div>
      </div>`;

    document.body.appendChild(el);
    this._el = el;
    requestAnimationFrame(() => el.classList.add('active'));

    el.addEventListener('click', (e) => { if (e.target === el) this.close(); });

    // Mark read shortly after opening so the badge clears.
    setTimeout(() => {
      NotificationsService.markAllRead();
      if (typeof Navbar !== 'undefined') Navbar.refresh();
    }, 800);
  },

  go(hash) {
    this.close();
    if (hash) Router.navigate(hash);
  },

  close() {
    if (!this._el) return;
    const el = this._el;
    this._el = null;
    el.classList.remove('active');
    setTimeout(() => el.remove(), 280);
  }
};
