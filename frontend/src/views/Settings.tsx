import React, { useState } from 'react';

interface SettingsProps {
  onNotify: (msg: string) => void;
}

export const Settings: React.FC<SettingsProps> = ({ onNotify }) => {
  const [gymName, setGymName] = useState('GymRat Fitness Club La Marsa');
  const [address, setAddress] = useState('Avenue Habib Bourguiba, La Marsa 2070, Tunis');
  const [phone, setPhone] = useState('+216 71 774 000');
  const [email, setEmail] = useState('contact@gymrat.tn');
  const [taxId, setTaxId] = useState('1489201/M/A/000');
  const [currency, setCurrency] = useState('TND (Dinar Tunisien)');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onNotify("Paramètres de l'établissement sauvegardés avec succès !");
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <p className="eyebrow">Configuration / Administration</p>
          <h1>Paramètres du Club</h1>
          <p>
            Configurez les informations officielles de votre établissement, vos préférences et la facturation.
          </p>
        </div>
        <div className="header-actions">
          <button className="primary-button" onClick={handleSave}>
            💾 Enregistrer les modifications
          </button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '20px' }}>
        <article className="panel">
          <div className="panel-head">
            <div>
              <h2 className="panel-title">Profil & Coordonnées de la Salle</h2>
              <span className="panel-subtitle">Informations affichées sur les factures et reçus</span>
            </div>
          </div>
          <form className="record-form" onSubmit={handleSave}>
            <div className="field">
              <label>Nom de l'établissement</label>
              <input
                type="text"
                value={gymName}
                onChange={e => setGymName(e.target.value)}
              />
            </div>
            <div className="field">
              <label>Adresse physique</label>
              <input
                type="text"
                value={address}
                onChange={e => setAddress(e.target.value)}
              />
            </div>
            <div className="form-grid">
              <div className="field">
                <label>Téléphone standard</label>
                <input
                  type="text"
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                />
              </div>
              <div className="field">
                <label>Email de contact</label>
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                />
              </div>
            </div>
            <div className="form-grid">
              <div className="field">
                <label>Matricule Fiscal</label>
                <input
                  type="text"
                  value={taxId}
                  onChange={e => setTaxId(e.target.value)}
                />
              </div>
              <div className="field">
                <label>Devise principale</label>
                <select
                  value={currency}
                  onChange={e => setCurrency(e.target.value)}
                >
                  <option>TND (Dinar Tunisien)</option>
                  <option>EUR (€)</option>
                  <option>USD ($)</option>
                </select>
              </div>
            </div>
          </form>
        </article>

        <div style={{ display: 'grid', gap: '20px' }}>
          <article className="panel">
            <div className="panel-head">
              <div>
                <h2 className="panel-title">Horaires & Accès</h2>
                <span className="panel-subtitle">Plages de contrôle des tourniquets</span>
              </div>
            </div>
            <div className="field" style={{ marginBottom: '12px' }}>
              <label>Du Lundi au Samedi</label>
              <input type="text" defaultValue="06:00 — 23:00" />
            </div>
            <div className="field">
              <label>Dimanche & Jours fériés</label>
              <input type="text" defaultValue="08:00 — 20:00" />
            </div>
          </article>

          <article className="panel">
            <div className="panel-head">
              <div>
                <h2 className="panel-title">État du Système & API</h2>
                <span className="panel-subtitle">Infrastructure technique</span>
              </div>
            </div>
            <div className="activity-list">
              <div className="activity-item">
                <div className="activity-icon">🟢</div>
                <div className="item-copy">
                  <strong>Serveur Local Node.js</strong>
                  <small>Port 5500 · Mode HTTP actif et opérationnel</small>
                </div>
              </div>
              <div className="activity-item">
                <div className="activity-icon">⚛️</div>
                <div className="item-copy">
                  <strong>Application React + Vite</strong>
                  <small>TypeScript · Composants réactifs</small>
                </div>
              </div>
              <div className="activity-item">
                <div className="activity-icon">💾</div>
                <div className="item-copy">
                  <strong>Stockage Navigateur & API</strong>
                  <small>Données synchronisées en temps réel</small>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
};
