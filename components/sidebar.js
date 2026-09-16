function Sidebar() {
  return `<aside class="sidebar" id="sidebar">
    <div class="brand"><span class="brand-mark">G</span><span>Gym<span class="accent-text">Rat</span></span></div>
    <p class="eyebrow sidebar-label">Workspace</p>
    <nav class="main-nav" aria-label="Navigation principale">
      ${[
        ['dashboard', '⌂', 'Dashboard'], ['members', '♙', 'Members', '1248'], ['trainers', '✦', 'Trainers'],
        ['memberships', '◈', 'Memberships'], ['classes', '▦', 'Classes / Sessions'], ['bookings', '◫', 'Bookings'],
        ['payments', '◒', 'Payments'], ['access', '↗', 'Facility Access'], ['notifications', '◎', 'Notifications', '', true]
      ].map(([view, icon, label, count = '', dot = false]) => `<button class="nav-item ${view === 'dashboard' ? 'active' : ''}" data-view="${view}"><span class="nav-icon">${icon}</span>${label}${count ? `<span class="nav-count">${count}</span>` : ''}${dot ? '<span class="notification-dot"></span>' : ''}</button>`).join('')}
    </nav>
    <p class="eyebrow sidebar-label secondary-label">Manage</p>
    <nav class="main-nav">
      <button class="nav-item" data-view="reports"><span class="nav-icon">⌁</span>Reports / Statistics</button>
      <button class="nav-item" data-view="settings"><span class="nav-icon">⚙</span>Settings</button>
    </nav>
    <div class="sidebar-footer">
      <div class="support-card"><span class="support-pulse"></span><div><strong>System healthy</strong><small>All services operational</small></div></div>
      <button class="nav-item logout"><span class="nav-icon">↪</span>Logout</button>
    </div>
  </aside>`;
}

window.GymRatComponents = window.GymRatComponents || {};
window.GymRatComponents.Sidebar = Sidebar;
