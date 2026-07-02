// ============================================
// Come Bien UCV — Search Page (global + filters)
// ============================================

const SearchPage = {
  initialQuery: '',
  state: null,

  render() {
    return `
      <div class="search-page">
        <div class="page-header">
          <button class="btn-back" onclick="Router.back()"><i class="bi bi-arrow-left"></i> Volver</button>
          <h2>🔍 Buscar</h2>
          <p>Platos y restaurantes saludables cerca del campus</p>

          <div class="search-bar mt-4">
            <i class="bi bi-search search-icon"></i>
            <input type="text" id="search-input" placeholder="Ej: pollo, ensalada, ceviche..."
                   autocomplete="off" oninput="SearchPage.onInput()">
          </div>
        </div>

        <div class="container-app">
          <!-- Filters -->
          <div class="search-filters">
            <div class="filter-group">
              <span class="filter-label">Horario</span>
              <div class="chips" data-group="meal">
                ${this.chip('meal', 'all', 'Todos')}
                ${this.chip('meal', 'desayuno', '🌅 Desayuno')}
                ${this.chip('meal', 'almuerzo', '☀️ Almuerzo')}
                ${this.chip('meal', 'cena', '🌙 Cena')}
              </div>
            </div>
            <div class="filter-group">
              <span class="filter-label">Categoría</span>
              <div class="chips" data-group="category">
                ${this.chip('category', 'all', 'Todas')}
                ${this.chip('category', 'plato_principal', 'Principales')}
                ${this.chip('category', 'entrada', 'Entradas')}
                ${this.chip('category', 'bebida', 'Bebidas')}
                ${this.chip('category', 'postre', 'Postres')}
              </div>
            </div>
            <div class="filter-group">
              <span class="filter-label">Rápidos</span>
              <div class="chips">
                <button class="chip" data-toggle="maxPrice" data-value="5">💰 ≤ S/. 5</button>
                <button class="chip" data-toggle="maxKcal" data-value="300">🔥 ≤ 300 kcal</button>
                <button class="chip" data-toggle="openNow" data-value="1">🟢 Abierto ahora</button>
                ${PreferencesService.getAllergies().length ? '<button class="chip" data-toggle="safeOnly" data-value="1">✅ Apto para mí</button>' : ''}
              </div>
            </div>
            <div class="filter-group">
              <span class="filter-label">Ordenar</span>
              <select class="form-select-ucv search-sort" id="search-sort" onchange="SearchPage.onSortChange()">
                <option value="relevance">Relevancia</option>
                <option value="price">Precio: menor a mayor</option>
                <option value="kcal">Calorías: menor a mayor</option>
                <option value="protein">Más proteína</option>
                <option value="name">Nombre (A-Z)</option>
              </select>
            </div>
          </div>

          <div id="search-results" class="mt-4"></div>
        </div>
      </div>
    `;
  },

  chip(group, value, label) {
    const active = value === 'all' ? 'active' : '';
    return `<button class="chip ${active}" data-group="${group}" data-value="${value}"
             onclick="SearchPage.setFilter('${group}','${value}')">${label}</button>`;
  },

  afterRender() {
    this.state = { q: this.initialQuery || '', meal: 'all', category: 'all', maxPrice: null, maxKcal: null, openNow: false, safeOnly: false, sort: 'relevance' };
    const input = document.getElementById('search-input');
    if (input) {
      input.value = this.state.q;
      if (!Motion.isDesktop()) setTimeout(() => input.focus(), 100);
      else input.focus();
    }
    // Toggle chip handlers
    document.querySelectorAll('.chip[data-toggle]').forEach(btn => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.toggle;
        const val = btn.dataset.value;
        btn.classList.toggle('active');
        if (key === 'openNow' || key === 'safeOnly') this.state[key] = btn.classList.contains('active');
        else this.state[key] = btn.classList.contains('active') ? parseInt(val, 10) : null;
        this.runSearch();
      });
    });
    this.initialQuery = '';
    this.runSearch();
  },

  setFilter(group, value) {
    this.state[group] = value;
    document.querySelectorAll(`.chip[data-group="${group}"]`).forEach(c => {
      c.classList.toggle('active', c.dataset.value === value);
    });
    this.runSearch();
  },

  onSortChange() {
    this.state.sort = document.getElementById('search-sort').value;
    this.runSearch();
  },

  onInput: null, // assigned below (debounced)

  _search() {
    const input = document.getElementById('search-input');
    this.state.q = input ? input.value.trim().toLowerCase() : '';
    this.runSearch();
  },

  runSearch() {
    const container = document.getElementById('search-results');
    if (!container) return;
    const s = this.state;

    // Skeletons for the "app-like" feel
    container.innerHTML = this.skeletons(4);

    setTimeout(() => {
      const c = document.getElementById('search-results');
      if (!c) return;

      let dishes = DISHES.filter(d => {
        if (s.q) {
          const hay = `${d.name} ${d.description || ''} ${d.tag || ''}`.toLowerCase();
          if (!hay.includes(s.q)) return false;
        }
        if (s.meal !== 'all' && d.mealTime !== s.meal) return false;
        if (s.category !== 'all' && d.category !== s.category) return false;
        if (s.maxPrice && d.price > s.maxPrice) return false;
        if (s.maxKcal && d.kcal > s.maxKcal) return false;
        if (s.openNow) {
          const r = Helpers.getRestaurantById(d.restaurantId);
          if (!r || !Helpers.isRestaurantOpen(r.scheduleDetail)) return false;
        }
        if (s.safeOnly && Helpers.dishAllergenWarnings(d).length) return false;
        return true;
      });

      // Restaurants match by query only
      let restaurants = RESTAURANTS.filter(r => {
        if (s.openNow && !Helpers.isRestaurantOpen(r.scheduleDetail)) return false;
        if (!s.q) return false;
        return `${r.name} ${r.category} ${r.description}`.toLowerCase().includes(s.q);
      });

      dishes = this.sortDishes(dishes, s.sort);

      if (!dishes.length && !restaurants.length) {
        c.innerHTML = `
          <div class="empty-state">
            <div class="empty-icon animate-float">🔍</div>
            <h3>Sin resultados</h3>
            <p>Prueba con otra palabra o ajusta los filtros.</p>
          </div>`;
        return;
      }

      let html = `<div class="search-count">${dishes.length} plato${dishes.length !== 1 ? 's' : ''}${restaurants.length ? ` · ${restaurants.length} restaurante${restaurants.length !== 1 ? 's' : ''}` : ''}</div>`;

      if (restaurants.length) {
        html += `<div class="menu-section-title">Restaurantes</div><div class="grid-3">`;
        html += restaurants.map(r => this.restaurantCard(r, s.q)).join('');
        html += `</div>`;
      }

      if (dishes.length) {
        html += `<div class="menu-section-title">Platos</div><div class="search-dish-grid stagger-children">`;
        html += dishes.map(d => this.dishCard(d, s.q)).join('');
        html += `</div>`;
      }

      c.innerHTML = html;
      Motion.init(c);
    }, 180);
  },

  sortDishes(dishes, sort) {
    const arr = [...dishes];
    switch (sort) {
      case 'price': return arr.sort((a, b) => a.price - b.price);
      case 'kcal': return arr.sort((a, b) => a.kcal - b.kcal);
      case 'protein': return arr.sort((a, b) => b.protein - a.protein);
      case 'name': return arr.sort((a, b) => a.name.localeCompare(b.name));
      default: return arr;
    }
  },

  highlight(text, q) {
    const safe = Helpers.escapeHtml(text);
    if (!q) return safe;
    const idx = safe.toLowerCase().indexOf(q.toLowerCase());
    if (idx === -1) return safe;
    return safe.slice(0, idx) + '<mark>' + safe.slice(idx, idx + q.length) + '</mark>' + safe.slice(idx + q.length);
  },

  dishCard(dish, q) {
    const tagInfo = Helpers.getTagInfo(dish.tag);
    const rating = RatingsService.getDisplayRating(dish.id);
    const warn = Helpers.dishAllergenWarnings(dish);
    return `
      <div class="dish-card ripple-on" role="button" tabindex="0" onclick="Router.navigate('#/dish/${dish.id}')">
        ${Helpers.foodThumb(dish, 'dish-img')}
        <div class="dish-info">
          <div class="dish-name">${this.highlight(dish.name, q)}</div>
          <div class="dish-meta">
            ${tagInfo ? `<span class="badge-ucv ${tagInfo.class}">${tagInfo.label}</span>` : ''}
            <span class="dish-kcal">${dish.kcal} kcal</span>
            <span class="rating"><span class="stars">★</span> ${rating.avg}</span>
            ${warn.length ? '<span class="badge-ucv badge-warn">⚠️ Alérgeno</span>' : ''}
          </div>
        </div>
        <div class="dish-price">${Helpers.formatPrice(dish.price)}</div>
      </div>`;
  },

  restaurantCard(r, q) {
    const isOpen = Helpers.isRestaurantOpen(r.scheduleDetail);
    return `
      <div class="restaurant-card ripple-on" role="button" tabindex="0" onclick="Router.navigate('#/restaurant/${r.id}')">
        <div class="rest-img">${r.emoji}</div>
        <div class="rest-info">
          <div class="rest-name">${this.highlight(r.name, q)}</div>
          <div class="rest-meta">
            <span class="rest-rating"><i class="bi bi-star-fill"></i> ${r.rating}</span>
            <span>${Helpers.formatDistance(r.distance)}</span>
          </div>
          <span class="tag-category">${r.category}</span>
        </div>
        <span class="badge-ucv ${isOpen ? 'badge-abierto' : 'badge-cerrado'}">${isOpen ? 'Abierto' : 'Cerrado'}</span>
      </div>`;
  },

  skeletons(n) {
    let h = '';
    for (let i = 0; i < n; i++) {
      h += `<div class="skeleton-row"><div class="skeleton sk-avatar"></div>
        <div class="sk-lines"><div class="skeleton skeleton-text skeleton-text-lg"></div>
        <div class="skeleton skeleton-text"></div></div></div>`;
    }
    return h;
  }
};

SearchPage.onInput = Helpers.debounce(function () { SearchPage._search(); }, 220);
