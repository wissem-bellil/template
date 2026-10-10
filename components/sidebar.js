function Sidebar() {
  return `<aside class="sidebar" id="sidebar">
    <div class="brand">
      <span class="brand-mark">G</span>
      <span>Gym<span class="accent-text">Rat</span></span>
    </div>

    <p class="eyebrow sidebar-label">Espace de travail</p>
    <nav class="main-nav" aria-label="Navigation principale">
      ${[
        ['dashboard', '⌂', 'Tableau de bord'],
        ['members', '♙', 'Adhérents', '1 248'],
        ['trainers', '✦', 'Coachs & Équipe', '6'],
        ['memberships', '◈', 'Abonnements', '5'],
        ['classes', '▦', 'Planning des Cours', '8'],
        ['bookings', '◫', 'Réservations', '8'],
        ['payments', '◒', 'Paiements & Reçus'],
        ['access', '↗', 'Contrôle d\'Accès'],
        ['notifications', '◎', 'Notifications', '', true]
      ].map(([view, icon, label, count = '', dot = false]) => `
        <button class="nav-item ${view === 'dashboard' ? 'active' : ''}" data-view="${view}">
          <span class="nav-icon">${icon}</span>
          ${label}
          ${count ? `<span class="nav-count">${count}</span>` : ''}
          ${dot ? '<span class="notification-dot"></span>' : ''}
        </button>
      `).join('')}
    </nav>

    <p class="eyebrow sidebar-label secondary-label">Gestion & Outils</p>
    <nav class="main-nav">
      <button class="nav-item" data-view="reports">
        <span class="nav-icon">⌁</span>Rapports & Statistiques
      </button>
      <button class="nav-item" data-view="settings">
        <span class="nav-icon">⚙</span>Paramètres Club
      </button>
    </nav>

    <div class="sidebar-footer">
      <div class="support-card">
        <span class="support-pulse"></span>
        <div>
          <strong>Système opérationnel</strong>
          <small>Tous les services sont en ligne</small>
        </div>
      </div>
      <button class="nav-item logout" data-action="logout" title="Déconnexion de GymRat">
        <span class="nav-icon">↪</span>Déconnexion
      </button>
    </div>
  </aside>`;
}

window.GymRatComponents = window.GymRatComponents || {};
window.GymRatComponents.Sidebar = Sidebar;
