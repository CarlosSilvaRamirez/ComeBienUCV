// ============================================
// Come Bien UCV — Preferences Service
// Nutritional goal + theme (light/dark/auto).
// Single source of truth in LocalStorage.
// ============================================

const PreferencesService = {
  STORAGE_KEY: 'comebien_prefs',

  GOALS: {
    balanced: { id: 'balanced', label: 'Equilibrado', emoji: '⚖️', desc: 'Un poco de todo, bien balanceado.' },
    protein:  { id: 'protein',  label: 'Más proteína', emoji: '💪', desc: 'Prioriza platos altos en proteína.' },
    light:    { id: 'light',    label: 'Bajo en calorías', emoji: '🥗', desc: 'Opciones ligeras y frescas.' },
    budget:   { id: 'budget',   label: 'Económico', emoji: '💰', desc: 'Lo más rico al mejor precio.' }
  },

  _get() {
    try {
      return JSON.parse(localStorage.getItem(this.STORAGE_KEY)) || {};
    } catch { return {}; }
  },

  _save(prefs) {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(prefs));
  },

  getGoal() {
    return this._get().goal || 'balanced';
  },

  setGoal(goal) {
    const prefs = this._get();
    prefs.goal = goal;
    this._save(prefs);
  },

  getGoalInfo(goal) {
    return this.GOALS[goal || this.getGoal()] || this.GOALS.balanced;
  },

  getAllergies() {
    const a = this._get().allergies;
    return Array.isArray(a) ? a : [];
  },

  setAllergies(list) {
    const prefs = this._get();
    prefs.allergies = Array.isArray(list) ? list : [];
    this._save(prefs);
  },

  toggleAllergy(key) {
    const cur = this.getAllergies();
    const next = cur.includes(key) ? cur.filter(k => k !== key) : [...cur, key];
    this.setAllergies(next);
    return next.includes(key);
  },

  getTheme() {
    // Migrate legacy theme stored on user profile, if any.
    const prefs = this._get();
    if (prefs.theme) return prefs.theme;
    const full = (typeof AuthService !== 'undefined') ? AuthService.getFullUser() : null;
    return full?.theme || 'light';
  },

  setTheme(theme) {
    const prefs = this._get();
    prefs.theme = theme;
    this._save(prefs);
    this.applyTheme();
    if (typeof AuthService !== 'undefined' && AuthService.isAuthenticated()) {
      AuthService.updateProfile({ theme });
    }
  },

  applyTheme() {
    document.documentElement.dataset.theme = this.getTheme();
  }
};
