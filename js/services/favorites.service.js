// ============================================
// Come Bien UCV — Favorites Service
// ============================================

const FavoritesService = {
  STORAGE_KEY: 'comebien_favorites',

  _getFavorites() {
    return JSON.parse(localStorage.getItem(this.STORAGE_KEY) || '{"dishes":[],"restaurants":[]}');
  },

  _saveFavorites(favs) {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(favs));
  },

  addFavorite(type, itemId) {
    const favs = this._getFavorites();
    const key = type === 'dish' ? 'dishes' : 'restaurants';
    if (!favs[key].includes(itemId)) {
      favs[key].push(itemId);
      this._saveFavorites(favs);
      return true;
    }
    return false;
  },

  removeFavorite(type, itemId) {
    const favs = this._getFavorites();
    const key = type === 'dish' ? 'dishes' : 'restaurants';
    favs[key] = favs[key].filter(id => id !== itemId);
    this._saveFavorites(favs);
  },

  isFavorite(type, itemId) {
    const favs = this._getFavorites();
    const key = type === 'dish' ? 'dishes' : 'restaurants';
    return favs[key].includes(itemId);
  },

  getFavorites(type) {
    const favs = this._getFavorites();
    if (type === 'dish') {
      return favs.dishes.map(id => DISHES.find(d => d.id === id)).filter(Boolean);
    }
    if (type === 'restaurant') {
      return favs.restaurants.map(id => RESTAURANTS.find(r => r.id === id)).filter(Boolean);
    }
    return [];
  },

  getFavoritesCount() {
    const favs = this._getFavorites();
    return favs.dishes.length + favs.restaurants.length;
  },

  getDishFavoritesCount() {
    return this._getFavorites().dishes.length;
  },

  getRestaurantFavoritesCount() {
    return this._getFavorites().restaurants.length;
  },

  toggleFavorite(type, itemId) {
    if (this.isFavorite(type, itemId)) {
      this.removeFavorite(type, itemId);
      return false; // now not favorite
    } else {
      this.addFavorite(type, itemId);
      return true; // now is favorite
    }
  }
};
