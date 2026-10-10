function Topbar() {
  let user = { name: 'Wissem bellil', role: 'Administrator', initials: 'WB', tone: 'lime' };
  try {
    const saved = localStorage.getItem('gymrat_user');
    if (saved) user = Object.assign(user, JSON.parse(saved));
  } catch (e) {}

  return `<header class="topbar">
    <button class="icon-button menu-toggle" id="menuToggle" aria-label="Ouvrir le menu">☰</button>
    <div class="breadcrumbs"><span>GymRat</span><b>/</b><strong id="breadcrumbLabel">Dashboard</strong></div>
    <div class="topbar-actions">
      <label class="global-search"><span>⌕</span><input id="globalSearch" type="search" placeholder="Rechercher adhérent, coach..." /></label>
      <button class="icon-button notification-button" data-view="notifications" aria-label="Notifications">🔔<span></span></button>
      <div class="admin-profile" title="Compte actif : ${user.name}">
        <div class="avatar ${user.tone === 'orange' ? 'avatar-orange' : 'avatar-lime'}">${user.initials || 'WB'}</div>
        <div><strong>${user.name}</strong><small>${user.role}</small></div>
        <button class="logout-icon-btn" data-action="logout" title="Se déconnecter" aria-label="Déconnexion">↪</button>
      </div>
    </div>
  </header>`;
}

window.GymRatComponents = window.GymRatComponents || {};
window.GymRatComponents.Topbar = Topbar;
