import React, { useState } from 'react';
import type { Trainer } from '../types';
import { getInitials, exportCSVData } from '../utils/formatters';

interface TrainersProps {
  trainers: Trainer[];
  onOpenAddTrainer: () => void;
  onEditTrainer: (index: number, trainer: Trainer) => void;
  onDeleteTrainer: (index: number) => void;
  onNotify: (msg: string) => void;
}

export const Trainers: React.FC<TrainersProps> = ({
  trainers,
  onOpenAddTrainer,
  onEditTrainer,
  onDeleteTrainer,
  onNotify
}) => {
  const [filterQuery, setFilterQuery] = useState('');
  const [openDropdownIndex, setOpenDropdownIndex] = useState<number | null>(null);

  const totalMembers = trainers.reduce(
    (total, trainer) => total + (Number(trainer.members) || 0),
    0
  );
  const activeTrainers = trainers.filter(
    trainer => !['inactive', 'inactif'].includes(String(trainer.status || '').toLowerCase())
  ).length;
  const averageRating = trainers.length
    ? (
        trainers.reduce(
          (total, trainer) =>
            total + (Number(String(trainer.rating || '').match(/[\d.]+/)?.[0]) || 0),
          0
        ) / trainers.length
      ).toFixed(1)
    : '0.0';

  const maxMembers = Math.max(1, ...trainers.map(t => Number(t.members) || 0));

  const filteredTrainers = trainers.filter(trainer => {
    const q = filterQuery.toLowerCase().trim();
    return (
      !q ||
      `${trainer.name} ${trainer.phone || ''} ${trainer.specialty || ''} ${
        trainer.availability || ''
      }`
        .toLowerCase()
        .includes(q)
    );
  });

  const sortedTrainers = [...filteredTrainers].sort(
    (a, b) => (Number(b.members) || 0) - (Number(a.members) || 0)
  );

  const handleExport = () => {
    const filename = `gymrat-trainers-${new Date().toISOString().slice(0, 10)}.csv`;
    const rows: (string | number)[][] = [
      ['Nom', 'Specialite', 'Disponibilite', 'Eleves', 'Telephone', 'Note'],
      ...trainers.map(t => [
        t.name,
        t.specialty,
        t.availability,
        t.members,
        t.phone,
        t.rating
      ])
    ];
    exportCSVData(filename, rows);
    onNotify(`Export CSV coachs généré : ${filename}`);
  };

  return (
    <section className="trainers-view">
      <header className="trainer-page-header">
        <div>
          <h1>Équipe des coachs</h1>
          <p className="trainer-page-description">
            Les experts qui encadrent et font progresser chaque adhérent.
          </p>
        </div>
        <div className="trainer-header-actions">
          <button className="trainer-secondary-button" onClick={handleExport}>
            ↓ Exporter CSV
          </button>
          <button className="trainer-primary-button" onClick={onOpenAddTrainer}>
            + Ajouter un coach
          </button>
        </div>
      </header>

      <section className="trainer-metrics" aria-label="Chiffres clés">
        <article className="trainer-metric">
          <strong>{totalMembers}</strong>
          <span>Total des élèves suivis</span>
        </article>
        <article className="trainer-metric">
          <strong>{activeTrainers}</strong>
          <span>Coachs actifs</span>
        </article>
        <article className="trainer-metric">
          <strong>{averageRating}</strong>
          <span>Note moyenne</span>
        </article>
      </section>

      <label className="trainer-filter">
        <span aria-hidden="true">⌕</span>
        <input
          id="trainerFilterInput"
          type="search"
          placeholder="Filtrer les coachs…"
          value={filterQuery}
          onChange={e => setFilterQuery(e.target.value)}
        />
      </label>

      <p className="trainer-count" id="trainerCount">
        {filteredTrainers.length} coach{filteredTrainers.length > 1 ? 's' : ''}
      </p>

      <div className="trainer-ranking" id="trainerGrid">
        {sortedTrainers.map((item, sortedIdx) => {
          const originalIndex = trainers.indexOf(item);
          const rank = sortedIdx + 1;
          const membersCount = Number(item.members) || 0;
          const progress = Math.round((membersCount / maxMembers) * 100);
          const rating = String(item.rating || '★ 4.9').replace(/^★\s*/, '');
          const isDropdownOpen = openDropdownIndex === originalIndex;

          return (
            <article className="trainer-row" key={item.name}>
              <span
                className={`trainer-rank ${rank === 1 ? 'is-leader' : ''}`}
                aria-label={`Rang ${rank}`}
              >
                {String(rank).padStart(2, '0')}
              </span>
              <div
                className={`trainer-avatar trainer-avatar-${Math.max(0, originalIndex) % 6}`}
                aria-hidden="true"
              >
                {item.initials || getInitials(item.name)}
              </div>
              <div className="trainer-identity">
                <h2>{item.name}</h2>
                <span className="trainer-specialty">
                  {item.specialty || 'Spécialité à définir'}
                </span>
                <span className="trainer-availability">
                  {item.availability || 'Disponibilité à définir'}
                </span>
                <div
                  className="trainer-progress"
                  role="progressbar"
                  aria-label={`Progression du classement de ${item.name}`}
                  aria-valuemin={0}
                  aria-valuemax={maxMembers}
                  aria-valuenow={membersCount}
                >
                  <span style={{ width: `${progress}%` }}></span>
                </div>
              </div>
              <div className="trainer-score">
                <strong>{membersCount}</strong>
                <span>★ {rating}</span>
              </div>

              <div className="trainer-actions" style={{ position: 'relative' }}>
                <button
                  type="button"
                  onClick={() =>
                    setOpenDropdownIndex(isDropdownOpen ? null : originalIndex)
                  }
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: 'var(--muted)',
                    cursor: 'pointer',
                    fontSize: '18px',
                    padding: '4px 8px'
                  }}
                  aria-label={`Actions pour ${item.name}`}
                >
                  ⋯
                </button>
                {isDropdownOpen && (
                  <div
                    className="trainer-actions-menu"
                    style={{
                      position: 'absolute',
                      right: 0,
                      top: '100%',
                      zIndex: 30,
                      background: 'var(--panel)',
                      border: '1px solid var(--border)',
                      borderRadius: '8px',
                      boxShadow: '0 8px 24px rgba(0,0,0,0.4)',
                      padding: '6px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '4px',
                      minWidth: '140px'
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        onEditTrainer(originalIndex, item);
                        setOpenDropdownIndex(null);
                      }}
                    >
                      Modifier
                    </button>
                    <button
                      type="button"
                      style={{ color: 'var(--red)' }}
                      onClick={() => {
                        onDeleteTrainer(originalIndex);
                        setOpenDropdownIndex(null);
                      }}
                    >
                      Supprimer
                    </button>
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {filteredTrainers.length === 0 && (
        <p className="trainer-empty">Aucun coach ne correspond à votre recherche.</p>
      )}
    </section>
  );
};
