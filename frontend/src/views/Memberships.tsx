import React, { useState } from 'react';
import type { Membership } from '../types';
import { exportCSVData } from '../utils/formatters';

interface MembershipsProps {
  memberships: Membership[];
  onOpenAddMembership: () => void;
  onNotify: (msg: string) => void;
}

export const Memberships: React.FC<MembershipsProps> = ({
  memberships,
  onOpenAddMembership,
  onNotify
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  const activePlans = memberships.filter(item =>
    ['active', 'actif'].includes(String(item.status || '').toLowerCase())
  ).length;

  const totalSubscribers = memberships.reduce(
    (total, item) => total + (Number(item.members) || 0),
    0
  );

  const monthlyRevenue = memberships.reduce((total, item) => {
    const price =
      Number(
        String(item.price || '')
          .replace(/[^\d,.-]/g, '')
          .replace(',', '.')
      ) || 0;
    const duration = /12\s*mois|annuel/i.test(item.duration || '') ? 12 : 1;
    return total + (price * (Number(item.members) || 0)) / duration;
  }, 0);

  const filteredMemberships = memberships.filter(item => {
    const q = searchQuery.toLowerCase().trim();
    return (
      !q ||
      `${item.name} ${item.price} ${item.duration} ${item.perks}`
        .toLowerCase()
        .includes(q)
    );
  });

  const handleExport = () => {
    const filename = `gymrat-memberships-${new Date().toISOString().slice(0, 10)}.csv`;
    const rows: (string | number)[][] = [
      ['Formule', 'Tarif', 'Duree', 'Prestations', 'Inscrits', 'Statut'],
      ...memberships.map(m => [
        m.name,
        m.price,
        m.duration,
        m.perks,
        m.members,
        m.status
      ])
    ];
    exportCSVData(filename, rows);
    onNotify(`Export CSV formules généré : ${filename}`);
  };

  return (
    <div>
      <div className="page-header membership-page-header">
        <div>
          <h1>Abonnements</h1>
          <p>Gérez vos formules tarifaires et suivez ce qu'elles rapportent.</p>
        </div>
        <div className="header-actions membership-header-actions">
          <button
            className="membership-primary-button"
            onClick={onOpenAddMembership}
          >
            + Ajouter une formule
          </button>
        </div>
      </div>

      <section className="membership-metrics" aria-label="Indicateurs des abonnements">
        <article>
          <strong>{memberships.length}</strong>
          <span>Formules proposées</span>
        </article>
        <article>
          <strong>{activePlans}</strong>
          <span>Formules actives</span>
        </article>
        <article>
          <strong>{totalSubscribers}</strong>
          <span>Adhérents inscrits</span>
        </article>
      </section>

      <div className="membership-top-actions">
        <button className="membership-secondary-button" onClick={handleExport}>
          ↓ Exporter CSV
        </button>
        <span className="membership-revenue">
          Revenu mensuel estimé{' '}
          <strong>{Math.round(monthlyRevenue).toLocaleString('fr-FR')} TND</strong>
        </span>
      </div>

      <section className="panel table-panel membership-panel">
        <div className="table-toolbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
            <h2 className="panel-title">
              Toutes les formules{' '}
              <span className="panel-subtitle">· {filteredMemberships.length} formules</span>
            </h2>
          </div>
          <div className="toolbar-right">
            <input
              className="search-small membership-search"
              type="search"
              placeholder="⌕ Rechercher une formule…"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Formule</th>
                <th>Tarif</th>
                <th>Durée</th>
                <th>Prestations incluses</th>
                <th>Inscrits actifs</th>
                <th>Statut</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredMemberships.map(item => (
                <tr key={item.name}>
                  <td>
                    <strong>{item.name}</strong>
                  </td>
                  <td>
                    <span
                      style={{
                        fontFamily: "'DM Mono', monospace",
                        fontWeight: 700,
                        color: 'var(--lime)'
                      }}
                    >
                      {item.price}
                    </span>
                  </td>
                  <td>
                    <span style={{ fontFamily: "'DM Mono', monospace" }}>
                      {item.duration}
                    </span>
                  </td>
                  <td>
                    <span style={{ color: 'var(--muted)', fontSize: '11.5px' }}>
                      {item.perks || 'Accès standard'}
                    </span>
                  </td>
                  <td>
                    <strong>{item.members} adhérents</strong>
                  </td>
                  <td>
                    <span className="status-badge status-active">{item.status}</span>
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <div className="row-actions" style={{ justifyContent: 'flex-end' }}>
                      <button
                        className="table-action"
                        onClick={() => onNotify(`Modification de la formule ${item.name}`)}
                      >
                        Modifier
                      </button>
                      <button
                        className="table-action"
                        style={{ color: 'var(--red)' }}
                        onClick={() => onNotify(`Formule ${item.name} désactivée`)}
                      >
                        Désactiver
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
