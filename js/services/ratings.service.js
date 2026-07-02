// ============================================
// Come Bien UCV — Ratings Service
// Local star ratings + mini reviews per dish.
// Display average blends a stable seeded base
// with the student's own rating.
// ============================================

const RatingsService = {
  STORAGE_KEY: 'comebien_ratings',

  _get() {
    try {
      return JSON.parse(localStorage.getItem(this.STORAGE_KEY)) || {};
    } catch { return {}; }
  },

  _save(data) {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(data));
  },

  getRating(dishId) {
    return this._get()[dishId] || null;
  },

  setRating(dishId, stars, review = '') {
    const data = this._get();
    data[dishId] = { stars, review: (review || '').trim(), at: new Date().toISOString() };
    this._save(data);
  },

  clearRating(dishId) {
    const data = this._get();
    delete data[dishId];
    this._save(data);
  },

  // Stable pseudo-base derived from the dish id (so cards look populated).
  _seed(dishId) {
    let h = 0;
    for (let i = 0; i < dishId.length; i++) h = (h * 31 + dishId.charCodeAt(i)) >>> 0;
    const base = 3.8 + (h % 12) / 10;       // 3.8 – 4.9
    const count = 8 + (h % 92);             // 8 – 99
    return { base: Math.min(4.9, base), count };
  },

  /** { avg, count, mine } — mine is the user's own star value or null. */
  getDisplayRating(dishId) {
    const { base, count } = this._seed(dishId);
    const mine = this.getRating(dishId);
    if (!mine) return { avg: base, count, mine: null };
    const avg = (base * count + mine.stars) / (count + 1);
    return { avg: Math.round(avg * 10) / 10, count: count + 1, mine: mine.stars };
  }
};
