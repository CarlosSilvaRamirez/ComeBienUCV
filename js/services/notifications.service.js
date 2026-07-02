// ============================================
// Come Bien UCV — Notifications Service
// Context-aware local notifications (meal time,
// tip of the week, activity streak). Read state
// persisted in LocalStorage.
// ============================================

const NotificationsService = {
  READ_KEY: 'comebien_notifs_read',

  _readIds() {
    try { return JSON.parse(localStorage.getItem(this.READ_KEY)) || []; }
    catch { return []; }
  },

  _saveReadIds(ids) {
    localStorage.setItem(this.READ_KEY, JSON.stringify(ids));
  },

  /** Build the current contextual notification list. */
  getAll() {
    const list = [];
    const meal = Helpers.getCurrentMealTime();
    const mealInfo = Helpers.getMealTimeLabel(meal);
    const openCount = (typeof Helpers.getOpenRestaurantsCount === 'function')
      ? Helpers.getOpenRestaurantsCount() : 0;

    list.push({
      id: `meal-${meal}`,
      icon: mealInfo.emoji,
      title: `${mealInfo.label} disponible`,
      body: `Ya puedes ver el menú de ${mealInfo.label.toLowerCase()} · ${openCount} restaurantes abiertos.`,
      hash: '#/restaurants'
    });

    // Tip of the week (stable per ISO week)
    if (typeof TIPS !== 'undefined' && TIPS.length) {
      const week = this._weekNumber();
      const tip = TIPS[week % TIPS.length];
      list.push({
        id: `tip-week-${week}`,
        icon: tip.icon,
        title: 'Tip de la semana',
        body: tip.title,
        hash: '#/tips'
      });
    }

    // Activity streak
    const full = (typeof AuthService !== 'undefined') ? AuthService.getFullUser() : null;
    if (full?.createdAt) {
      const days = Helpers.daysSince(full.createdAt);
      list.push({
        id: `streak-${days}`,
        icon: '🔥',
        title: `¡${days} ${days === 1 ? 'día' : 'días'} comiendo bien!`,
        body: 'Sigue así, tu cuerpo y tu mente lo agradecen.',
        hash: '#/profile'
      });
    }

    const read = this._readIds();
    return list.map(n => ({ ...n, read: read.includes(n.id) }));
  },

  getUnreadCount() {
    return this.getAll().filter(n => !n.read).length;
  },

  markAllRead() {
    const ids = this.getAll().map(n => n.id);
    const read = Array.from(new Set([...this._readIds(), ...ids]));
    this._saveReadIds(read);
  },

  _weekNumber() {
    const d = new Date();
    const start = new Date(d.getFullYear(), 0, 1);
    return Math.floor((d - start) / (7 * 24 * 60 * 60 * 1000));
  }
};
