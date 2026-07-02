// ============================================
// Come Bien UCV — Register Page
// ============================================

const RegisterPage = {
  render() {
    return `
      <div class="auth-page">
        <div class="landing-particles" id="auth-particles"></div>
        <div class="auth-header">
          <div class="auth-logo">
            <img src="assets/images/logo.png" alt="Come Bien UCV" onerror="this.style.display='none'">
          </div>
          <h1>Crea tu cuenta</h1>
          <p>Únete a la comunidad Come Bien UCV</p>
        </div>

        <div class="auth-body">
          <div class="text-center mb-4 d-none d-lg-block animate-fade-in-down" style="margin-top: -10px;">
            <img src="assets/images/logo-main.svg" alt="Come Bien UCV" style="width: 60px; height: 60px; margin: 0 auto 8px auto; display: block;">
            <h3 class="fw-bold" style="font-size: 1.25rem; color: var(--primary-700);">Come Bien UCV</h3>
          </div>
          <form class="auth-form" id="register-form" onsubmit="RegisterPage.handleSubmit(event)">
            <div class="form-group">
              <label for="reg-name">Nombre completo</label>
              <input type="text" class="form-control-ucv" id="reg-name" 
                     placeholder="María González" required autocomplete="name">
              <div class="form-error" id="reg-name-error"></div>
            </div>

            <div class="form-group">
              <label for="reg-email">Correo electrónico</label>
              <input type="email" class="form-control-ucv" id="reg-email" 
                     placeholder="tu.correo@ucv.edu.pe" required autocomplete="email">
              <div class="form-error" id="reg-email-error"></div>
            </div>

            <div class="form-group">
              <label for="reg-career">Carrera</label>
              <select class="form-select-ucv" id="reg-career" required>
                <option value="">Selecciona tu carrera</option>
                <option value="Nutrición">Nutrición</option>
                <option value="Medicina">Medicina</option>
                <option value="Enfermería">Enfermería</option>
                <option value="Psicología">Psicología</option>
                <option value="Odontología">Odontología</option>
                <option value="Farmacia">Farmacia</option>
                <option value="Ingeniería">Ingeniería</option>
                <option value="Derecho">Derecho</option>
                <option value="Administración">Administración</option>
                <option value="Contabilidad">Contabilidad</option>
                <option value="Arquitectura">Arquitectura</option>
                <option value="Educación">Educación</option>
                <option value="Otra">Otra</option>
              </select>
              <div class="form-error" id="reg-career-error"></div>
            </div>

            <div class="form-group">
              <label for="reg-password">Contraseña</label>
              <div class="password-wrapper">
                <input type="password" class="form-control-ucv" id="reg-password" 
                       placeholder="Mínimo 6 caracteres" required autocomplete="new-password"
                       oninput="RegisterPage.checkStrength()">
                <button type="button" class="password-toggle" onclick="RegisterPage.togglePassword('reg-password', 'reg-eye-1')">
                  <i class="bi bi-eye" id="reg-eye-1"></i>
                </button>
              </div>
              <div class="strength-indicator" id="strength-indicator" style="display:none">
                <div class="strength-bars">
                  <div class="strength-bar" id="str-bar-1"></div>
                  <div class="strength-bar" id="str-bar-2"></div>
                  <div class="strength-bar" id="str-bar-3"></div>
                  <div class="strength-bar" id="str-bar-4"></div>
                  <div class="strength-bar" id="str-bar-5"></div>
                </div>
                <span class="strength-text" id="strength-text"></span>
              </div>
              <div class="form-error" id="reg-password-error"></div>
            </div>

            <div class="form-group">
              <label for="reg-confirm">Confirmar contraseña</label>
              <div class="password-wrapper">
                <input type="password" class="form-control-ucv" id="reg-confirm" 
                       placeholder="Repite tu contraseña" required autocomplete="new-password">
                <button type="button" class="password-toggle" onclick="RegisterPage.togglePassword('reg-confirm', 'reg-eye-2')">
                  <i class="bi bi-eye" id="reg-eye-2"></i>
                </button>
              </div>
              <div class="form-error" id="reg-confirm-error"></div>
            </div>

            <div class="form-group">
              <label class="d-flex align-items-center">
                <input type="checkbox" id="reg-remember" checked class="custom-checkbox" style="margin-right: 8px;">
                Recordar mis datos
              </label>
            </div>

            <div class="auth-submit">
              <button type="submit" class="btn-ucv btn-primary btn-block btn-lg" id="register-btn">
                <span class="btn-text">Crear mi cuenta</span>
              </button>
            </div>
          </form>
        </div>

        <div class="auth-footer">
          ¿Ya tienes cuenta? 
          <a href="#/login" onclick="Router.navigate('#/login'); return false;">Inicia sesión</a>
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
  },

  togglePassword(inputId, iconId) {
    const input = document.getElementById(inputId);
    const icon = document.getElementById(iconId);
    if (input.type === 'password') {
      input.type = 'text';
      icon.className = 'bi bi-eye-slash';
    } else {
      input.type = 'password';
      icon.className = 'bi bi-eye';
    }
  },

  checkStrength() {
    const password = document.getElementById('reg-password').value;
    const indicator = document.getElementById('strength-indicator');
    
    if (!password) {
      indicator.style.display = 'none';
      return;
    }
    
    indicator.style.display = 'block';
    const strength = AuthService.getPasswordStrength(password);
    
    for (let i = 1; i <= 5; i++) {
      const bar = document.getElementById(`str-bar-${i}`);
      bar.className = 'strength-bar';
      if (i <= strength.bars) {
        bar.classList.add(strength.level);
      }
    }
    
    document.getElementById('strength-text').textContent = `Seguridad: ${strength.text}`;
  },

  async handleSubmit(e) {
    e.preventDefault();
    const btn = document.getElementById('register-btn');
    
    const name = document.getElementById('reg-name').value;
    const email = document.getElementById('reg-email').value;
    const career = document.getElementById('reg-career').value;
    const password = document.getElementById('reg-password').value;
    const confirm = document.getElementById('reg-confirm').value;

    // Clear errors
    document.querySelectorAll('.form-error').forEach(el => {
      el.textContent = '';
      el.classList.remove('visible');
    });

    // Validate
    let hasError = false;
    if (!name || name.length < 2) {
      RegisterPage.showError('reg-name-error', 'Ingresa tu nombre completo');
      hasError = true;
    }
    if (!email) {
      RegisterPage.showError('reg-email-error', 'Ingresa tu correo');
      hasError = true;
    }
    if (!career) {
      RegisterPage.showError('reg-career-error', 'Selecciona tu carrera');
      hasError = true;
    }
    if (password.length < 6) {
      RegisterPage.showError('reg-password-error', 'Mínimo 6 caracteres');
      hasError = true;
    }
    if (password !== confirm) {
      RegisterPage.showError('reg-confirm-error', 'Las contraseñas no coinciden');
      hasError = true;
    }

    if (hasError) return;

    btn.classList.add('btn-loading');
    await new Promise(r => setTimeout(r, 800));

    const result = await AuthService.register({ name, email, career, password });

    btn.classList.remove('btn-loading');

    if (result.success) {
      const remember = document.getElementById('reg-remember');
      if (remember && remember.checked) AuthService.setRememberedEmail(email);
      Helpers.showConfetti();
      Toast.success('¡Cuenta creada exitosamente! 🎉');
      
      // Mark that we need to show onboarding
      localStorage.setItem('comebien_show_onboarding', 'true');
      
      setTimeout(() => Router.navigate('#/home'), 1000);
    } else {
      RegisterPage.showError('reg-email-error', result.error);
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
