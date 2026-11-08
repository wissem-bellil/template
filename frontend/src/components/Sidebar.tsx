import React from 'react';
import type { ViewType } from '../types';

interface SidebarProps {
  currentView: ViewType;
  onNavigate: (view: ViewType) => void;
  onLogout: () => void;
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentView,
  onNavigate,
  onLogout,
  isOpen,
  onClose
}) => {
  const mainNav: [ViewType, string, string, string?, boolean?][] = [
    ['dashboard', '⌂', 'Tableau de bord'],
    ['members', '♙', 'Adhérents', '1 248'],
    ['trainers', '✦', 'Coachs & Équipe', '6'],
    ['memberships', '◈', 'Abonnements', '5'],
    ['classes', '▦', 'Planning des Cours', '8'],
    ['bookings', '◫', 'Réservations', '8'],
    ['payments', '◒', 'Paiements & Reçus'],
    ['notifications', '◎', 'Notifications', '', true]
  ];

  return (
    <aside className={`sidebar ${isOpen ? 'open' : ''}`} id="sidebar">
      <div className="brand" onClick={() => onNavigate('dashboard')} style={{ cursor: 'pointer' }}>
        <span className="brand-mark">G</span>
        <span>
          Gym<span className="accent-text">Rat</span>
        </span>
      </div>

      <p className="eyebrow sidebar-label">Espace de travail</p>
      <nav className="main-nav" aria-label="Navigation principale">
        {mainNav.map(([view, icon, label, count, dot]) => (
          <button
            key={view}
            className={`nav-item ${currentView === view ? 'active' : ''}`}
            onClick={() => {
              onNavigate(view);
              onClose();
            }}
          >
            <span className="nav-icon">{icon}</span>
            {label}
            {count && <span className="nav-count">{count}</span>}
            {dot && <span className="notification-dot"></span>}
          </button>
        ))}
      </nav>

      <p className="eyebrow sidebar-label secondary-label">Gestion & Outils</p>
      <nav className="main-nav">
        <button
          className={`nav-item ${currentView === 'reports' ? 'active' : ''}`}
          onClick={() => {
            onNavigate('reports');
            onClose();
          }}
        >
          <span className="nav-icon">⌁</span>Rapports & Statistiques
        </button>
        <button
          className={`nav-item ${currentView === 'settings' ? 'active' : ''}`}
          onClick={() => {
            onNavigate('settings');
            onClose();
          }}
        >
          <span className="nav-icon">⚙</span>Paramètres Club
        </button>
      </nav>

      <div className="sidebar-footer">
        <div className="support-card">
          <span className="support-pulse"></span>
          <div>
            <strong>Système opérationnel</strong>
            <small>Tous les services sont en ligne</small>
          </div>
        </div>
        <button
          className="nav-item logout"
          onClick={onLogout}
          title="Déconnexion de GymRat"
        >
          <span className="nav-icon">↪</span>Déconnexion
        </button>
      </div>
    </aside>
  );
};
