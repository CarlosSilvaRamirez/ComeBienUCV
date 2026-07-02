// ============================================
// Come Bien UCV — Restaurant Detail Page (Menu)
// ============================================

const RestaurantDetailPage = {
  currentMealTime: null,

  render(restaurantId) {
    const restaurant = RESTAURANTS.find(r => r.id === restaurantId);
    if (!restaurant) {
      return `<div class="container-app p-6 text-center"><h3>Restaurante no encontrado</h3></div>`;
    }

    this.currentMealTime = Helpers.getCurrentMealTime();
    const isOpen = Helpers.isRestaurantOpen(restaurant.scheduleDetail);
    const isFav = FavoritesService.isFavorite('restaurant', restaurant.id);

    return `
      <div class="restaurant-detail-page">
        <div class="page-header">
          <button class="btn-back" onclick="Router.back()">
            <i class="bi bi-arrow-left"></i> Volver
          </button>
          <div class="flex items-center gap-3">
            <span style="font-size:2rem">${restaurant.emoji}</span>
            <div>
              <h2 style="margin-bottom:2px">${restaurant.name}</h2>
              <div class="menu-header-badge">
                <i class="bi bi-patch-check-fill"></i>
                Validado por nutricionistas UCV
              </div>
              <div class="menu-header-address">
                <i class="bi bi-geo-alt-fill"></i> ${restaurant.address}
              </div>
            </div>
          </div>
        </div>

        <div class="container-app page-enter">
          <!-- Restaurant info bar -->
          <div class="flex items-center justify-between mt-4 mb-3 px-1">
            <div class="flex items-center gap-3">
              <span class="badge-ucv ${isOpen ? 'badge-abierto' : 'badge-cerrado'}">${isOpen ? '🟢 Abierto' : '🔴 Cerrado'}</span>
              <span class="text-sm text-muted"><i class="bi bi-star-fill" style="color:var(--warning-500)"></i> ${restaurant.rating}</span>
            </div>
            <button class="btn-ucv btn-sm ${isFav ? 'btn-accent' : 'btn-outline'}" 
                    onclick="RestaurantDetailPage.toggleFav('${restaurant.id}', this)" id="rest-fav-btn">
              <i class="bi ${isFav ? 'bi-heart-fill' : 'bi-heart'}"></i>
              ${isFav ? 'Guardado' : 'Guardar'}
            </button>
          </div>

          <!-- Meal Time Tabs -->
          <div class="meal-tabs mb-4">
            <button class="meal-tab ${this.currentMealTime === 'desayuno' ? 'active' : ''}"
                    onclick="RestaurantDetailPage.switchMeal('desayuno', '${restaurantId}', this)">
              🌅 Desayuno
            </button>
            <button class="meal-tab ${this.currentMealTime === 'almuerzo' ? 'active' : ''}"
                    onclick="RestaurantDetailPage.switchMeal('almuerzo', '${restaurantId}', this)">
              ☀️ Almuerzo
            </button>
            <button class="meal-tab ${this.currentMealTime === 'cena' ? 'active' : ''}"
                    onclick="RestaurantDetailPage.switchMeal('cena', '${restaurantId}', this)">
              🌙 Cena
            </button>
          </div>

          <!-- Menu Content -->
          <div id="menu-content">
            ${RestaurantDetailPage.renderMenu(restaurantId, this.currentMealTime)}
          </div>
        </div>
      </div>
    `;
  },

  renderMenu(restaurantId, mealTime) {
    const dishes = DISHES.filter(d => d.restaurantId === restaurantId && d.mealTime === mealTime);
    
    if (dishes.length === 0) {
      return `
        <div class="empty-state">
          <div class="empty-icon">🍽️</div>
          <h3>Sin menú disponible</h3>
          <p>Este restaurante no tiene menú para este horario.</p>
        </div>
      `;
    }

    const categories = ['entrada', 'plato_principal', 'bebida', 'postre'];
    let html = '';

    categories.forEach(cat => {
      const catDishes = dishes.filter(d => d.category === cat);
      if (catDishes.length === 0) return;

      html += `<div class="menu-section-title">${Helpers.getCategoryLabel(cat)}</div>`;
      html += `<div class="menu-dishes-list stagger-children">`;

      catDishes.forEach(dish => {
        const tagInfo = Helpers.getTagInfo(dish.tag);
        const isFav = FavoritesService.isFavorite('dish', dish.id);

        const rating = RatingsService.getDisplayRating(dish.id);
        const warn = Helpers.dishAllergenWarnings(dish);
        html += `
          <div class="dish-card ripple-on" role="button" tabindex="0"
               onclick="Router.navigate('#/dish/${dish.id}')"
               onkeydown="if(event.key==='Enter')Router.navigate('#/dish/${dish.id}')">
            ${Helpers.foodThumb(dish, 'dish-img')}
            <div class="dish-info">
              <div class="dish-name">${dish.name}</div>
              <div class="dish-meta">
                ${tagInfo ? `<span class="badge-ucv ${tagInfo.class}">${tagInfo.label}</span>` : ''}
                <span class="dish-kcal">${dish.kcal} kcal</span>
                <span class="rating"><span class="stars">★</span> ${rating.avg}</span>
                ${warn.length ? '<span class="badge-ucv badge-warn">⚠️ Alérgeno</span>' : ''}
              </div>
            </div>
            <div class="dish-price">${Helpers.formatPrice(dish.price)}</div>
          </div>
        `;
      });

      html += `</div>`;
    });

    return html;
  },

  switchMeal(mealTime, restaurantId, btn) {
    this.currentMealTime = mealTime;

    // Update tabs
    document.querySelectorAll('.meal-tab').forEach(t => t.classList.remove('active'));
    if (btn) btn.classList.add('active');

    // Update content
    const content = document.getElementById('menu-content');
    if (content) {
      content.innerHTML = this.renderMenu(restaurantId, mealTime);
      if (typeof Motion !== 'undefined') Motion.init(content);
    }
  },

  toggleFav(restaurantId, btn) {
    event.stopPropagation();
    const isNowFav = FavoritesService.toggleFavorite('restaurant', restaurantId);
    const restaurant = RESTAURANTS.find(r => r.id === restaurantId);

    btn.className = `btn-ucv btn-sm ${isNowFav ? 'btn-accent' : 'btn-outline'}`;
    btn.innerHTML = `<i class="bi ${isNowFav ? 'bi-heart-fill' : 'bi-heart'}"></i> ${isNowFav ? 'Guardado' : 'Guardar'}`;
    if (typeof Navbar !== 'undefined') Navbar.refresh();

    if (isNowFav) {
      Toast.success(`${restaurant.name} guardado en favoritos ❤️`);
    } else {
      Toast.info('Eliminado de favoritos');
    }
  },

  afterRender() {}
};
