import React from 'react';
import type { User, GymData, Member, ViewType } from '../types';
import { getInitials, exportCSVData } from '../utils/formatters';

interface DashboardProps {
  user: User;
  members: Member[];
  gymData: GymData;
  onNavigate: (view: ViewType) => void;
  onOpenAddMember: () => void;
  onNotify: (msg: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  user,
  members,
  gymData,
  onNavigate,
  onOpenAddMember,
  onNotify
}) => {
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
    ['Cours au planning', '24', "4 aujourd'hui"]
  ];

  const recentActivities = [
    ['↗', 'Nouvelle inscription', 'Sarra Mejri a rejoint Premium Annual', 'Il y a 2 min'],
    ['✓', 'Paiement reçu', 'Encaissement de 150 TND de Yassine Ben Amor', 'Il y a 28 min'],
    ['◷', 'Cours complet', 'HIIT Burn affiche complet ce soir (24/24)', 'Il y a 1 h'],
    ['♧', 'Alerte renouvellement', '3 abonnements expirent dans les 7 prochains jours', 'Il y a 3 h'],
    ['★', 'Avis coach 5 étoiles', 'Nour Chérif a reçu un avis d\'Omar Jaziri', 'Il y a 4 h']
  ];

  const handleExport = () => {
    const filename = `gymrat-dashboard-${new Date().toISOString().slice(0, 10)}.csv`;
    const rows: (string | number)[][] = [
      ['ID', 'Nom', 'Email', 'Telephone', 'Formule', 'Date_Inscription', 'Statut', 'Visites'],
      ...members.map(m => [
        m.id,
        m.name,
        m.email,
        m.phone || '',
        m.plan,
        m.joined,
        m.status,
        m.visits || 0
      ])
    ];
    exportCSVData(filename, rows);
    onNotify(`Export CSV généré : ${filename}`);
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <p className="eyebrow">{capitalizedDate}</p>
          <h1>
            Bonjour, {firstName} <span className="accent-text">↗</span>
          </h1>
          <p>Voici l'état en temps réel de votre club GymRat CRM aujourd'hui.</p>
        </div>
        <div className="header-actions">
          <button className="secondary-button" onClick={handleExport}>
            ↓ Exporter CSV
          </button>
          <button className="primary-button" onClick={onOpenAddMember}>
            + Ajouter un membre
          </button>
        </div>
      </div>

      <section className="stats-grid">
        {stats.map(([label, value, meta]) => (
          <article className="stat-card" key={label}>
            <span className="stat-label">{label}</span>
            <strong className="stat-value">{value}</strong>
            <span className="stat-meta">{meta}</span>
          </article>
        ))}
      </section>

      <section className="dashboard-grid">
        <article className="panel chart-panel">
          <div className="panel-head">
            <div>
              <h2 className="panel-title">Évolution des Revenus</h2>
              <span className="panel-subtitle">Performance mensuelle des encaissements (en TND)</span>
            </div>
            <div className="legend">
              <span>
                <i></i>Revenu réel
              </span>
              <button
                className="select-small"
                onClick={() => onNotify('Période du graphique : 6 derniers mois')}
              >
                6 derniers mois ⌄
              </button>
            </div>
          </div>
          <div className="chart-wrap">
            <svg className="chart-svg" viewBox="0 0 700 230" preserveAspectRatio="none">
              <defs>
                <linearGradient id="areaFill" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0" stopColor="#4da3ff" stopOpacity=".3" />
                  <stop offset="1" stopColor="#4da3ff" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path className="chart-grid" d="M0 30H700 M0 85H700 M0 140H700 M0 195H700" />
              <path
                className="chart-area"
                d="M0 175 C55 158 67 160 115 146 S195 155 230 123 S305 129 345 104 S420 125 460 80 S530 100 575 58 S650 71 700 26 V230 H0Z"
              />
              <path
                className="chart-line"
                d="M0 175 C55 158 67 160 115 146 S195 155 230 123 S305 129 345 104 S420 125 460 80 S530 100 575 58 S650 71 700 26"
              />
              <circle className="chart-dot" cx="575" cy="58" r="5" />
              <text className="chart-label" x="0" y="225">
                Août
              </text>
              <text className="chart-label" x="135" y="225">
                Sept
              </text>
              <text className="chart-label" x="270" y="225">
                Oct
              </text>
              <text className="chart-label" x="405" y="225">
                Nov
              </text>
              <text className="chart-label" x="540" y="225">
                Déc
              </text>
              <text className="chart-label" x="675" y="225">
                Jan
              </text>
            </svg>
          </div>
        </article>

        <article className="panel">
          <div className="panel-head">
            <div>
              <h2 className="panel-title">Activité Récente</h2>
              <span className="panel-subtitle">Derniers événements enregistrés</span>
            </div>
            <button className="link-button" onClick={() => onNavigate('notifications')}>
              Tout voir
            </button>
          </div>
          <div className="activity-list">
            {recentActivities.map(([icon, title, copy, time], index) => (
              <div className="activity-item" key={index}>
                <div className="activity-icon">{icon}</div>
                <div className="item-copy">
                  <strong>{title}</strong>
                  <small>{copy}</small>
                </div>
                <span className="item-time">{time}</span>
              </div>
            ))}
          </div>
        </article>
      </section>

      <section className="bottom-grid">
        <article className="panel">
          <div className="panel-head">
            <h2 className="panel-title">Prochains Cours</h2>
            <button className="link-button" onClick={() => onNavigate('classes')}>
              Planning
            </button>
          </div>
          <div className="session-list">
            {gymData.classes.slice(0, 4).map(item => (
              <div className="session-item" key={item.id || item.name}>
                <div className="session-date">
                  AUJ<b>18h</b>
                </div>
                <div className="item-copy">
                  <strong>{item.name}</strong>
                  <small>
                    {item.trainer} · {item.room}
                  </small>
                </div>
                <span
                  className={`status-badge ${
                    item.status === 'Full' ? 'status-expired' : 'status-confirmed'
                  }`}
                >
                  {item.capacity}
                </span>
              </div>
            ))}
          </div>
        </article>

        <article className="panel">
          <div className="panel-head">
            <h2 className="panel-title">Derniers Encaissements</h2>
            <button className="link-button" onClick={() => onNavigate('payments')}>
              Paiements
            </button>
          </div>
          <div className="payment-list">
            {gymData.payments.slice(0, 4).map(item => (
              <div className="payment-item" key={item.ref}>
                <div className="avatar avatar-lime">{getInitials(item.name)}</div>
                <div className="item-copy">
                  <strong>{item.name}</strong>
                  <small>{item.method}</small>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <strong>{item.amount}</strong>
                  <small style={{ color: 'var(--lime)', display: 'block' }}>
                    {item.status}
                  </small>
                </div>
              </div>
            ))}
          </div>
        </article>
      </section>
    </div>
  );
};
