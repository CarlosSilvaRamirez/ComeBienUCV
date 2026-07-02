// ============================================
// Come Bien UCV — SPA Router v2 (Hash-based)
// Directional transitions, page destroy hooks,
// 404, persistent navbar, motion init.
// ============================================

const Router = {
  routes: {},
  history: [],
  currentHash: null,
  _currentPage: null,
  _firstLoad: true,

  init() {
    this.routes = {
      '#/landing':     { page: LandingPage,  auth: false, hideNav: true },
      '#/login':       { page: LoginPage,    auth: false, hideNav: true },
      '#/register':    { page: RegisterPage, auth: false, hideNav: true },
      '#/home':        { page: HomePage,        auth: true, tab: 'home' },
      '#/restaurants': { page: RestaurantsPage, auth: true, tab: 'restaurants' },
      '#/search':      { page: SearchPage,      auth: true, tab: 'restaurants' },
      '#/schedule':    { page: SchedulePage,    auth: true, tab: 'schedule' },
      '#/tips':        { page: TipsPage,        auth: true, tab: 'tips' },
      '#/favorites':   { page: FavoritesPage,   auth: true, tab: 'favorites' },
      '#/profile':     { page: ProfilePage,     auth: true, tab: 'profile' }
    };

    window.addEventListener('hashchange', () => this.handleRoute());
    this.handleRoute();
  },

  reduced() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  },

  resolve(hash) {
    if (hash.startsWith('#/restaurant/')) {
      return { page: RestaurantDetailPage, auth: true, tab: 'restaurants', param: hash.replace('#/restaurant/', ''), detail: true };
    }
    if (hash.startsWith('#/dish/')) {
      return { page: DishDetailPage, auth: true, tab: 'restaurants', param: hash.replace('#/dish/', ''), detail: true };
    }
    return this.routes[hash] || null;
  },

  handleRoute() {
    const hash = window.location.hash || '#/landing';
    const route = this.resolve(hash);

    if (!route) { return this.renderNotFound(hash); }

    if (route.auth && !AuthService.isAuthenticated()) {
      window.location.hash = '#/login';
      return;
    }
    if (!route.auth && AuthService.isAuthenticated() && hash === '#/landing') {
      window.location.hash = '#/home';
      return;
    }

    if (this.currentHash && this.currentHash !== hash) {
      this.history.push(this.currentHash);
      if (this.history.length > 30) this.history.shift();
    }
    this.currentHash = hash;

    const animate = !this._firstLoad && !this.reduced();
    const pc = document.getElementById('page-content');
    if (!pc) return;

    const run = () => this._render(route);
    if (animate) {
      pc.classList.add('route-leaving');
      setTimeout(() => { pc.classList.remove('route-leaving'); run(); }, 150);
    } else {
      run();
    }
    this._firstLoad = false;
  },

  _render(route) {
    // Destroy previous page (cleanup listeners/timers)
    if (this._currentPage && typeof this._currentPage.destroy === 'function') {
      try { this._currentPage.destroy(); } catch (e) { /* noop */ }
    }
    // Close transient UI
    if (typeof Notifications !== 'undefined') Notifications.close();

    const pc = document.getElementById('page-content');
    const html = route.param ? route.page.render(route.param) : route.page.render();
    pc.innerHTML = html;

    // Enter animation on the page root
    const root = pc.firstElementChild;
    if (root && !this.reduced()) {
      root.classList.add(route.detail ? 'page-enter-right' : 'page-enter');
    }

    this._currentPage = route.page;

    // Navbar
    Navbar.mount(route.tab, !!route.hideNav);

    // afterRender + motion
    setTimeout(() => {
      if (typeof route.page.afterRender === 'function') {
        if (route.param) route.page.afterRender(route.param);
        else route.page.afterRender();
      }
      if (typeof Motion !== 'undefined') Motion.init(pc);
    }, 30);

    window.scrollTo(0, 0);
  },

  renderNotFound(hash) {
    if (this._currentPage && typeof this._currentPage.destroy === 'function') {
      try { this._currentPage.destroy(); } catch (e) {}
    }
    this._currentPage = null;
    const pc = document.getElementById('page-content');
    if (!pc) return;
    Navbar.mount(null, true);
    pc.innerHTML = `
      <div class="notfound-page page-enter">
        <div class="notfound-emoji animate-float">🍽️</div>
        <h1>404</h1>
        <p>No encontramos la página <code>${Helpers.escapeHtml(hash)}</code>.</p>
        <button class="btn-ucv btn-primary btn-lg" onclick="Router.navigate('${AuthService.isAuthenticated() ? '#/home' : '#/landing'}')">
          <i class="bi bi-house-door"></i> Volver al inicio
        </button>
      </div>`;
    this._firstLoad = false;
  },

  navigate(hash) {
    if (window.location.hash === hash) this.handleRoute();
    else window.location.hash = hash;
  },

  back() {
    const prev = this.history.pop();
    if (prev) window.location.hash = prev;
    else window.location.hash = AuthService.isAuthenticated() ? '#/home' : '#/landing';
  }
};
