const dashboardData = window.GymRatData;
const dashboardMembers = dashboardData.members;
const dashboardGymData = dashboardData.gymData;

function Dashboard() {
  let user = { name: 'Wissem Bellil' };
  try {
    const saved = localStorage.getItem('gymrat_user');
    if (saved) user = JSON.parse(saved);
  } catch (e) {}

  const firstName = user.name ? user.name.split(' ')[0] : 'Wissem';
  const currentDate = new Date().toLocaleDateString('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });
  const capitalizedDate = currentDate.charAt(0).toUpperCase() + currentDate.slice(1);

  const stats = [
    ['Total Adhérents', '1,248', '+12.5% ce mois'],
    ['Membres Actifs', '1,124', '+8.2% ce mois'],
    ['Abonnements en cours', '1,630', '+4.1% ce mois'],
    ['Revenu Mensuel', '48,650 TND', '+16.8% vs N-1'],
    ['Pointages du jour', '186', '+24.6% vs hier'],
    ['Cours au planning', '24', '4 aujourd\'hui']
  ];

  const recentActivities = [
    ['↗', 'Nouvelle inscription', 'Sarra Mejri a rejoint Premium Annual', 'Il y a 2 min'],
    ['✓', 'Paiement reçu', 'Encaissement de 150 TND de Yassine Ben Amor', 'Il y a 28 min'],
    ['◷', 'Cours complet', 'HIIT Burn affiche complet ce soir (24/24)', 'Il y a 1 h'],
    ['♧', 'Alerte renouvellement', '3 abonnements expirent dans les 7 prochains jours', 'Il y a 3 h'],
    ['★', 'Avis coach 5 étoiles', 'Nour Chérif a reçu un avis d\'Omar Jaziri', 'Il y a 4 h']
  ];

  return `<div class="page-header">
    <div>
      <p class="eyebrow">${capitalizedDate}</p>
      <h1>Bonjour, ${firstName} <span class="accent-text">↗</span></h1>
      <p>Voici l'état en temps réel de votre club GymRat CRM aujourd'hui.</p>
    </div>
    <div class="header-actions">
      <button class="secondary-button" data-action="export">↓ Exporter CSV</button>
      <button class="primary-button" data-action="add-member">+ Ajouter un membre</button>
    </div>
  </div>

  <section class="stats-grid">
    ${stats.map(([label, value, meta]) => `
      <article class="stat-card">
        <span class="stat-label">${label}</span>
        <strong class="stat-value">${value}</strong>
        <span class="stat-meta">${meta}</span>
      </article>
    `).join('')}
  </section>

  <section class="dashboard-grid">
    <article class="panel chart-panel">
      <div class="panel-head">
        <div>
          <h2 class="panel-title">Évolution des Revenus</h2>
          <span class="panel-subtitle">Performance mensuelle des encaissements (en TND)</span>
        </div>
        <div class="legend">
          <span><i></i>Revenu réel</span>
          <button class="select-small" data-action="change-chart-period">6 derniers mois ⌄</button>
        </div>
      </div>
      <div class="chart-wrap">
        <svg class="chart-svg" viewBox="0 0 700 230" preserveAspectRatio="none">
          <defs>
            <linearGradient id="areaFill" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stop-color="#4da3ff" stop-opacity=".3"/>
              <stop offset="1" stop-color="#4da3ff" stop-opacity="0"/>
            </linearGradient>
          </defs>
          <path class="chart-grid" d="M0 30H700 M0 85H700 M0 140H700 M0 195H700"/>
          <path class="chart-area" d="M0 175 C55 158 67 160 115 146 S195 155 230 123 S305 129 345 104 S420 125 460 80 S530 100 575 58 S650 71 700 26 V230 H0Z"/>
          <path class="chart-line" d="M0 175 C55 158 67 160 115 146 S195 155 230 123 S305 129 345 104 S420 125 460 80 S530 100 575 58 S650 71 700 26"/>
          <circle class="chart-dot" cx="575" cy="58" r="5"/>
          <text class="chart-label" x="0" y="225">Août</text>
          <text class="chart-label" x="135" y="225">Sept</text>
          <text class="chart-label" x="270" y="225">Oct</text>
          <text class="chart-label" x="405" y="225">Nov</text>
          <text class="chart-label" x="540" y="225">Déc</text>
          <text class="chart-label" x="675" y="225">Jan</text>
        </svg>
      </div>
    </article>

    <article class="panel">
      <div class="panel-head">
        <div>
          <h2 class="panel-title">Activité Récente</h2>
          <span class="panel-subtitle">Derniers événements enregistrés</span>
        </div>
        <button class="link-button" data-view="notifications">Tout voir</button>
      </div>
      <div class="activity-list">
        ${recentActivities.map(([icon, title, copy, time]) => `
          <div class="activity-item">
            <div class="activity-icon">${icon}</div>
            <div class="item-copy">
              <strong>${title}</strong>
              <small>${copy}</small>
            </div>
            <span class="item-time">${time}</span>
          </div>
        `).join('')}
      </div>
    </article>
  </section>

  <section class="bottom-grid">
    <article class="panel">
      <div class="panel-head">
        <h2 class="panel-title">Prochains Cours</h2>
        <button class="link-button" data-view="classes">Planning</button>
      </div>
      <div class="session-list">
        ${dashboardGymData.classes.slice(0, 4).map(item => `
          <div class="session-item">
            <div class="session-date">AUJ<b>18h</b></div>
            <div class="item-copy">
              <strong>${item.name}</strong>
              <small>${item.trainer} · ${item.room}</small>
            </div>
            <span class="status-badge ${item.status === 'Full' ? 'status-expired' : 'status-confirmed'}">${item.capacity}</span>
          </div>
        `).join('')}
      </div>
    </article>

    <article class="panel">
      <div class="panel-head">
        <h2 class="panel-title">Derniers Encaissements</h2>
        <button class="link-button" data-view="payments">Paiements</button>
      </div>
      <div class="payment-list">
        ${dashboardGymData.payments.slice(0, 4).map(item => `
          <div class="payment-item">
            <div class="avatar avatar-lime">${initials(item.name)}</div>
            <div class="item-copy">
              <strong>${item.name}</strong>
              <small>${item.method}</small>
            </div>
            <div style="text-align:right;">
              <strong>${item.amount}</strong>
              <small class="item-time">${item.date.split('·')[0]}</small>
            </div>
          </div>
        `).join('')}
      </div>
    </article>

    <article class="panel">
      <div class="panel-head">
        <h2 class="panel-title">Derniers Inscrits</h2>
        <button class="link-button" data-view="members">Adhérents</button>
      </div>
      <div class="payment-list">
        ${dashboardMembers.slice(0, 4).map(item => `
          <div class="payment-item">
            <div class="avatar-sm ${item.tone || 'blue'}">${item.initials}</div>
            <div class="item-copy">
              <strong>${item.name}</strong>
              <small>${item.plan}</small>
            </div>
            <span class="item-time">${item.joined.split(' ')[0]} ${item.joined.split(' ')[1]}</span>
          </div>
        `).join('')}
      </div>
    </article>
  </section>`;
}

function initials(name) {
  return name.split(' ').map(part => part[0]).slice(0, 2).join('').toUpperCase();
}

window.GymRatComponents = window.GymRatComponents || {};
window.GymRatComponents.Dashboard = Dashboard;
