// ============================================
// Come Bien UCV — Generic Modal / Bottom-Sheet
// Reusable backdrop + animated panel.
// ============================================

const Modal = {
  _el: null,
  _onClose: null,

  /**
   * open({ title, body, actions, onClose, size })
   * body/actions are HTML strings. Returns the panel element.
   */
  open({ title = '', body = '', actions = '', onClose = null, size = '' } = {}) {
    this.close(true);
    this._onClose = onClose;

    const el = document.createElement('div');
    el.className = 'modal-backdrop';
    el.innerHTML = `
      <div class="modal-content ${size}" role="dialog" aria-modal="true">
        <div class="modal-handle"></div>
        ${title ? `<h3 class="modal-title">${title}</h3>` : ''}
        <div class="modal-body">${body}</div>
        ${actions ? `<div class="modal-actions">${actions}</div>` : ''}
      </div>`;
    document.body.appendChild(el);
    this._el = el;

    // trigger enter transition
    requestAnimationFrame(() => el.classList.add('active'));

    el.addEventListener('click', (e) => {
      if (e.target === el) this.close();
    });
    this._escHandler = (e) => { if (e.key === 'Escape') this.close(); };
    document.addEventListener('keydown', this._escHandler);

    return el.querySelector('.modal-content');
  },

  close(immediate = false) {
    if (!this._el) return;
    const el = this._el;
    this._el = null;
    if (this._escHandler) { document.removeEventListener('keydown', this._escHandler); this._escHandler = null; }
    const cb = this._onClose; this._onClose = null;
    if (immediate) { el.remove(); if (cb) cb(); return; }
    el.classList.remove('active');
    setTimeout(() => { el.remove(); if (cb) cb(); }, 300);
  }
};
