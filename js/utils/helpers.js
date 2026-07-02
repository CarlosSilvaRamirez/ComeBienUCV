// ============================================
// Come Bien UCV — Utility Helpers
// ============================================

const Helpers = {
  /**
   * Get greeting based on current time
   */
  getGreeting() {
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 12) return { text: 'Buenos días', emoji: '🌅' };
    if (hour >= 12 && hour < 18) return { text: 'Buenas tardes', emoji: '☀️' };
    return { text: 'Buenas noches', emoji: '🌙' };
  },

  /**
   * Format price in Soles
   */
  formatPrice(price) {
    return `S/. ${price.toFixed(2)}`;
  },

  /**
   * Format distance
   */
  formatDistance(meters) {
    if (meters >= 1000) return `${(meters / 1000).toFixed(1)} km`;
    return `${meters} m`;
  },

  /**
   * Get current day name in Spanish
   */
  getDayName(dayIndex) {
    const days = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
    return days[dayIndex !== undefined ? dayIndex : new Date().getDay()];
  },

  /**
   * Get short day letter
   */
  getDayLetter(dayIndex) {
    const letters = ['D', 'L', 'M', 'M', 'J', 'V', 'S'];
    return letters[dayIndex];
  },

  /**
   * Check if restaurant is currently open
   */
  isRestaurantOpen(scheduleDetail) {
    const now = new Date();
    const daySchedule = scheduleDetail[now.getDay()];
    if (!daySchedule) return false;
    
    const currentTime = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    return currentTime >= daySchedule.open && currentTime <= daySchedule.close;
  },

  /**
   * Get meal time based on current hour
   */
  getCurrentMealTime() {
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 11) return 'desayuno';
    if (hour >= 11 && hour < 17) return 'almuerzo';
    return 'cena';
  },

  /**
   * Get meal time label
   */
  getMealTimeLabel(mealTime) {
    const labels = {
      desayuno: { label: 'Desayuno', emoji: '🌅', time: '7:00 – 10:00' },
      almuerzo: { label: 'Almuerzo', emoji: '☀️', time: '12:00 – 15:00' },
      cena: { label: 'Cena', emoji: '🌙', time: '18:00 – 21:00' }
    };
    return labels[mealTime] || labels.almuerzo;
  },

  /**
   * Get category label
   */
  getCategoryLabel(category) {
    const labels = {
      entrada: 'Entradas',
      plato_principal: 'Plato principal',
      bebida: 'Bebidas',
      postre: 'Postres'
    };
    return labels[category] || category;
  },

  /**
   * Get tag info
   */
  getTagInfo(tag) {
    const tags = {
      popular: { label: 'Popular', class: 'badge-popular' },
      oferta: { label: 'Oferta', class: 'badge-oferta' },
      nuevo: { label: 'Nuevo', class: 'badge-nuevo' },
      recomendado: { label: 'Recomendado', class: 'badge-recomendado' }
    };
    return tags[tag] || null;
  },

  /**
   * Debounce function
   */
  debounce(func, wait = 300) {
    let timeout;
    return function executedFunction(...args) {
      clearTimeout(timeout);
      timeout = setTimeout(() => func.apply(this, args), wait);
    };
  },

  /**
   * Generate unique ID
   */
  generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  },

  /**
   * Escape HTML
   */
  escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  },

  /**
   * Calculate days since registration
   */
  daysSince(dateString) {
    if (!dateString) return 0;
    const diff = Date.now() - new Date(dateString).getTime();
    return Math.max(1, Math.floor(diff / (1000 * 60 * 60 * 24)));
  },

  /**
   * Get open restaurants count
   */
  getOpenRestaurantsCount() {
    return RESTAURANTS.filter(r => this.isRestaurantOpen(r.scheduleDetail)).length;
  },

  /**
   * Get today's total menus count
   */
  getTodayMenusCount() {
    const mealTime = this.getCurrentMealTime();
    return DISHES.filter(d => d.mealTime === mealTime).length;
  },

  /**
   * Get minimum price today
   */
  getMinPrice() {
    const prices = DISHES.map(d => d.price);
    return Math.min(...prices);
  },

  /**
   * Nutrient bar percentage (rough scale)
   */
  nutrientPercent(value, nutrient) {
    const maxValues = { protein: 40, carbs: 70, fat: 30, fiber: 15 };
    return Math.min(100, (value / (maxValues[nutrient] || 50)) * 100);
  },

  /**
   * Nutrient color
   */
  nutrientColor(nutrient) {
    const colors = {
      protein: 'var(--nutrient-protein)',
      carbs: 'var(--nutrient-carbs)',
      fat: 'var(--nutrient-fat)',
      fiber: 'var(--nutrient-fiber)'
    };
    return colors[nutrient] || 'var(--neutral-400)';
  },

  /**
   * Score a dish for a nutritional goal (higher = better fit). 0–100.
   */
  scoreDish(dish, goal) {
    const kcal = dish.kcal || 0;
    const protein = dish.protein || 0;
    const price = dish.price || 0;
    switch (goal) {
      case 'protein':
        // protein density + absolute protein
        return Math.min(100, (protein * 2.2) + (protein / Math.max(kcal, 1)) * 900);
      case 'light':
        // reward low calories and decent fiber
        return Math.min(100, Math.max(0, 100 - (kcal - 120) / 5) + (dish.fiber || 0) * 1.5);
      case 'budget':
        return Math.min(100, Math.max(0, 100 - (price - 2) * 8) + (protein / Math.max(price, 1)) * 4);
      case 'balanced':
      default: {
        // reward balanced macros around a healthy student meal
        const kcalScore = Math.max(0, 100 - Math.abs(kcal - 350) / 4);
        const proteinScore = Math.min(40, protein * 1.6);
        const fiberScore = Math.min(20, (dish.fiber || 0) * 2);
        return Math.min(100, kcalScore * 0.5 + proteinScore + fiberScore);
      }
    }
  },

  /**
   * Top-N recommended dishes for a goal (main dishes preferred).
   */
  getRecommendations(goal, n = 4) {
    return [...DISHES]
      .map(d => ({ dish: d, score: this.scoreDish(d, goal) }))
      .sort((a, b) => b.score - a.score)
      .slice(0, n);
  },

  /**
   * Render star string for an average (0–5).
   */
  renderStars(avg) {
    const rounded = Math.round(avg);
    return '★'.repeat(rounded) + '☆'.repeat(Math.max(0, 5 - rounded));
  },

  getDishById(id) { return DISHES.find(d => d.id === id) || null; },
  getRestaurantById(id) { return RESTAURANTS.find(r => r.id === id) || null; },

  /* ── Real dish photos (with emoji fallback) ── */
  FOOD_KEYWORDS: {
    '🥑': 'avocado,toast', '🥣': 'oatmeal,bowl', '🍊': 'orange,juice', '🥚': 'omelette,eggs',
    '🍲': 'soup', '🥗': 'salad', '🍗': 'grilled,chicken', '🍇': 'fruit,grapes', '🍮': 'pudding,dessert',
    '🎃': 'pumpkin,soup', '🐟': 'fish,seafood', '🍵': 'tea', '🍳': 'breakfast,egg', '🫐': 'acai,berries',
    '🍅': 'caprese,tomato', '🥬': 'salad,greens', '🍍': 'pineapple,drink', '🍓': 'parfait,strawberry',
    '🍜': 'noodle,soup', '🥭': 'mango,smoothie', '🥪': 'sandwich', '🥤': 'smoothie,drink', '🍋': 'lemonade',
    '🥛': 'milk,drink', '🫔': 'tamale,wrap', '🌯': 'wrap,burrito', '🥕': 'hummus,vegetables', '🥘': 'stew,bowl',
    '🌺': 'tea,drink', '🧆': 'falafel', '🫛': 'edamame', '🥖': 'bread,sandwich', '☕': 'coffee',
    '🍛': 'curry,rice', '🍱': 'bento,lunch', '🧃': 'juice', '🍚': 'rice', '🥔': 'potato',
    '🍣': 'poke,bowl', '🍌': 'banana,smoothie', '🥞': 'pancakes', '🫘': 'lentils,beans',
    '🥩': 'steak,grill', '🌮': 'tacos,mexican', '🌱': 'vegan,bowl', '🥟': 'empanada,pastry'
  },

  dishImage(dish, w = 400, h = 300) {
    // Prefer a curated image assigned to the dish; fall back to a keyword photo.
    if (dish.img) return dish.img;
    const kw = this.FOOD_KEYWORDS[dish.emoji] || 'healthy,food';
    const lock = parseInt(String(dish.id).replace(/\D/g, ''), 10) || 1;
    return `https://loremflickr.com/${w}/${h}/${kw}?lock=${lock}`;
  },

  /** Automatic keyword photo, ignoring any curated dish.img (used as 2nd fallback). */
  dishImageAuto(dish, w = 400, h = 300) {
    const kw = this.FOOD_KEYWORDS[dish.emoji] || 'healthy,food';
    const lock = parseInt(String(dish.id).replace(/\D/g, ''), 10) || 1;
    return `https://loremflickr.com/${w}/${h}/${kw}?lock=${lock}`;
  },

  /** Reusable food thumbnail: real photo that fades in over an emoji fallback.
   *  Fallback chain: curated dish.img → keyword photo → emoji. */
  foodThumb(dish, extraClass = '', w = 400, h = 300) {
    const url = this.dishImage(dish, w, h);
    const fb = dish.img ? this.dishImageAuto(dish, w, h) : '';
    const onerror = fb
      ? `if(this.dataset.fb!=='1'){this.dataset.fb='1';this.src='${fb}';}else{this.remove();}`
      : 'this.remove()';
    return `
      <div class="food-thumb ${extraClass}">
        <span class="ft-emoji">${dish.emoji}</span>
        <img src="${url}" alt="${this.escapeHtml(dish.name)}" loading="lazy"
             onload="this.classList.add('loaded')"
             onerror="${onerror}">
      </div>`;
  },

  /* ── Extended nutrition (all computed from existing macros) ── */
  DAILY_VALUES: { kcal: 2000, protein: 50, carbs: 300, fat: 65, fiber: 28 },

  /** Calories from each macro + their % share of caloric total. */
  macroBreakdown(dish) {
    const p = (dish.protein || 0) * 4;
    const c = (dish.carbs || 0) * 4;
    const f = (dish.fat || 0) * 9;
    const t = p + c + f || 1;
    return {
      p, c, f, total: Math.round(t),
      pPct: Math.round((p / t) * 100),
      cPct: Math.round((c / t) * 100),
      fPct: Math.round((f / t) * 100)
    };
  },

  /** % of a reference daily value (2000 kcal diet). */
  dailyValue(key, value) {
    const dv = this.DAILY_VALUES[key];
    if (!dv) return 0;
    return Math.round((value / dv) * 100);
  },

  /** Grams of protein per 100 kcal. */
  proteinDensity(dish) {
    return ((dish.protein || 0) / (dish.kcal || 1) * 100).toFixed(1);
  },

  /** Qualitative fiber level. */
  fiberLevel(fiber) {
    if (fiber >= 6) return { label: 'Alto en fibra', class: 'lvl-good' };
    if (fiber >= 3) return { label: 'Fibra media', class: 'lvl-mid' };
    return { label: 'Fibra baja', class: 'lvl-low' };
  },

  /* ── Allergens ── */
  ALLERGENS: {
    gluten:       { label: 'Gluten', emoji: '🌾' },
    lacteos:      { label: 'Lácteos', emoji: '🥛' },
    huevo:        { label: 'Huevo', emoji: '🥚' },
    pescado:      { label: 'Pescado', emoji: '🐟' },
    mariscos:     { label: 'Mariscos', emoji: '🦐' },
    frutos_secos: { label: 'Frutos secos', emoji: '🥜' },
    soya:         { label: 'Soya', emoji: '🫛' },
    mani:         { label: 'Maní', emoji: '🥜' }
  },

  /** Infer allergens from name/description for dishes without an explicit list. */
  inferAllergens(dish) {
    const n = `${dish.name} ${dish.description || ''}`.toLowerCase();
    const a = new Set();
    if (/pan|tostad|wrap|tortilla|panqueque|pancake|crut|fideo|pasta|s[áa]ndwich|sandwich|tamal|granola|empanada|nacho|tallar|masa|croissant|muffin|cebada|burrito|taco|want/.test(n)) a.add('gluten');
    if (/yogur|queso|leche|crema|huanca[íi]na|capuccino|helado/.test(n)) a.add('lacteos');
    if (/huevo|tortilla|mayonesa|frances|revuelt/.test(n)) a.add('huevo');
    if (/pescado|at[úu]n|ceviche|salm[óo]n|sudado|tiradito|causa.*at[úu]n/.test(n)) a.add('pescado');
    if (/marisco|camar[óo]n|langost|concha|poke|sushi/.test(n)) a.add('mariscos');
    if (/nuez|nueces|almendra|granola|man[íi]|frutos secos/.test(n)) a.add('frutos_secos');
    if (/sillao|soya|tofu|edamame|teriyaki|s[ée]samo/.test(n)) a.add('soya');
    return [...a];
  },

  getAllergens(dish) {
    return Array.isArray(dish.allergens) ? dish.allergens : this.inferAllergens(dish);
  },

  /** Allergens of the dish that the user has flagged (empty = safe for user). */
  dishAllergenWarnings(dish) {
    const mine = (typeof PreferencesService !== 'undefined') ? PreferencesService.getAllergies() : [];
    if (!mine.length) return [];
    return this.getAllergens(dish).filter(a => mine.includes(a));
  },

  /**
   * Show confetti animation
   */
  showConfetti() {
    const container = document.createElement('div');
    container.className = 'confetti-container';
    const colors = ['#EF4444', '#F59E0B', '#22C55E', '#3B82F6', '#A855F7', '#EC4899'];
    
    for (let i = 0; i < 50; i++) {
      const piece = document.createElement('div');
      piece.className = 'confetti-piece';
      piece.style.left = `${Math.random() * 100}%`;
      piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      piece.style.animationDelay = `${Math.random() * 2}s`;
      piece.style.animationDuration = `${2 + Math.random() * 2}s`;
      container.appendChild(piece);
    }
    
    document.body.appendChild(container);
    setTimeout(() => container.remove(), 4000);
  }
};
