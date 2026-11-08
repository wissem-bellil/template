import React from 'react';

interface NotificationsProps {
  onNotify: (msg: string) => void;
}

export const Notifications: React.FC<NotificationsProps> = ({ onNotify }) => {
  const notifications: [string, string, string, string, string][] = [
    [
      '⚠️',
      'Alerte renouvellement abonnement',
      '3 abonnements annuels arrivent à expiration dans 7 jours (Yassine Ben Amor, Sarra Mejri, Omar Jaziri).',
      "Aujourd'hui · 09:30",
      'Urgent'
    ],
    [
      '💳',
      'Paiement en ligne validé',
      'Yassine Ben Amor a réglé son abonnement de 150 TND par carte bancaire avec succès.',
      "Aujourd'hui · 09:42",
      'Finance'
    ],
    [
      '🏋️',
      'Jauge cours collectif atteinte',
      'La séance HIIT Burn de ce soir est complète (24 participants sur 24).',
      "Aujourd'hui · 10:15",
      'Planning'
    ],
    [
      '✨',
      'Nouvelle inscription VIP',
      'Tarak Belhadj a souscrit au forfait VIP All-Access (1 800 TND).',
      'Hier · 17:20',
      'Adhésion'
    ],
    [
      '🔒',
      'Sauvegarde automatique réussie',
      "La base de données et l'historique des accès ont été sauvegardés sur le cloud.",
      'Hier · 04:00',
      'Système'
    ]
  ];

  return (
    <div>
      <div className="page-header">
        <div>
          <p className="eyebrow">Alertes / Centre d'activité</p>
          <h1>Notifications & Événements</h1>
          <p>
            Toutes les alertes administratives, financières et de planning nécessitant votre attention.
          </p>
        </div>
        <div className="header-actions">
          <button
            className="secondary-button"
            onClick={() =>
              onNotify('Toutes les notifications ont été marquées comme lues.')
            }
          >
            ✓ Tout marquer comme lu
          </button>
        </div>
      </div>

      <section className="panel">
        <div className="panel-head">
          <h2 className="panel-title">Flux des notifications récentes</h2>
          <span className="status-badge status-active">5 non lues</span>
        </div>
        <div className="activity-list">
          {notifications.map(([icon, title, desc, date, badge], index) => (
            <div className="activity-item" style={{ padding: '16px 0' }} key={index}>
              <div className="activity-icon">{icon}</div>
              <div className="item-copy">
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <strong>{title}</strong>
                  <span
                    className={`status-badge ${
                      badge === 'Urgent' ? 'status-pending' : 'status-confirmed'
                    }`}
                  >
                    {badge}
                  </span>
                </div>
                <small style={{ marginTop: '5px', lineHeight: 1.4 }}>{desc}</small>
              </div>
              <span className="item-time">{date}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
