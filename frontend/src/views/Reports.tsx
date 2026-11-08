import React from 'react';
import { exportCSVData } from '../utils/formatters';

interface ReportsProps {
  onNotify: (msg: string) => void;
}

export const Reports: React.FC<ReportsProps> = ({ onNotify }) => {
  const handleExportCSV = () => {
    const filename = `gymrat-reports-${new Date().toISOString().slice(0, 10)}.csv`;
    const rows = [
      ['Indicateur', 'Valeur', 'Evolution'],
      ['Chiffre d\'Affaires Mensuel', '48,650 TND', '+16.8%'],
      ['Croissance des Membres', '+12.5%', '138 nouveaux en Janvier'],
      ['Taux d\'Assiduite', '87.4%', '3.4 seances / membre'],
      ['Taux de Retention', '94.2%', '-1.2% resiliation']
    ];
    exportCSVData(filename, rows);
    onNotify(`Export CSV analytique généré : ${filename}`);
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <p className="eyebrow">Analytique / Performance</p>
          <h1>Rapports & Statistiques</h1>
          <p>
            Vue d'ensemble sur la croissance, la rentabilité et la fréquentation de votre salle de sport.
          </p>
        </div>
        <div className="header-actions">
          <button
            className="secondary-button"
            onClick={() =>
              onNotify('Génération du rapport annuel en cours (format PDF)...')
            }
          >
            📄 Télécharger Rapport PDF
          </button>
          <button className="primary-button" onClick={handleExportCSV}>
            ↓ Exporter Données CSV
          </button>
        </div>
      </div>

      <section
        className="stats-grid"
        style={{ gridTemplateColumns: 'repeat(4, 1fr)', marginBottom: '24px' }}
      >
        <article className="stat-card">
          <span className="stat-label">Chiffre d'Affaires Mensuel</span>
          <strong className="stat-value" style={{ color: 'var(--lime)' }}>
            48,650 TND
          </strong>
          <span className="stat-meta">+16.8% vs mois précédent</span>
        </article>
        <article className="stat-card">
          <span className="stat-label">Croissance des Membres</span>
          <strong className="stat-value">+12.5%</strong>
          <span className="stat-meta">138 nouveaux inscrits en Janvier</span>
        </article>
        <article className="stat-card">
          <span className="stat-label">Taux d'Assiduité Hebdo</span>
          <strong className="stat-value">87.4%</strong>
          <span className="stat-meta">Moyenne de 3.4 séances / membre</span>
        </article>
        <article className="stat-card">
          <span className="stat-label">Taux de Rétention</span>
          <strong className="stat-value">94.2%</strong>
          <span className="stat-meta">Faible taux de résiliation (-1.2%)</span>
        </article>
      </section>

      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '20px' }}>
        <article className="panel">
          <div className="panel-head">
            <div>
              <h2 className="panel-title">Répartition des Formules d'Abonnement</h2>
              <span className="panel-subtitle">Distribution sur 1 248 adhérents</span>
            </div>
          </div>
          <div style={{ display: 'grid', gap: '16px', marginTop: '10px' }}>
            <div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: '6px',
                  fontSize: '12px'
                }}
              >
                <strong>Premium Annual (1 200 TND)</strong>
                <span
                  style={{
                    color: 'var(--lime)',
                    fontFamily: "'DM Mono', monospace"
                  }}
                >
                  542 membres (43.4%)
                </span>
              </div>
              <div
                style={{
                  height: '8px',
                  borderRadius: '4px',
                  background: 'var(--panel-2)',
                  overflow: 'hidden'
                }}
              >
                <div
                  style={{
                    width: '43.4%',
                    height: '100%',
                    background: 'var(--lime)',
                    borderRadius: '4px'
                  }}
                ></div>
              </div>
            </div>

            <div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: '6px',
                  fontSize: '12px'
                }}
              >
                <strong>Pro Monthly (150 TND)</strong>
                <span
                  style={{
                    color: 'var(--orange)',
                    fontFamily: "'DM Mono', monospace"
                  }}
                >
                  486 membres (38.9%)
                </span>
              </div>
              <div
                style={{
                  height: '8px',
                  borderRadius: '4px',
                  background: 'var(--panel-2)',
                  overflow: 'hidden'
                }}
              >
                <div
                  style={{
                    width: '38.9%',
                    height: '100%',
                    background: 'var(--orange)',
                    borderRadius: '4px'
                  }}
                ></div>
              </div>
            </div>

            <div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: '6px',
                  fontSize: '12px'
                }}
              >
                <strong>Starter Monthly (90 TND)</strong>
                <span
                  style={{
                    color: 'var(--blue)',
                    fontFamily: "'DM Mono', monospace"
                  }}
                >
                  220 membres (17.7%)
                </span>
              </div>
              <div
                style={{
                  height: '8px',
                  borderRadius: '4px',
                  background: 'var(--panel-2)',
                  overflow: 'hidden'
                }}
              >
                <div
                  style={{
                    width: '17.7%',
                    height: '100%',
                    background: 'var(--blue)',
                    borderRadius: '4px'
                  }}
                ></div>
              </div>
            </div>
          </div>
        </article>

        <article className="panel">
          <div className="panel-head">
            <div>
              <h2 className="panel-title">Affluence & Heures de Pointe</h2>
              <span className="panel-subtitle">Fréquentation journalière moyenne</span>
            </div>
          </div>
          <div className="activity-list">
            <div className="activity-item">
              <div className="activity-icon">🔥</div>
              <div className="item-copy">
                <strong>Heure de pointe du soir (17h30 - 20h30)</strong>
                <small>64% du flux journalier · Salles cardio & force chargées</small>
              </div>
              <span className="item-time" style={{ color: 'var(--orange)' }}>
                Max affluence
              </span>
            </div>
            <div className="activity-item">
              <div className="activity-icon">⚡</div>
              <div className="item-copy">
                <strong>Créneau méridien (12h00 - 14h00)</strong>
                <small>22% du flux journalier · Cours express & cross-training</small>
              </div>
              <span className="item-time">Moyen</span>
            </div>
            <div className="activity-item">
              <div className="activity-icon">☀️</div>
              <div className="item-copy">
                <strong>Séances matinales (07h00 - 10h00)</strong>
                <small>14% du flux journalier · Yoga, mobilité et réveil</small>
              </div>
              <span className="item-time">Fluide</span>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
};
