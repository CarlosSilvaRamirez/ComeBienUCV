// ============================================
// Come Bien UCV — Restaurants Page
// ============================================

const RestaurantsPage = {
  currentFilter: 'all',

  render() {
    return `
      <div class="restaurants-page">
        <div class="page-header">
          <button class="btn-back" onclick="Router.back()">
            <i class="bi bi-arrow-left"></i> Volver
          </button>
          <h2>📍 Cerca de la universidad</h2>
          <div class="restaurants-header-info">
            <i class="bi bi-geo-alt"></i>
            <span>Radio de 500m del campus UCV</span>
          </div>
        </div>

        <div class="container-app page-enter">
          <!-- Filters -->
          <div class="filter-pills mt-4">
            <button class="filter-pill active" data-filter="all" onclick="RestaurantsPage.filter('all', this)">Todos</button>
            <button class="filter-pill" data-filter="open" onclick="RestaurantsPage.filter('open', this)">🟢 Abiertos</button>
            <button class="filter-pill" data-filter="menu" onclick="RestaurantsPage.filter('menu', this)">🍽️ Menú del día</button>
            <button class="filter-pill" data-filter="ensaladas" onclick="RestaurantsPage.filter('ensaladas', this)">🥗 Ensaladas</button>
            <button class="filter-pill" data-filter="jugos" onclick="RestaurantsPage.filter('jugos', this)">🧃 Jugos</button>
          </div>

          <!-- Restaurants List -->
          <div class="restaurants-list mt-3 stagger-children" id="restaurants-list">
            ${RestaurantsPage.renderList('all')}
          </div>
        </div>
      </div>
    `;
  },

  renderList(filter) {
    let restaurants = [...RESTAURANTS];

    if (filter === 'open') {
      restaurants = restaurants.filter(r => Helpers.isRestaurantOpen(r.scheduleDetail));
    } else if (filter === 'menu') {
      restaurants = restaurants.filter(r => r.category === 'Menú del día');
    } else if (filter === 'ensaladas') {
      restaurants = restaurants.filter(r => r.category.toLowerCase().includes('ensalada'));
    } else if (filter === 'jugos') {
      restaurants = restaurants.filter(r => r.category.toLowerCase().includes('jugos') || r.category.toLowerCase().includes('batidos'));
    }

    if (restaurants.length === 0) {
      return `
        <div class="empty-state">
          <div class="empty-icon">🔍</div>
          <h3>Sin resultados</h3>
          <p>No hay restaurantes con este filtro en este momento.</p>
        </div>
      `;
    }

    return restaurants.map(r => {
      const isOpen = Helpers.isRestaurantOpen(r.scheduleDetail);
      const isFav = FavoritesService.isFavorite('restaurant', r.id);

      return `
        <div class="restaurant-card ripple-on" role="button" tabindex="0"
             onclick="Router.navigate('#/restaurant/${r.id}')"
             onkeydown="if(event.key==='Enter')Router.navigate('#/restaurant/${r.id}')">
          <div class="rest-img">${r.emoji}</div>
          <div class="rest-info">
            <div class="rest-name">${r.name}</div>
            <div class="rest-meta">
              <span><i class="bi bi-geo-alt-fill" style="color:var(--danger-500)"></i> ${Helpers.formatDistance(r.distance)}</span>
              <span class="rest-rating"><i class="bi bi-star-fill"></i> ${r.rating}</span>
              <span>S/. ${r.priceMin}–${r.priceMax}</span>
            </div>
            <div class="rest-address"><i class="bi bi-geo-alt"></i> ${r.address}</div>
            <span class="tag-category">${r.category}</span>
          </div>
          <div class="rest-status">
            <span class="badge-ucv ${isOpen ? 'badge-abierto' : 'badge-cerrado'}">
              ${isOpen ? '<span class="live-dot"></span> Abierto' : 'Cerrado'}
            </span>
          </div>
        </div>
      `;
    }).join('');
  },

  filter(type, btn) {
    this.currentFilter = type;
    
    // Update pills
    document.querySelectorAll('.filter-pill').forEach(p => p.classList.remove('active'));
    btn.classList.add('active');

    // Update list
    const list = document.getElementById('restaurants-list');
    if (list) {
      list.innerHTML = this.renderList(type);
    }
  },

  afterRender() {}
};
