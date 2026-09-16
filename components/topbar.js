function Topbar() {
  return `<header class="topbar">
    <button class="icon-button menu-toggle" id="menuToggle" aria-label="Ouvrir le menu">☰</button>
    <div class="breadcrumbs"><span>GymRat</span><b>/</b><strong id="breadcrumbLabel">Dashboard</strong></div>
    <div class="topbar-actions">
      <label class="global-search"><span>⌕</span><input id="globalSearch" type="search" placeholder="Search anything..." /></label>
      <button class="icon-button notification-button" data-view="notifications" aria-label="Notifications">♢<span></span></button>
      <div class="admin-profile"><div class="avatar avatar-lime">AS</div><div><strong>Amine Sliti</strong><small>Administrator</small></div><span class="chevron">⌄</span></div>
    </div>
  </header>`;
}

window.GymRatComponents = window.GymRatComponents || {};
window.GymRatComponents.Topbar = Topbar;
