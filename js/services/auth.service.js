// ============================================
// Come Bien UCV — Auth Service (LocalStorage)
// ============================================

const AuthService = {
  STORAGE_KEY: 'comebien_users',
  SESSION_KEY: 'comebien_session',

  _getUsers() {
    return JSON.parse(localStorage.getItem(this.STORAGE_KEY) || '[]');
  },

  _saveUsers(users) {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(users));
  },

  async _hashPassword(password) {
    const encoder = new TextEncoder();
    const data = encoder.encode(password + 'comebien_ucv_salt');
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
  },

  async register({ name, email, career, password }) {
    const users = this._getUsers();
    
    if (users.find(u => u.email === email.toLowerCase())) {
      return { success: false, error: 'Este correo ya está registrado.' };
    }

    const hashedPassword = await this._hashPassword(password);
    const newUser = {
      id: Helpers.generateId(),
      name: name.trim(),
      email: email.toLowerCase().trim(),
      career: career,
      password: hashedPassword,
      avatar: '🐯',
      createdAt: new Date().toISOString(),
      notifications: true,
      theme: 'light'
    };

    users.push(newUser);
    this._saveUsers(users);
    
    // Auto login after register
    this._setSession(newUser);
    
    return { success: true, user: newUser };
  },

  async login(email, password) {
    const users = this._getUsers();
    const hashedPassword = await this._hashPassword(password);
    const user = users.find(u => u.email === email.toLowerCase().trim() && u.password === hashedPassword);

    if (!user) {
      return { success: false, error: 'Correo o contraseña incorrectos.' };
    }

    this._setSession(user);
    return { success: true, user };
  },

  logout() {
    localStorage.removeItem(this.SESSION_KEY);
  },

  _setSession(user) {
    const session = {
      userId: user.id,
      name: user.name,
      email: user.email,
      career: user.career,
      avatar: user.avatar,
      loginAt: new Date().toISOString()
    };
    localStorage.setItem(this.SESSION_KEY, JSON.stringify(session));
  },

  getCurrentUser() {
    const session = JSON.parse(localStorage.getItem(this.SESSION_KEY));
    if (!session) return null;
    return session;
  },

  isAuthenticated() {
    return this.getCurrentUser() !== null;
  },

  getFullUser() {
    const session = this.getCurrentUser();
    if (!session) return null;
    const users = this._getUsers();
    return users.find(u => u.id === session.userId) || null;
  },

  updateProfile(updates) {
    const session = this.getCurrentUser();
    if (!session) return false;

    const users = this._getUsers();
    const index = users.findIndex(u => u.id === session.userId);
    if (index === -1) return false;

    Object.assign(users[index], updates);
    this._saveUsers(users);

    // Update session too
    if (updates.name) session.name = updates.name;
    if (updates.avatar) session.avatar = updates.avatar;
    if (updates.career) session.career = updates.career;
    localStorage.setItem(this.SESSION_KEY, JSON.stringify(session));

    return true;
  },

  async changePassword(currentPassword, newPassword) {
    const session = this.getCurrentUser();
    if (!session) return { success: false, error: 'No hay sesión activa.' };
    if (!newPassword || newPassword.length < 6) {
      return { success: false, error: 'La nueva contraseña debe tener al menos 6 caracteres.' };
    }
    const users = this._getUsers();
    const idx = users.findIndex(u => u.id === session.userId);
    if (idx === -1) return { success: false, error: 'Usuario no encontrado.' };

    const currentHash = await this._hashPassword(currentPassword);
    if (users[idx].password !== currentHash) {
      return { success: false, error: 'La contraseña actual es incorrecta.' };
    }
    users[idx].password = await this._hashPassword(newPassword);
    this._saveUsers(users);
    return { success: true };
  },

  // ── Remember account (email prefill) ──
  REMEMBER_KEY: 'comebien_remember',

  setRememberedEmail(email) {
    if (email) localStorage.setItem(this.REMEMBER_KEY, email.toLowerCase().trim());
  },

  getRememberedEmail() {
    return localStorage.getItem(this.REMEMBER_KEY) || '';
  },

  clearRememberedEmail() {
    localStorage.removeItem(this.REMEMBER_KEY);
  },

  getPasswordStrength(password) {
    let score = 0;
    if (password.length >= 6) score++;
    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;
    
    if (score <= 1) return { level: 'weak', text: 'Débil', bars: 1 };
    if (score <= 3) return { level: 'medium', text: 'Media', bars: 3 };
    return { level: 'strong', text: 'Fuerte', bars: 5 };
  }
};
