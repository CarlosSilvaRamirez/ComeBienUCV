// ============================================
// Come Bien UCV — Login Page
// ============================================

const LoginPage = {
  render() {
    return `
      <div class="auth-page">
        <div class="landing-particles" id="auth-particles"></div>
        <div class="auth-header">
          <div class="auth-logo">
            <img src="assets/images/logo.png" alt="Come Bien UCV" onerror="this.style.display='none'">
          </div>
          <h1>¡Bienvenido de vuelta!</h1>
          <p>Inicia sesión para ver tus restaurantes favoritos</p>
        </div>

        <div class="auth-body">
          <div class="text-center mb-4 d-none d-lg-block animate-fade-in-down" style="margin-top: -10px;">
            <img src="assets/images/logo-main.svg" alt="Come Bien UCV" style="width: 60px; height: 60px; margin: 0 auto 8px auto; display: block;">
            <h3 class="fw-bold" style="font-size: 1.25rem; color: var(--primary-700);">Come Bien UCV</h3>
          </div>
          <form class="auth-form" id="login-form" onsubmit="LoginPage.handleSubmit(event)">
            <div class="form-group">
              <label for="login-email">Correo electrónico</label>
              <input type="email" class="form-control-ucv" id="login-email" 
                     placeholder="tu.correo@ucv.edu.pe" required autocomplete="email">
              <div class="form-error" id="login-email-error"></div>
            </div>

            <div class="form-group">
              <label for="login-password">Contraseña</label>
              <div class="password-wrapper">
                <input type="password" class="form-control-ucv" id="login-password" 
                       placeholder="Tu contraseña" required autocomplete="current-password">
                <button type="button" class="password-toggle" onclick="LoginPage.togglePassword()">
                  <i class="bi bi-eye" id="login-eye-icon"></i>
                </button>
              </div>
              <div class="form-error" id="login-password-error"></div>
            </div>

            <div class="form-group auth-extras">
              <label>
                <input type="checkbox" id="login-remember" checked class="custom-checkbox" style="margin-right: 8px;">
                Recordarme
              </label>
              <a href="#">¿Olvidaste tu contraseña?</a>
            </div>

            <div class="form-group auth-submit">
              <button type="submit" class="btn-ucv btn-primary btn-block btn-lg" id="login-btn">
                <span class="btn-text">Iniciar sesión</span>
              </button>
            </div>
          </form>
        </div>

        <div class="auth-footer">
          ¿No tienes cuenta? 
          <a href="#/register" onclick="Router.navigate('#/register'); return false;">Regístrate gratis</a>
        </div>
      </div>
    `;
  },

  afterRender() {
    const container = document.getElementById('auth-particles');
    if (container) {
      for (let i = 0; i < 12; i++) {
        const particle = document.createElement('div');
        particle.className = 'landing-particle';
        const size = Math.random() * 60 + 20;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.top = `${Math.random() * 100}%`;
        particle.style.animationDelay = `${Math.random() * 5}s`;
        particle.style.animationDuration = `${4 + Math.random() * 4}s`;
        container.appendChild(particle);
      }
    }

    // Prefill remembered account
    const remembered = AuthService.getRememberedEmail();
    const emailInput = document.getElementById('login-email');
    const remember = document.getElementById('login-remember');
    if (remembered && emailInput) {
      emailInput.value = remembered;
      if (remember) remember.checked = true;
      const pass = document.getElementById('login-password');
      if (pass) setTimeout(() => pass.focus(), 100);
    } else if (remember) {
      remember.checked = false;
    }
  },

  togglePassword() {
    const input = document.getElementById('login-password');
    const icon = document.getElementById('login-eye-icon');
    if (input.type === 'password') {
      input.type = 'text';
      icon.className = 'bi bi-eye-slash';
    } else {
      input.type = 'password';
      icon.className = 'bi bi-eye';
    }
  },

  async handleSubmit(e) {
    e.preventDefault();
    const btn = document.getElementById('login-btn');
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;

    // Clear errors
    document.querySelectorAll('.form-error').forEach(el => {
      el.textContent = '';
      el.classList.remove('visible');
    });

    // Validate
    if (!email) {
      LoginPage.showError('login-email-error', 'Ingresa tu correo');
      return;
    }
    if (!password) {
      LoginPage.showError('login-password-error', 'Ingresa tu contraseña');
      return;
    }

    // Loading
    btn.classList.add('btn-loading');

    // Simulate small delay for UX
    await new Promise(r => setTimeout(r, 600));

    const result = await AuthService.login(email, password);

    btn.classList.remove('btn-loading');

    if (result.success) {
      const remember = document.getElementById('login-remember');
      if (remember && remember.checked) AuthService.setRememberedEmail(email);
      else AuthService.clearRememberedEmail();
      Toast.success(`¡Hola ${result.user.name}! 👋`);
      Router.navigate('#/home');
    } else {
      LoginPage.showError('login-password-error', result.error);
      document.getElementById('login-form').classList.add('animate-shake');
      setTimeout(() => document.getElementById('login-form').classList.remove('animate-shake'), 500);
    }
  },

  showError(id, message) {
    const el = document.getElementById(id);
    if (el) {
      el.textContent = message;
      el.classList.add('visible');
    }
  }
};
