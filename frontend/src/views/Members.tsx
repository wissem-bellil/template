import React, { useState, useMemo } from 'react';
import type { Member } from '../types';
import {
  getInitials,
  memberStatus,
  memberStatusLabel,
  memberAttendance,
  memberLastVisit,
  exportCSVData
} from '../utils/formatters';

interface MembersProps {
  members: Member[];
  initialSearchQuery?: string;
  onOpenAddMember: () => void;
  onViewMemberDetail: (member: Member) => void;
  onEditMember: (member: Member) => void;
  onDeleteMember: (id: number | string) => void;
  onRenewMember: (member: Member) => void;
  onNotify: (msg: string) => void;
}

export const Members: React.FC<MembersProps> = ({
  members,
  initialSearchQuery = '',
  onOpenAddMember,
  onViewMemberDetail,
  onEditMember,
  onDeleteMember,
  onRenewMember,
  onNotify
}) => {
  const [filter, setFilter] = useState<'all' | 'active' | 'soon' | 'expired'>('all');
  const [sortBy, setSortBy] = useState<'status' | 'name' | 'attendance'>('status');
  const [searchQuery, setSearchQuery] = useState(initialSearchQuery);
  const [visibleLimit, setVisibleLimit] = useState(20);
  const [openDropdownId, setOpenDropdownId] = useState<number | string | null>(null);

  const activeCount = members.filter(m => memberStatus(m) === 'active').length;
  const renewals = members.filter(m => ['soon', 'expired'].includes(memberStatus(m))).length;
  const newThisMonth = 14;

  const filteredMembers = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    let result = members.filter(m => {
      const state = memberStatus(m);
      const matchesFilter = filter === 'all' || state === filter;
      const matchesQuery =
        !q ||
        `${m.name} ${m.email || ''} ${m.phone || ''} ${m.plan || ''} ${m.badgeCode || ''}`
          .toLowerCase()
          .includes(q);
      return matchesFilter && matchesQuery;
    });

    const statusPriority = { expired: 0, soon: 1, active: 2 };

    result = [...result].sort((a, b) => {
      if (sortBy === 'attendance') {
        const attA = memberAttendance(a) ?? a.visits ?? 0;
        const attB = memberAttendance(b) ?? b.visits ?? 0;
        return attB - attA;
      }
      if (sortBy === 'name') {
        return a.name.localeCompare(b.name, 'fr');
      }
      return (
        statusPriority[memberStatus(a)] - statusPriority[memberStatus(b)] ||
        a.name.localeCompare(b.name, 'fr')
      );
    });

    return result;
  }, [members, filter, sortBy, searchQuery]);

  const handleExport = () => {
    const filename = `gymrat-members-${new Date().toISOString().slice(0, 10)}.csv`;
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
    onNotify(`Export CSV adhérents généré : ${filename}`);
  };

  return (
    <section className="members-view">
      <header className="members-page-header">
        <div>
          <h1>Adhérents & Inscriptions</h1>
          <p>Consultez, filtrez et gérez les dossiers de vos membres inscrits.</p>
        </div>
        <div className="members-header-actions">
          <button className="secondary-button" onClick={handleExport}>
            ↓ Exporter CSV
          </button>
          <button className="primary-button" onClick={onOpenAddMember}>
            + Nouvel adhérent
          </button>
        </div>
      </header>

      <section className="member-kpis">
        <article>
          <strong>{members.length}</strong>
          <span>Total Adhérents</span>
        </article>
        <article>
          <strong>{activeCount}</strong>
          <span>Membres Actifs</span>
        </article>
        <article>
          <strong>{newThisMonth}</strong>
          <span>Nouveaux ce mois</span>
        </article>
        <article>
          <strong className="renewal-alert">{renewals}</strong>
          <span>À renouveler</span>
        </article>
      </section>

      <div className="members-toolbar">
        <div className="members-quick-filters">
          {[
            ['all', 'Tous'],
            ['active', 'Actifs'],
            ['soon', 'Expire bientôt'],
            ['expired', 'Expirés']
          ].map(([key, label]) => (
            <button
              key={key}
              className={`filter-chip ${filter === key ? 'active' : ''}`}
              onClick={() => {
                setFilter(key as any);
                setVisibleLimit(20);
              }}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="members-search-wrapper">
          <label className="member-search-box">
            <span>⌕</span>
            <input
              id="memberSearch"
              type="search"
              placeholder="Rechercher par nom, email, tél, badge..."
              value={searchQuery}
              onChange={e => {
                setSearchQuery(e.target.value);
                setVisibleLimit(20);
              }}
            />
          </label>
          <select
            id="memberSort"
            className="select-small"
            value={sortBy}
            onChange={e => setSortBy(e.target.value as any)}
          >
            <option value="status">Trier par statut</option>
            <option value="name">Trier par nom (A-Z)</option>
            <option value="attendance">Trier par assiduité</option>
          </select>
        </div>
      </div>

      <div className="member-count-bar">
        <span id="memberCountLabel">
          {filteredMembers.length} adhérent{filteredMembers.length > 1 ? 's' : ''} trouvé
          {filteredMembers.length > 1 ? 's' : ''}
        </span>
      </div>

      <div className="member-rank-list" id="membersBody">
        {filteredMembers.slice(0, visibleLimit).map((member, index) => {
          const state = memberStatus(member);
          const att = memberAttendance(member);
          const barVal = att ?? 0;
          const isDropdownOpen = openDropdownId === member.id;

          return (
            <article className="member-rank-row" key={member.id}>
              <div
                className={`member-rank-avatar member-avatar-${index % 6}`}
                aria-hidden="true"
                onClick={() => onViewMemberDetail(member)}
                style={{ cursor: 'pointer' }}
                title="Cliquer pour ouvrir le dossier 360°"
              >
                {member.initials || getInitials(member.name)}
              </div>

              <div className="member-rank-identity">
                <h2
                  onClick={() => onViewMemberDetail(member)}
                  style={{ cursor: 'pointer' }}
                  title="Voir la fiche complète"
                >
                  {member.name}
                </h2>
                <span className="member-rank-plan">{member.plan || 'Abonnement'}</span>
                <span className={`member-rank-mobile-status status-${state}`}>
                  {memberStatusLabel(member)}
                </span>
                <div
                  className="member-attendance-track"
                  role="progressbar"
                  aria-label={`Assiduité de ${member.name}`}
                  aria-valuenow={barVal}
                  aria-valuemin={0}
                  aria-valuemax={100}
                >
                  <span style={{ width: `${barVal}%` }}></span>
                </div>
              </div>

              <span className={`member-status status-${state}`}>
                {memberStatusLabel(member)}
              </span>

              <div className="member-rank-attendance">
                <strong>{att === null ? '—' : `${att}%`}</strong>
                <span>{memberLastVisit(member)}</span>
              </div>

              <div className="member-actions" style={{ position: 'relative' }}>
                <button
                  type="button"
                  className="actions-trigger-btn"
                  onClick={() => setOpenDropdownId(isDropdownOpen ? null : member.id)}
                  aria-label={`Actions pour ${member.name}`}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: 'var(--muted)',
                    cursor: 'pointer',
                    fontSize: '18px',
                    padding: '4px 8px'
                  }}
                >
                  ⋯
                </button>
                {isDropdownOpen && (
                  <div
                    className="member-actions-menu"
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
                      minWidth: '180px'
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        onViewMemberDetail(member);
                        setOpenDropdownId(null);
                      }}
                    >
                      Voir le dossier 360°
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onRenewMember(member);
                        setOpenDropdownId(null);
                      }}
                    >
                      Renouveler l'abonnement
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onEditMember(member);
                        setOpenDropdownId(null);
                      }}
                    >
                      Modifier la fiche
                    </button>
                    <button
                      type="button"
                      className="danger-action"
                      style={{ color: 'var(--red)' }}
                      onClick={() => {
                        onDeleteMember(member.id);
                        setOpenDropdownId(null);
                      }}
                    >
                      Supprimer l'adhérent
                    </button>
                  </div>
                )}
              </div>
            </article>
          );
        })}

        {filteredMembers.length === 0 && (
          <p className="member-list-empty">
            Aucun adhérent ne correspond à votre recherche.
          </p>
        )}
      </div>

      {filteredMembers.length > visibleLimit && (
        <div style={{ textAlign: 'center', marginTop: '20px' }}>
          <button
            className="secondary-button"
            id="memberLoadMore"
            onClick={() => setVisibleLimit(prev => prev + 20)}
          >
            Charger plus d'adhérents ({filteredMembers.length - visibleLimit} restants)
          </button>
        </div>
      )}
    </section>
  );
};
