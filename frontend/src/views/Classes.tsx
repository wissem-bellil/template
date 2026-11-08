import React, { useState } from 'react';
import type { GymClass } from '../types';
import { getInitials, exportCSVData } from '../utils/formatters';

interface ClassesProps {
  classes: GymClass[];
  onOpenAddClass: () => void;
  onEditClass: (classItem: GymClass) => void;
  onDeleteClass: (classItem: GymClass) => void;
  onNotify: (msg: string) => void;
}

export const Classes: React.FC<ClassesProps> = ({
  classes,
  onOpenAddClass,
  onEditClass,
  onDeleteClass,
  onNotify
}) => {
  const [viewMode, setViewMode] = useState<'calendar' | 'list'>('calendar');
  const [searchQuery, setSearchQuery] = useState('');

  const days = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'];

  const filteredClasses = classes.filter(c => {
    const q = searchQuery.toLowerCase().trim();
    return (
      !q ||
      `${c.name} ${c.trainer} ${c.day} ${c.room} ${c.time}`.toLowerCase().includes(q)
    );
  });

  const handleExport = () => {
    const filename = `gymrat-classes-${new Date().toISOString().slice(0, 10)}.csv`;
    const rows: (string | number)[][] = [
      ['Nom', 'Coach', 'Jour', 'Horaire', 'Salle', 'Capacite', 'Statut'],
      ...classes.map(c => [
        c.name,
        c.trainer,
        c.day,
        c.timeSlot || c.time,
        c.room,
        c.capacity,
        c.status
      ])
    ];
    exportCSVData(filename, rows);
    onNotify(`Export CSV cours généré : ${filename}`);
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <p className="eyebrow">GymRat CRM / Planning des Cours</p>
          <h1>Planning des Cours Collectifs</h1>
          <p>Horaires de la semaine, jauges de réservation et salles équipées.</p>
        </div>
        <div className="header-actions">
          <button className="secondary-button" onClick={handleExport}>
            ↓ Exporter CSV
          </button>
          <button className="primary-button" onClick={onOpenAddClass}>
            + Créer une séance
          </button>
        </div>
      </div>

      <section className="panel table-panel">
        <div className="table-toolbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
            <h2 className="panel-title">
              Planning Hebdomadaire{' '}
              <span className="panel-subtitle">· {classes.length} séances au programme</span>
            </h2>
            <div className="view-mode-tabs">
              <button
                className={`view-tab ${viewMode === 'calendar' ? 'active' : ''}`}
                onClick={() => setViewMode('calendar')}
              >
                📅 Vue Agenda Semaine
              </button>
              <button
                className={`view-tab ${viewMode === 'list' ? 'active' : ''}`}
                onClick={() => setViewMode('list')}
              >
                📋 Vue Liste
              </button>
            </div>
          </div>

          <div className="toolbar-right">
            <input
              className="search-small"
              type="search"
              placeholder="⌕ Filtrer les cours..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {viewMode === 'calendar' ? (
          <div className="weekly-grid">
            {days.map(day => {
              const dayClasses = filteredClasses.filter(
                c =>
                  c.day === day ||
                  (c.time && c.time.toLowerCase().includes(day.toLowerCase()))
              );

              return (
                <div className="calendar-day-col" key={day}>
                  <div className="day-header">
                    <strong>{day}</strong>
                    <small>
                      {dayClasses.length} séance{dayClasses.length > 1 ? 's' : ''}
                    </small>
                  </div>
                  <div className="calendar-classes">
                    {dayClasses.length === 0 ? (
                      <div
                        style={{
                          textAlign: 'center',
                          padding: '18px 0',
                          color: 'var(--muted)',
                          fontSize: '11px'
                        }}
                      >
                        Aucun cours
                      </div>
                    ) : (
                      dayClasses.map(c => {
                        const parts = (c.capacity || '15 / 20').split('/');
                        const current = parseInt(parts[0]) || 15;
                        const max = parseInt(parts[1]) || 20;
                        const pct = Math.min(100, Math.round((current / max) * 100));

                        return (
                          <div
                            className={`class-card color-${c.color || 'blue'}`}
                            key={c.id || c.name}
                            onClick={() =>
                              onNotify(
                                `Cours sélectionné : ${c.name} avec ${c.trainer} (${c.capacity})`
                              )
                            }
                            style={{ cursor: 'pointer' }}
                          >
                            <div className="class-time">
                              {c.timeSlot || c.time.split('·')[1] || '18:00'}
                            </div>
                            <div className="class-name">{c.name}</div>
                            <span className="class-coach">👤 {c.trainer}</span>
                            <div className="class-capacity-bar">
                              <div
                                className="class-capacity-fill"
                                style={{ width: `${pct}%` }}
                              ></div>
                            </div>
                            <div className="class-meta">
                              <span>{c.room || 'Salle 1'}</span>
                              <strong>{c.capacity}</strong>
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Séance</th>
                  <th>Coach</th>
                  <th>Créneau</th>
                  <th>Emplacement / Salle</th>
                  <th>Jauge</th>
                  <th>Statut</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredClasses.map(item => (
                  <tr key={item.id || item.name}>
                    <td>
                      <strong>{item.name}</strong>
                    </td>
                    <td>
                      <div className="member-cell">
                        <div
                          className="avatar-sm"
                          style={{ background: 'var(--lime-dark)', color: 'var(--lime)' }}
                        >
                          {getInitials(item.trainer)}
                        </div>
                        <div>
                          <strong>{item.trainer}</strong>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span
                        style={{
                          fontFamily: "'DM Mono', monospace",
                          color: 'var(--lime)'
                        }}
                      >
                        {item.day || ''} · {item.timeSlot || item.time}
                      </span>
                    </td>
                    <td>
                      <span style={{ color: 'var(--muted)' }}>{item.room}</span>
                    </td>
                    <td>
                      <span style={{ fontFamily: "'DM Mono', monospace", fontWeight: 700 }}>
                        {item.capacity}
                      </span>
                    </td>
                    <td>
                      <span
                        className={`status-badge ${
                          item.status === 'Full' ? 'status-expired' : 'status-confirmed'
                        }`}
                      >
                        {item.status === 'Full' ? 'Complet' : 'Confirmé'}
                      </span>
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      <div className="row-actions" style={{ justifyContent: 'flex-end' }}>
                        <button
                          className="table-action"
                          onClick={() => onEditClass(item)}
                        >
                          Éditer
                        </button>
                        <button
                          className="table-action"
                          style={{ color: 'var(--red)' }}
                          onClick={() => onDeleteClass(item)}
                        >
                          Supprimer
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
};
