// ============================================
// Come Bien UCV — Dish Detail Page
// ============================================

const DishDetailPage = {
  render(dishId) {
    const dish = DISHES.find(d => d.id === dishId);
    if (!dish) {
      return `<div class="container-app p-6 text-center" style="padding-top:var(--space-12)"><h3>Plato no encontrado</h3>
        <button class="btn-ucv btn-primary mt-4" onclick="Router.navigate('#/home')">Volver al inicio</button></div>`;
    }

    const restaurant = RESTAURANTS.find(r => r.id === dish.restaurantId);
    const isFav = FavoritesService.isFavorite('dish', dish.id);
    const tagInfo = Helpers.getTagInfo(dish.tag);
    const rating = RatingsService.getDisplayRating(dish.id);
    const allergens = Helpers.getAllergens(dish);
    const warnings = Helpers.dishAllergenWarnings(dish);

    const related = DISHES
      .filter(d => d.id !== dish.id && (d.restaurantId === dish.restaurantId || d.mealTime === dish.mealTime))
      .slice(0, 4);

    return `
      <div class="dish-detail-page">
        <!-- Hero -->
        <div class="dish-hero hero-animated">
          <div class="hero-blobs" aria-hidden="true">
            <span class="hero-blob b1"></span>
            <span class="hero-blob b2"></span>
          </div>
          <button class="btn-back" onclick="Router.back()"><i class="bi bi-arrow-left"></i> Volver</button>
          ${Helpers.foodThumb(dish, 'dish-hero-img dish-hero-thumb', 480, 480)}
          <h2>${dish.name}</h2>
          <div class="dish-hero-rating rating">
            <span class="stars">${Helpers.renderStars(rating.avg)}</span>
            <span class="rating-value">${rating.avg}</span>
            <span class="rating-count">(${rating.count})</span>
          </div>
          ${tagInfo ? `<span class="badge-ucv ${tagInfo.class} mt-2">${tagInfo.label}</span>` : ''}
        </div>

        <!-- Body -->
        <div class="dish-detail-body container-app">
          <div class="dish-detail-grid">
            <!-- LEFT: sticky summary -->
            <aside class="dish-summary reveal-left">
              ${warnings.length ? `
                <div class="allergen-alert">
                  <i class="bi bi-exclamation-triangle-fill"></i>
                  <div><strong>¡Cuidado!</strong> Contiene ${warnings.map(w => Helpers.ALLERGENS[w].label).join(', ')}, marcado en tus alergias.</div>
                </div>` : ''}
              <div class="info-badges mb-4">
                <div class="info-badge"><div class="badge-icon">🔥</div><span class="badge-value">${dish.kcal}</span><span class="badge-label">kcal</span></div>
                <div class="info-badge"><div class="badge-icon">💰</div><span class="badge-value">${Helpers.formatPrice(dish.price)}</span><span class="badge-label">Precio</span></div>
                <div class="info-badge"><div class="badge-icon">⏱️</div><span class="badge-value">${dish.waitTime}'</span><span class="badge-label">Espera</span></div>
              </div>

              <button class="btn-ucv ${isFav ? 'btn-accent' : 'btn-primary'} btn-block btn-lg"
                      id="dish-fav-btn" onclick="DishDetailPage.toggleFav('${dish.id}')">
                <i class="bi ${isFav ? 'bi-heart-fill' : 'bi-heart'}"></i>
                <span class="btn-text">${isFav ? 'Guardado en favoritos' : 'Guardar favorito'}</span>
              </button>

              <div class="rate-box mt-4">
                <span class="rate-title">Tu calificación</span>
                <div class="rating-input" id="rate-stars">
                  ${[1, 2, 3, 4, 5].map(n => `<span class="star ${rating.mine >= n ? 'on' : ''}" data-n="${n}"
                     onclick="DishDetailPage.rate('${dish.id}', ${n})">★</span>`).join('')}
                </div>
                <span class="rate-hint" id="rate-hint">${rating.mine ? '¡Gracias por calificar!' : 'Toca para calificar'}</span>
              </div>
            </aside>

            <!-- RIGHT: details -->
            <div class="dish-details">
              <p class="dish-desc reveal">${dish.description}</p>

              <div class="nutrition-card reveal mb-4">
                <div class="flex items-center justify-between mb-2">
                  <h4 style="margin:0">Información nutricional</h4>
                  <span class="text-xs text-muted">por porción</span>
                </div>

                ${this.renderMacroSplit(dish)}

                <div class="nutrition-rows mt-4">
                  ${this.renderNutrientRow('Calorías', dish.kcal, 'kcal', 'kcal')}
                  ${this.renderNutrientRow('Proteínas', dish.protein, 'protein', 'g')}
                  ${this.renderNutrientRow('Carbohidratos', dish.carbs, 'carbs', 'g')}
                  ${this.renderNutrientRow('Grasas', dish.fat, 'fat', 'g')}
                  ${this.renderNutrientRow('Fibra', dish.fiber, 'fiber', 'g')}
                </div>

                ${this.renderNutriChips(dish)}
                <p class="dv-note">% del valor diario referencial para una dieta de 2000 kcal.</p>
              </div>

              <div class="allergen-card reveal mb-4">
                <h4><i class="bi bi-info-circle"></i> Alérgenos</h4>
                ${allergens.length ? `
                  <div class="chips">
                    ${allergens.map(a => {
                      const info = Helpers.ALLERGENS[a];
                      const danger = warnings.includes(a);
                      return `<span class="allergen-chip ${danger ? 'danger' : ''}">${info.emoji} ${info.label}</span>`;
                    }).join('')}
                  </div>` : '<p class="text-sm text-muted" style="margin:0">Sin alérgenos comunes declarados.</p>'}
              </div>

              ${restaurant ? `
                <div class="dish-restaurant-link ripple-on reveal" role="button" tabindex="0"
                     onclick="Router.navigate('#/restaurant/${restaurant.id}')">
                  <span>${restaurant.emoji}</span>
                  <span>Ver menú de <strong>${restaurant.name}</strong></span>
                  <i class="bi bi-chevron-right" style="margin-left:auto"></i>
                </div>` : ''}

              ${related.length ? `
                <div class="section">
                  <div class="section-head reveal"><h3>También te puede gustar</h3></div>
                  <div class="related-grid">
                    ${related.map(d => `
                      <div class="reco-card reveal-scale ripple-on" role="button" tabindex="0"
                           onclick="Router.navigate('#/dish/${d.id}')">
                        ${Helpers.foodThumb(d, 'reco-emoji')}
                        <div class="reco-name">${d.name}</div>
                        <div class="reco-meta"><span>🔥 ${d.kcal} kcal</span><span>${Helpers.formatPrice(d.price)}</span></div>
                      </div>`).join('')}
                  </div>
                </div>` : ''}
            </div>
          </div>
        </div>
      </div>
    `;
  },

  renderNutrientRow(label, value, type, unit) {
    const dv = Helpers.dailyValue(type, value);
    const width = Math.min(100, dv);
    const color = type === 'kcal' ? 'var(--accent-500)' : Helpers.nutrientColor(type);
    return `
      <div class="nutrition-row">
        <span class="nutrient-name"><span class="nutrient-dot" style="background:${color}"></span>${label}</span>
        <div class="nutrient-bar-container">
          <div class="nutrient-bar" style="background:${color}" data-width="${width}"></div>
        </div>
        <span class="nutrient-value">${value}${unit}<span class="dv-badge">${dv}% VD</span></span>
      </div>`;
  },

  renderMacroSplit(dish) {
    const m = Helpers.macroBreakdown(dish);
    return `
      <div class="macro-block">
        <div class="flex items-center justify-between mb-2">
          <span class="text-sm text-secondary">Distribución calórica</span>
          <span class="macro-total">${dish.kcal} kcal</span>
        </div>
        <div class="macro-split">
          <span class="macro-seg" data-width="${m.pPct}" style="background:var(--nutrient-protein)"></span>
          <span class="macro-seg" data-width="${m.cPct}" style="background:var(--nutrient-carbs)"></span>
          <span class="macro-seg" data-width="${m.fPct}" style="background:var(--nutrient-fat)"></span>
        </div>
        <div class="macro-legend">
          <span class="ml"><span class="dot" style="background:var(--nutrient-protein)"></span>Proteína <strong>${m.pPct}%</strong></span>
          <span class="ml"><span class="dot" style="background:var(--nutrient-carbs)"></span>Carbos <strong>${m.cPct}%</strong></span>
          <span class="ml"><span class="dot" style="background:var(--nutrient-fat)"></span>Grasas <strong>${m.fPct}%</strong></span>
        </div>
      </div>`;
  },

  renderNutriChips(dish) {
    const fiber = Helpers.fiberLevel(dish.fiber);
    const density = Helpers.proteinDensity(dish);
    const kcalDv = Helpers.dailyValue('kcal', dish.kcal);
    return `
      <div class="nutri-chips">
        <span class="nutri-chip"><i class="bi bi-lightning-charge-fill"></i> ${kcalDv}% VD calorías</span>
        <span class="nutri-chip ${parseFloat(density) >= 5 ? 'lvl-good' : ''}">💪 ${density}g prot/100kcal</span>
        <span class="nutri-chip ${fiber.class}">🌾 ${fiber.label}</span>
      </div>`;
  },

  toggleFav(dishId) {
    const isNowFav = FavoritesService.toggleFavorite('dish', dishId);
    const dish = DISHES.find(d => d.id === dishId);
    const btn = document.getElementById('dish-fav-btn');

    if (btn) {
      btn.className = `btn-ucv ${isNowFav ? 'btn-accent' : 'btn-primary'} btn-block btn-lg`;
      btn.innerHTML = `<i class="bi ${isNowFav ? 'bi-heart-fill' : 'bi-heart'}"></i>
        <span class="btn-text">${isNowFav ? 'Guardado en favoritos' : 'Guardar favorito'}</span>`;
      if (isNowFav) {
        const icon = btn.querySelector('i');
        icon.style.display = 'inline-block';
        icon.classList.add('animate-heartBeat');
        setTimeout(() => icon.classList.remove('animate-heartBeat'), 800);
      }
    }
    Navbar.refresh();
    if (isNowFav) Toast.success(`${dish.name} guardado ❤️`);
    else Toast.info('Eliminado de favoritos');
  },

  rate(dishId, stars) {
    RatingsService.setRating(dishId, stars);
    document.querySelectorAll('#rate-stars .star').forEach(s => {
      s.classList.toggle('on', parseInt(s.dataset.n, 10) <= stars);
    });
    const hint = document.getElementById('rate-hint');
    if (hint) hint.textContent = '¡Gracias por calificar! ⭐';
    Toast.success('Calificación guardada');
  },

  afterRender() { /* nutrient bars animated by Motion */ }
};
