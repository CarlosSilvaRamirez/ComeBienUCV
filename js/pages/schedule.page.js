// ============================================
// Come Bien UCV — Schedule Page
// ============================================

const SchedulePage = {
  render() {
    const today = new Date().getDay();
    const dayNames = ['D', 'L', 'M', 'M', 'J', 'V', 'S'];

    return `
      <div class="schedule-page">
        <div class="page-header">
          <button class="btn-back" onclick="Router.back()">
            <i class="bi bi-arrow-left"></i> Volver
          </button>
          <h2>🕐 Horarios de atención</h2>
          <p>Actualizado hoy</p>

          <!-- Day Selector -->
          <div class="day-selector">
            ${dayNames.map((letter, i) => `
              <button class="day-btn ${i === today ? 'active' : ''}" 
                      onclick="SchedulePage.selectDay(${i})"
                      data-day="${i}">
                ${letter}
                ${i === today ? '<span class="day-indicator">Hoy</span>' : ''}
              </button>
            `).join('')}
          </div>
        </div>

        <div class="container-app page-enter">
          <div class="schedules-list mt-4" id="schedules-list">
            ${SchedulePage.renderSchedules()}
          </div>
        </div>
      </div>
    `;
  },

  renderSchedules() {
    return RESTAURANTS.map(restaurant => {
      const isOpen = Helpers.isRestaurantOpen(restaurant.scheduleDetail);
      
      return `
        <div class="schedule-card reveal">
          <div class="flex items-center justify-between mb-3">
            <h4 style="margin-bottom:0">${restaurant.name}</h4>
            ${isOpen ? '<span class="schedule-now-indicator">Abierto ahora</span>' : ''}
          </div>
          ${Object.entries(restaurant.schedule).map(([day, time]) => `
            <div class="schedule-row">
              <span class="schedule-day">${day}</span>
              <span class="schedule-time ${time === 'Cerrado' ? 'closed' : ''}">${time}</span>
            </div>
          `).join('')}
        </div>
      `;
    }).join('');
  },

  selectDay(dayIndex) {
    // Update buttons
    document.querySelectorAll('.day-btn').forEach(btn => {
      btn.classList.toggle('active', parseInt(btn.dataset.day) === dayIndex);
    });

    // Show which restaurants are open on that day
    const list = document.getElementById('schedules-list');
    if (list) {
      list.innerHTML = RESTAURANTS.map(restaurant => {
        const schedule = restaurant.scheduleDetail[dayIndex];
        const isOpenThatDay = schedule !== null;
        const dayNameFull = Helpers.getDayName(dayIndex);
        
        return `
          <div class="schedule-card reveal">
            <div class="flex items-center justify-between mb-3">
              <h4 style="margin-bottom:0">${restaurant.name}</h4>
              <span class="badge-ucv ${isOpenThatDay ? 'badge-abierto' : 'badge-cerrado'}">
                ${isOpenThatDay ? `${schedule.open}–${schedule.close}` : 'Cerrado'}
              </span>
            </div>
            ${Object.entries(restaurant.schedule).map(([day, time]) => `
              <div class="schedule-row">
                <span class="schedule-day">${day}</span>
                <span class="schedule-time ${time === 'Cerrado' ? 'closed' : ''}">${time}</span>
              </div>
            `).join('')}
          </div>
        `;
      }).join('');
      if (typeof Motion !== 'undefined') Motion.init(list);
    }
  },

  afterRender() {}
};
