import React from 'react';
import type { User, ViewType } from '../types';

interface TopbarProps {
  currentView: ViewType;
  breadcrumbLabel: string;
  user: User;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onToggleSidebar: () => void;
  onGlobalSearch: (q: string) => void;
  onNavigate: (view: ViewType) => void;
  onLogout: () => void;
}

export const Topbar: React.FC<TopbarProps> = ({
  breadcrumbLabel,
  user,
  theme,
  onToggleTheme,
  onToggleSidebar,
  onGlobalSearch,
  onNavigate,
  onLogout
}) => {
  return (
    <header className="topbar">
      <button
        className="icon-button menu-toggle"
        id="menuToggle"
        aria-label="Ouvrir le menu"
        onClick={onToggleSidebar}
      >
        ☰
      </button>

      <div className="breadcrumbs">
        <span>GymRat</span>
        <b>/</b>
        <strong id="breadcrumbLabel">{breadcrumbLabel}</strong>
      </div>

      <div className="topbar-actions">
        <label className="global-search">
          <span>⌕</span>
          <input
            id="globalSearch"
            type="search"
            placeholder="Rechercher adhérent, coach..."
            onChange={e => onGlobalSearch(e.target.value)}
          />
        </label>

        <button
          className="icon-button notification-button"
          aria-label="Notifications"
          onClick={() => onNavigate('notifications')}
        >
          🔔<span></span>
        </button>

        <button
          className="theme-toggle-btn"
          id="themeToggleBtn"
          title="Basculer Thème Clair / Sombre"
          aria-label="Changer de thème"
          onClick={onToggleTheme}
        >
          {theme === 'light' ? '🌙' : '☀️'}
        </button>

        <div className="admin-profile" title={`Compte actif : ${user.name}`}>
          <div className="avatar avatar-metallic-black">{user.initials || 'WB'}</div>
          <div>
            <strong>{user.name}</strong>
            <small>{user.role}</small>
          </div>
          <button
            className="logout-icon-btn"
            onClick={onLogout}
            title="Se déconnecter"
            aria-label="Déconnexion"
          >
            ↪
          </button>
        </div>
      </div>
    </header>
  );
};
