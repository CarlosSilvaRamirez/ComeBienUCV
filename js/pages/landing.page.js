// ============================================
// Come Bien UCV — Landing Page
// ============================================

const LandingPage = {
  render() {
    return `
      <div class="landing-page">
        <div class="landing-particles" id="landing-particles"></div>
        <div class="landing-content">
          <div class="landing-logo">
            <img src="assets/images/logo.png" alt="Come Bien UCV" onerror="this.style.display='none'">
          </div>
          <h1 class="landing-title">Come Bien UCV</h1>
          <p class="landing-subtitle typing-caret">Tu guía nutricional universitaria 🎓</p>

          <div class="landing-stats">
            <div class="landing-stat">
              <span class="stat-num" data-count="20" data-count-suffix="+">0</span>
              <span class="stat-text">Restaurantes</span>
            </div>
            <div class="landing-stat">
              <span class="stat-num" data-count="130" data-count-suffix="+">0</span>
              <span class="stat-text">Platos</span>
            </div>
            <div class="landing-stat">
              <span class="stat-num" data-count="100" data-count-suffix="%">0</span>
              <span class="stat-text">Info nutricional</span>
            </div>
          </div>

          <div class="landing-actions">
            <button class="btn-ucv btn-primary btn-block btn-lg" onclick="Router.navigate('#/register')">
              Crear cuenta gratis
            </button>
            <button class="btn-ucv btn-outline btn-block btn-lg" onclick="Router.navigate('#/login')">
              Ya tengo cuenta
            </button>
          </div>
        </div>
        <div class="landing-footer">
          Universidad César Vallejo · Carrera de Nutrición
        </div>
      </div>
    `;
  },

  afterRender() {
    // Create floating particles
    const container = document.getElementById('landing-particles');
    if (container) {
      for (let i = 0; i < 15; i++) {
        const particle = document.createElement('div');
        particle.className = 'landing-particle';
        const size = Math.random() * 80 + 20;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.top = `${Math.random() * 100}%`;
        particle.style.animationDelay = `${Math.random() * 5}s`;
        particle.style.animationDuration = `${4 + Math.random() * 4}s`;
        container.appendChild(particle);
      }
    }
  }
};
