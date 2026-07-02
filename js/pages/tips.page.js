// ============================================
// Come Bien UCV — Tips Page
// ============================================

const TipsPage = {
  render() {
    const week = Math.floor((new Date() - new Date(new Date().getFullYear(), 0, 1)) / (7 * 864e5));
    const featured = TIPS[week % TIPS.length];
    const rest = TIPS.filter(t => t.id !== featured.id);

    return `
      <div class="tips-page">
        <div class="tips-header">
          <button class="btn-back" onclick="Router.back()" style="background:rgba(0,0,0,0.15)">
            <i class="bi bi-arrow-left"></i> Volver
          </button>
          <h2>💡 Hábitos para rendir mejor</h2>
          <p>${TIPS.length} consejos de nutrición para estudiantes</p>
        </div>

        <div class="container-app">
          <!-- Tip of the week -->
          <div class="tip-featured reveal-scale" style="background:${featured.color}">
            <span class="tip-featured-label">⭐ Tip de la semana</span>
            <div class="tip-featured-icon animate-float">${featured.icon}</div>
            <h3>${featured.title}</h3>
            <p>${featured.description}</p>
          </div>

          <div class="tips-list mt-4">
            ${rest.map((tip, i) => `
              <div class="tip-card reveal" style="background:${tip.color}; --reveal-delay:${(i % 3) * 0.06}s">
                <div class="tip-icon">${tip.icon}</div>
                <h4>${tip.title}</h4>
                <p>${tip.description}</p>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  },

  afterRender() { /* reveal handled by Motion */ }
};
