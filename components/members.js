const membersData = window.GymRatData.members;

function Members() {
  return `<div class="page-header">
    <div>
      <p class="eyebrow">Communauté / Adhérents</p>
      <h1>Gestion des Membres</h1>
      <p>Suivez les fiches de vos 1 248 adhérents, leurs abonnements et leur assiduité.</p>
    </div>
    <div class="header-actions">
      <button class="secondary-button" data-action="export">↓ Exporter CSV</button>
      <button class="primary-button" data-action="add-member">+ Nouveau membre</button>
    </div>
  </div>

  <section class="panel table-panel">
    <div class="table-toolbar">
      <h2 class="panel-title">Tous les membres <span class="panel-subtitle" id="memberCountLabel">· ${membersData.length} affichés</span></h2>
      <div class="toolbar-right">
        <input class="search-small" id="memberSearch" type="search" placeholder="⌕  Rechercher par nom, email, tél..." />
        <select class="select-small" id="statusFilter">
          <option value="All status">Tous les statuts</option>
          <option value="Active">Actif (Active)</option>
          <option value="Pending">En attente (Pending)</option>
          <option value="Expired">Expiré (Expired)</option>
        </select>
      </div>
    </div>
    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Adhérent</th>
            <th>Contact</th>
            <th>Formule</th>
            <th>Inscription</th>
            <th>Assiduité</th>
            <th>Statut</th>
            <th style="text-align:right;">Actions</th>
          </tr>
        </thead>
        <tbody id="membersBody">
          ${memberRows(membersData)}
        </tbody>
      </table>
    </div>
    <div class="pagination">
      <span id="paginationInfo">Affichage de 1 à ${membersData.length} sur 1 248 adhérents enregistrés</span>
      <div class="pages">
        <button class="page-btn active" data-page="1">1</button>
        <button class="page-btn" data-page="2">2</button>
        <button class="page-btn" data-page="3">3</button>
        <button class="page-btn" data-page="next">›</button>
      </div>
    </div>
  </section>`;
}

function memberRows(list) {
  if (!list || list.length === 0) {
    return `<tr><td colspan="7" style="text-align:center; padding:30px; color:var(--muted);">Aucun membre trouvé correspondant à votre recherche.</td></tr>`;
  }
  return list.map(item => `
    <tr>
      <td>
        <div class="member-cell">
          <div class="avatar-sm ${item.tone || 'blue'}">${item.initials}</div>
          <div>
            <strong>${item.name}</strong>
            <small>${item.email}</small>
          </div>
        </div>
      </td>
      <td>
        <span style="font-family:'DM Mono', monospace; font-size:11px; color:var(--text);">${item.phone || '+216 -- --- ---'}</span>
      </td>
      <td>
        <strong>${item.plan}</strong>
      </td>
      <td>
        <span style="font-family:'DM Mono', monospace; font-size:11px; color:var(--muted);">${item.joined}</span>
      </td>
      <td>
        <span style="font-family:'DM Mono', monospace; font-size:11px; color:var(--lime);">${item.visits || 0} séances</span>
      </td>
      <td>
        <span class="${statusClass(item.status)}">${item.status}</span>
      </td>
      <td style="text-align:right;">
        <div class="row-actions" style="justify-content:flex-end;">
          <button class="table-action" data-action="edit-member" data-id="${item.id}" title="Modifier">Modifier</button>
          <button class="table-action" data-action="delete-member" data-id="${item.id}" title="Supprimer" style="color:var(--red);">Supprimer</button>
        </div>
      </td>
    </tr>
  `).join('');
}

function statusClass(status) {
  const s = (status || '').toLowerCase().trim();
  if (s === 'active' || s === 'actif') return 'status-badge status-active';
  if (s === 'pending' || s === 'en attente') return 'status-badge status-pending';
  return 'status-badge status-expired';
}

window.GymRatComponents = window.GymRatComponents || {};
window.GymRatComponents.Members = Members;
window.GymRatComponents.memberRows = memberRows;
