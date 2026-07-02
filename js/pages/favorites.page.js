// ============================================
// Come Bien UCV — Favorites Page
// ============================================

const FavoritesPage = {
  currentTab: 'dish',

  render() {
    const dishCount = FavoritesService.getDishFavoritesCount();
    const restCount = FavoritesService.getRestaurantFavoritesCount();
    const totalCount = dishCount + restCount;

    return `
      <div class="favorites-page">
        <div class="page-header">
          <button class="btn-back" onclick="Router.back()">
            <i class="bi bi-arrow-left"></i> Volver
          </button>
          <h2>❤️ Mis favoritos</h2>
          <p>${totalCount} guardados</p>
        </div>

        <div class="container-app page-enter">
          <!-- Tabs -->
          <div class="favorites-tabs mt-4">
            <button class="favorites-tab active" onclick="FavoritesPage.switchTab('dish', this)" data-tab="dish">
              🍽️ Platos (${dishCount})
            </button>
            <button class="favorites-tab" onclick="FavoritesPage.switchTab('restaurant', this)" data-tab="restaurant">
              📍 Restaurantes (${restCount})
            </button>
          </div>

          <!-- List -->
          <div class="favorites-list mt-3 stagger-children" id="favorites-list">
            ${FavoritesPage.renderList('dish')}
          </div>
        </div>
      </div>
    `;
  },

  renderList(type) {
    const items = FavoritesService.getFavorites(type);

    if (items.length === 0) {
      return `
        <div class="empty-state">
          <div class="empty-icon">${type === 'dish' ? '🍽️' : '📍'}</div>
          <h3>Aún no tienes favoritos</h3>
          <p>Explora los menús y guarda tus ${type === 'dish' ? 'platos' : 'restaurantes'} preferidos.</p>
          <button class="btn-ucv btn-primary" onclick="Router.navigate('#/restaurants')">
            Explorar menús
          </button>
        </div>
      `;
    }

    if (type === 'dish') {
      return items.map(dish => `
        <div class="fav-item ripple-on" id="fav-${dish.id}" role="button" tabindex="0" onclick="Router.navigate('#/dish/${dish.id}')">
          ${Helpers.foodThumb(dish, 'fav-img')}
          <div class="fav-info">
            <div class="fav-name">${dish.name}</div>
            <div class="fav-price">${Helpers.formatPrice(dish.price)}</div>
          </div>
          <button class="btn-remove" onclick="FavoritesPage.removeFav(event, 'dish', '${dish.id}')" 
                  aria-label="Eliminar de favoritos">
            <i class="bi bi-trash3"></i>
          </button>
        </div>
      `).join('');
    }

    // Restaurants
    return items.map(rest => `
      <div class="fav-item ripple-on" id="fav-${rest.id}" role="button" tabindex="0" onclick="Router.navigate('#/restaurant/${rest.id}')">
        <div class="fav-img">${rest.emoji}</div>
        <div class="fav-info">
          <div class="fav-name">${rest.name}</div>
          <div class="fav-price">${rest.category}</div>
        </div>
        <button class="btn-remove" onclick="FavoritesPage.removeFav(event, 'restaurant', '${rest.id}')" 
                aria-label="Eliminar de favoritos">
          <i class="bi bi-trash3"></i>
        </button>
      </div>
    `).join('');
  },

  switchTab(type, btn) {
    this.currentTab = type;
    
    document.querySelectorAll('.favorites-tab').forEach(t => t.classList.remove('active'));
    btn.classList.add('active');

    const list = document.getElementById('favorites-list');
    if (list) {
      list.innerHTML = this.renderList(type);
      if (typeof Motion !== 'undefined') Motion.init(list);
    }
  },

  removeFav(event, type, itemId) {
    event.stopPropagation();
    const el = document.getElementById(`fav-${itemId}`);
    
    if (el) {
      el.classList.add('removing');
      setTimeout(() => {
        FavoritesService.removeFavorite(type, itemId);
        Toast.info('Eliminado de favoritos');
        if (typeof Navbar !== 'undefined') Navbar.refresh();
        
        // Re-render
        const list = document.getElementById('favorites-list');
        if (list) {
          list.innerHTML = this.renderList(this.currentTab);
        }
        
        // Update counts in tabs
        const dishCount = FavoritesService.getDishFavoritesCount();
        const restCount = FavoritesService.getRestaurantFavoritesCount();
        document.querySelectorAll('.favorites-tab').forEach(tab => {
          if (tab.dataset.tab === 'dish') tab.textContent = `🍽️ Platos (${dishCount})`;
          if (tab.dataset.tab === 'restaurant') tab.textContent = `📍 Restaurantes (${restCount})`;
        });
      }, 300);
    }
  },

  afterRender() {}
};
