// ============================================
// Come Bien UCV — Navbar (dual: bottom mobile / top desktop)
// Rendered into the persistent #app-nav element by the Router.
// ============================================

const Navbar = {
  tabs: [
    { id: 'home',        icon: 'bi-house-door',   iconActive: 'bi-house-door-fill',   label: 'Inicio',       route: '#/home',        where: 'both' },
    { id: 'restaurants', icon: 'bi-shop',         iconActive: 'bi-shop',              label: 'Restaurantes', route: '#/restaurants', where: 'both' },
    { id: 'schedule',    icon: 'bi-clock',        iconActive: 'bi-clock-fill',        label: 'Horarios',     route: '#/schedule',    where: 'desktop' },
    { id: 'tips',        icon: 'bi-lightbulb',    iconActive: 'bi-lightbulb-fill',    label: 'Tips',         route: '#/tips',        where: 'desktop' },
    { id: 'favorites',   icon: 'bi-heart',        iconActive: 'bi-heart-fill',        label: 'Favoritos',    route: '#/favorites',   where: 'both' },
    { id: 'profile',     icon: 'bi-person',       iconActive: 'bi-person-fill',       label: 'Perfil',       route: '#/profile',     where: 'mobile' }
  ],

  render(activeTab = 'home') {
    const favCount = FavoritesService.getFavoritesCount();
    const unread = (typeof NotificationsService !== 'undefined') ? NotificationsService.getUnreadCount() : 0;
    const user = AuthService.getCurrentUser();
    const avatar = user?.avatar || '🐯';

    const tabsHtml = this.tabs.map(tab => {
      const isActive = activeTab === tab.id;
      const whereClass = tab.where === 'desktop' ? 'only-desktop' : (tab.where === 'mobile' ? 'only-mobile' : '');
      const badge = (tab.id === 'favorites' && favCount > 0)
        ? `<span class="nav-badge">${favCount}</span>` : '';
      return `
        <button class="nav-item ${isActive ? 'active' : ''} ${whereClass}"
                onclick="Router.navigate('${tab.route}')"
                aria-label="${tab.label}" ${isActive ? 'aria-current="page"' : ''}>
          <i class="bi ${isActive ? tab.iconActive : tab.icon}"></i>
          ${badge}
          <span>${tab.label}</span>
        </button>`;
    }).join('');

    return `
      <a class="nav-brand" role="button" tabindex="0"
         onclick="Router.navigate('#/home')"
         onkeydown="if(event.key==='Enter')Router.navigate('#/home')">
        <img class="nav-brand-logo" src="assets/images/logo-main.svg" alt=""
             onerror="this.outerHTML='<span style=\\'font-size:1.4rem\\'>🛡️</span>'">
        <span>Come Bien UCV</span>
      </a>

      <div class="nav-tabs">${tabsHtml}</div>

      <div class="nav-actions">
        <button class="nav-action" aria-label="Buscar" onclick="Router.navigate('#/search')">
          <i class="bi bi-search"></i>
        </button>
        <button class="nav-action ${unread > 0 ? 'has-unread' : ''}" aria-label="Notificaciones"
                onclick="Notifications.toggle()">
          <i class="bi bi-bell"></i>
          ${unread > 0 ? `<span class="nav-badge">${unread}</span>` : ''}
        </button>
        <button class="nav-avatar" aria-label="Perfil" onclick="Router.navigate('#/profile')">${avatar}</button>
      </div>
    `;
  },

  mount(activeTab, hide) {
    const root = document.getElementById('app-nav');
    if (!root) return;
    if (hide) {
      root.classList.add('hidden');
      root.innerHTML = '';
      return;
    }
    root.classList.remove('hidden');
    root.dataset.active = activeTab || 'home';
    root.innerHTML = `<div class="nav-shell" role="navigation">${this.render(activeTab)}</div>`;
  },

  refresh() {
    const root = document.getElementById('app-nav');
    if (root && !root.classList.contains('hidden')) {
      this.mount(root.dataset.active || 'home', false);
    }
  }
};
