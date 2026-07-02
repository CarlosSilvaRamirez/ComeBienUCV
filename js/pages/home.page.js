// ============================================
// Come Bien UCV — Home Page (Dashboard)
// ============================================

const HomePage = {
  _outsideClick: null,

  render() {
    const user = AuthService.getCurrentUser();
    const greeting = Helpers.getGreeting();
    const mealTime = Helpers.getCurrentMealTime();
    const mealInfo = Helpers.getMealTimeLabel(mealTime);
    const openCount = Helpers.getOpenRestaurantsCount();
    const menusCount = Helpers.getTodayMenusCount();
    const minPrice = Helpers.getMinPrice();

    const featuredDish = DISHES.find(d => d.tag === 'recomendado' && d.mealTime === mealTime) || DISHES[5];
    const goal = PreferencesService.getGoal();
    const goalInfo = PreferencesService.getGoalInfo(goal);
    const recos = Helpers.getRecommendations(goal, 4);
    const openRestaurants = RESTAURANTS.filter(r => Helpers.isRestaurantOpen(r.scheduleDetail));

    return `
      <div class="home-page">
        <!-- Header -->
        <div class="app-header hero-animated">
          <div class="hero-blobs" aria-hidden="true">
            <span class="hero-blob b1"></span>
            <span class="hero-blob b2"></span>
            <span class="hero-blob b3"></span>
          </div>
          <div class="container-app">
            <div class="header-top">
              <div class="header-brand">
                <img src="assets/images/logo-main.svg" alt="UCV" onerror="this.outerHTML='<span style=\\'font-size:1.5rem\\'>🛡️</span>'">
                <span>Come Bien UCV</span>
              </div>
              <div class="header-actions">
                <button aria-label="Notificaciones" onclick="Notifications.toggle()">
                  <i class="bi bi-bell"></i>
                </button>
              </div>
            </div>

            <div class="header-greeting">
              <div class="greeting-text">${greeting.text}, ${greeting.emoji}</div>
              <div class="greeting-name">¡Hola, ${user ? Helpers.escapeHtml(user.name.split(' ')[0]) : 'Estudiante'}!</div>
            </div>

            <!-- Search Bar -->
            <div class="search-bar">
              <i class="bi bi-search search-icon"></i>
              <input type="text" placeholder="Buscar opciones saludables..."
                     id="home-search" autocomplete="off"
                     oninput="HomePage.handleSearch(this.value)"
                     onkeydown="HomePage.onSearchKey(event)">
              <div class="search-results" id="home-search-results"></div>
            </div>

            <!-- Stats -->
            <div class="stats-bar">
              <div class="stat-card">
                <div class="stat-value" data-count="${menusCount}">0</div>
                <div class="stat-label">Menús hoy</div>
              </div>
              <div class="stat-card">
                <div class="stat-value" data-count="${openCount}">0</div>
                <div class="stat-label">Abiertos</div>
              </div>
              <div class="stat-card">
                <div class="stat-value" data-count="${minPrice}" data-count-prefix="S/." data-count-suffix="+">0</div>
                <div class="stat-label">Desde</div>
              </div>
            </div>
          </div>
        </div>

        <!-- Content -->
        <div class="container-app">
          <!-- Featured Dish -->
          <div class="highlight-card tilt ripple-on reveal" role="button" tabindex="0"
               onclick="Router.navigate('#/dish/${featuredDish.id}')"
               onkeydown="if(event.key==='Enter')Router.navigate('#/dish/${featuredDish.id}')">
            <div class="highlight-icon animate-float">${mealInfo.emoji}</div>
            <div class="highlight-content">
              <h4>Menú del día saludable</h4>
              <p>${featuredDish.name} · ${featuredDish.kcal} kcal</p>
            </div>
            <div class="highlight-arrow"><i class="bi bi-chevron-right"></i></div>
          </div>

          <!-- Para ti -->
          <div class="section">
            <div class="section-head reveal">
              <h3>Para ti ${goalInfo.emoji}</h3>
              <span class="section-link" onclick="Router.navigate('#/profile')">Cambiar objetivo <i class="bi bi-sliders"></i></span>
            </div>
            <div class="reco-grid">
              ${recos.map(({ dish, score }, i) => `
                <div class="reco-card reveal-scale ripple-on" role="button" tabindex="0"
                     style="--reveal-delay:${i * 0.06}s"
                     onclick="Router.navigate('#/dish/${dish.id}')"
                     onkeydown="if(event.key==='Enter')Router.navigate('#/dish/${dish.id}')">
                  <span class="reco-score">${Math.round(score)}% match</span>
                  ${Helpers.foodThumb(dish, 'reco-emoji')}
                  <div class="reco-name">${dish.name}</div>
                  <div class="reco-meta">
                    <span>🔥 ${dish.kcal} kcal</span>
                    <span>💪 ${dish.protein}g</span>
                    <span>${Helpers.formatPrice(dish.price)}</span>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Abiertos ahora -->
          ${openRestaurants.length ? `
          <div class="section">
            <div class="section-head reveal">
              <h3>Abiertos ahora 🟢</h3>
              <span class="section-link" onclick="Router.navigate('#/restaurants')">Ver todos <i class="bi bi-chevron-right"></i></span>
            </div>
            <div class="h-scroll">
              ${openRestaurants.map(r => `
                <div class="open-card ripple-on" role="button" tabindex="0"
                     onclick="Router.navigate('#/restaurant/${r.id}')"
                     onkeydown="if(event.key==='Enter')Router.navigate('#/restaurant/${r.id}')">
                  <div class="open-emoji">${r.emoji}</div>
                  <div class="open-name">${r.name}</div>
                  <div class="open-meta">
                    <span class="rating"><span class="stars">★</span> ${r.rating}</span>
                    <span>· ${Helpers.formatDistance(r.distance)}</span>
                  </div>
                  <span class="badge-ucv badge-abierto">Abierto</span>
                </div>
              `).join('')}
            </div>
          </div>` : ''}

          <!-- Quick Actions -->
          <div class="section">
            <div class="section-head reveal"><h3>¿Qué quieres hacer hoy?</h3></div>
            <div class="quick-actions">
              <div class="quick-action reveal ripple-on" role="button" tabindex="0" onclick="Router.navigate('#/restaurants')">
                <div class="qa-icon" style="background: var(--success-100)">🥗</div>
                <div class="qa-content">
                  <h4>Menú saludable del día</h4>
                  <p>${menusCount} opciones hoy</p>
                </div>
                <span class="badge-ucv badge-nuevo qa-badge">Nuevo</span>
                <div class="qa-arrow"><i class="bi bi-chevron-right"></i></div>
              </div>

              <div class="quick-action reveal ripple-on" role="button" tabindex="0" onclick="Router.navigate('#/tips')">
                <div class="qa-icon" style="background: var(--warning-100)">💡</div>
                <div class="qa-content">
                  <h4>Consejos de alimentación</h4>
                  <p>${TIPS.length} tips para rendir mejor</p>
                </div>
                <div class="qa-arrow"><i class="bi bi-chevron-right"></i></div>
              </div>

              <div class="quick-action reveal ripple-on" role="button" tabindex="0" onclick="Router.navigate('#/search')">
                <div class="qa-icon" style="background: var(--accent-100)">🔍</div>
                <div class="qa-content">
                  <h4>Buscar y filtrar</h4>
                  <p>Por precio, calorías y más</p>
                </div>
                <div class="qa-arrow"><i class="bi bi-chevron-right"></i></div>
              </div>

              <div class="quick-action reveal ripple-on" role="button" tabindex="0" onclick="Router.navigate('#/schedule')">
                <div class="qa-icon" style="background: var(--info-100)">🕐</div>
                <div class="qa-content">
                  <h4>Horarios de atención</h4>
                  <p>${openCount} restaurantes abiertos</p>
                </div>
                <div class="qa-arrow"><i class="bi bi-chevron-right"></i></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  },

  handleSearch: Helpers.debounce(function(query) {
    const resultsContainer = document.getElementById('home-search-results');
    if (!resultsContainer) return;

    if (!query || query.length < 2) {
      resultsContainer.classList.remove('active');
      return;
    }

    const q = query.toLowerCase();
    const dishResults = DISHES.filter(d => d.name.toLowerCase().includes(q)).slice(0, 4);
    const restResults = RESTAURANTS.filter(r => r.name.toLowerCase().includes(q)).slice(0, 2);

    if (dishResults.length === 0 && restResults.length === 0) {
      resultsContainer.innerHTML = `
        <div class="search-result-item" onclick="HomePage.goToSearch()">
          <span style="color:var(--text-muted)">Sin coincidencias — abrir búsqueda avanzada</span>
        </div>`;
      resultsContainer.classList.add('active');
      return;
    }

    let html = '';
    restResults.forEach(r => {
      html += `
        <div class="search-result-item" onclick="Router.navigate('#/restaurant/${r.id}')">
          <span style="font-size:1.3rem">${r.emoji}</span>
          <div>
            <div class="fw-semibold text-sm">${r.name}</div>
            <div class="text-xs text-muted">📍 Restaurante</div>
          </div>
        </div>`;
    });
    dishResults.forEach(d => {
      html += `
        <div class="search-result-item" onclick="Router.navigate('#/dish/${d.id}')">
          <span style="font-size:1.3rem">${d.emoji}</span>
          <div>
            <div class="fw-semibold text-sm">${d.name}</div>
            <div class="text-xs text-muted">${d.kcal} kcal · ${Helpers.formatPrice(d.price)}</div>
          </div>
        </div>`;
    });
    html += `
      <div class="search-result-item" style="justify-content:center;color:var(--primary-600);font-weight:var(--font-bold)"
           onclick="HomePage.goToSearch()">
        Ver todos los resultados →
      </div>`;

    resultsContainer.innerHTML = html;
    resultsContainer.classList.add('active');
  }, 200),

  onSearchKey(e) {
    if (e.key === 'Enter') this.goToSearch();
  },

  goToSearch() {
    const input = document.getElementById('home-search');
    SearchPage.initialQuery = input ? input.value.trim() : '';
    Router.navigate('#/search');
  },

  afterRender() {
    this._outsideClick = (e) => {
      if (!e.target.closest('.search-bar')) {
        const results = document.getElementById('home-search-results');
        if (results) results.classList.remove('active');
      }
    };
    document.addEventListener('click', this._outsideClick);

    if (localStorage.getItem('comebien_show_onboarding') === 'true') {
      localStorage.removeItem('comebien_show_onboarding');
      HomePage.showOnboarding();
    }
  },

  destroy() {
    if (this._outsideClick) {
      document.removeEventListener('click', this._outsideClick);
      this._outsideClick = null;
    }
  },

  showOnboarding() {
    const overlay = document.createElement('div');
    overlay.className = 'onboarding-overlay';
    overlay.id = 'onboarding';
    let currentSlide = 0;

    function renderSlide() {
      const slide = ONBOARDING_SLIDES[currentSlide];
      overlay.innerHTML = `
        <div class="onboarding-card">
          <div class="onboarding-slide">
            <div class="slide-emoji">${slide.emoji}</div>
            <h2>${slide.title}</h2>
            <p>${slide.description}</p>
          </div>
          <div class="onboarding-dots">
            ${ONBOARDING_SLIDES.map((_, i) =>
              `<div class="onboarding-dot ${i === currentSlide ? 'active' : ''}"></div>`
            ).join('')}
          </div>
          <button class="btn-ucv btn-primary btn-block btn-lg" onclick="document.getElementById('onboarding').dispatchEvent(new Event('next'))">
            ${currentSlide === ONBOARDING_SLIDES.length - 1 ? '¡Empezar! 🚀' : 'Siguiente →'}
          </button>
        </div>`;
    }

    overlay.addEventListener('next', () => {
      currentSlide++;
      if (currentSlide >= ONBOARDING_SLIDES.length) {
        overlay.style.animation = 'fadeOut 0.3s ease forwards';
        setTimeout(() => overlay.remove(), 300);
      } else {
        renderSlide();
      }
    });

    renderSlide();
    document.body.appendChild(overlay);
  }
};
