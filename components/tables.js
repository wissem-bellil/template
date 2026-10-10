const tablesData = window.GymRatData;
const tablesGymData = tablesData.gymData;
const tablesMembers = tablesData.members;

function initials(name) {
  return (name || '').split(' ').map(part => part[0]).slice(0, 2).join('').toUpperCase();
}

function statusClass(status) {
  const s = (status || '').toLowerCase().trim();
  if (s === 'confirmed' || s === 'confirmé' || s === 'paid' || s === 'payé' || s === 'active' || s === 'actif' || s === 'autorisé') {
    return 'status-badge status-active';
  }
  if (s === 'pending' || s === 'en attente') {
    return 'status-badge status-pending';
  }
  return 'status-badge status-expired';
}

function renderTableRows(type, list) {
  if (type === 'trainers') {
    return list.map((item, index) => `
      <tr>
        <td>
          <div class="member-cell">
            <div class="avatar-sm ${index % 2 === 0 ? 'orange' : 'blue'}">${item.initials || initials(item.name)}</div>
            <div>
              <strong>${item.name}</strong>
              <small>${item.phone || '+216 71 000 000'}</small>
            </div>
          </div>
        </td>
        <td><strong>${item.specialty}</strong></td>
        <td><span style="font-family:'DM Mono', monospace; font-size:11px;">${item.availability}</span></td>
        <td><span style="color:var(--lime); font-family:'DM Mono', monospace; font-weight:700;">${item.members} élèves</span></td>
        <td><span style="color:var(--orange); font-family:'DM Mono', monospace;">${item.rating || '★ 4.9'}</span></td>
        <td style="text-align:right;">
          <div class="row-actions" style="justify-content:flex-end;">
            <button class="table-action" data-action="edit-generic" data-type="trainer">Modifier</button>
            <button class="table-action" data-action="delete-generic" style="color:var(--red);">Supprimer</button>
          </div>
        </td>
      </tr>
    `).join('');
  }

  if (type === 'memberships') {
    return list.map(item => `
      <tr>
        <td><strong>${item.name}</strong></td>
        <td><span style="font-family:'DM Mono', monospace; font-weight:700; color:var(--lime);">${item.price}</span></td>
        <td><span style="font-family:'DM Mono', monospace;">${item.duration}</span></td>
        <td><span style="color:var(--muted); font-size:11.5px;">${item.perks || 'Accès standard'}</span></td>
        <td><strong>${item.members} adhérents</strong></td>
        <td><span class="${statusClass(item.status)}">${item.status}</span></td>
        <td style="text-align:right;">
          <div class="row-actions" style="justify-content:flex-end;">
            <button class="table-action" data-action="edit-generic" data-type="membership">Modifier</button>
            <button class="table-action" data-action="delete-generic" style="color:var(--red);">Désactiver</button>
          </div>
        </td>
      </tr>
    `).join('');
  }

  if (type === 'classes') {
    return list.map(item => `
      <tr>
        <td><strong>${item.name}</strong></td>
        <td>
          <div class="member-cell">
            <div class="avatar-sm" style="background:var(--lime-dark); color:var(--lime);">${initials(item.trainer)}</div>
            <div>
              <strong>${item.trainer}</strong>
            </div>
          </div>
        </td>
        <td><span style="font-family:'DM Mono', monospace; color:var(--lime);">${item.time}</span></td>
        <td><span style="color:var(--muted);">${item.room}</span></td>
        <td><span style="font-family:'DM Mono', monospace; font-weight:700;">${item.capacity}</span></td>
        <td><span class="${statusClass(item.status)}">${item.status === 'Full' ? 'Complet' : 'Confirmé'}</span></td>
        <td style="text-align:right;">
          <div class="row-actions" style="justify-content:flex-end;">
            <button class="table-action" data-action="edit-generic" data-type="class">Éditer</button>
            <button class="table-action" data-action="delete-generic" style="color:var(--red);">Annuler</button>
          </div>
        </td>
      </tr>
    `).join('');
  }

  if (type === 'bookings') {
    return list.map((item, index) => `
      <tr>
        <td>
          <div class="member-cell">
            <div class="avatar-sm ${index % 2 === 0 ? 'blue' : 'orange'}">${initials(item.name)}</div>
            <strong>${item.name}</strong>
          </div>
        </td>
        <td><strong>${item.session}</strong></td>
        <td><span style="font-family:'DM Mono', monospace; color:var(--lime);">${item.time}</span></td>
        <td><span style="color:var(--muted);">${item.room || 'Salle Principale'}</span></td>
        <td><span class="${statusClass(item.status)}">${item.status}</span></td>
        <td style="text-align:right;">
          <div class="row-actions" style="justify-content:flex-end;">
            <button class="table-action" data-action="generic-check" style="color:var(--lime);">Présent ✓</button>
            <button class="table-action" data-action="delete-generic" style="color:var(--red);">Annuler</button>
          </div>
        </td>
      </tr>
    `).join('');
  }

  if (type === 'payments') {
    return list.map(item => `
      <tr>
        <td><span style="font-family:'DM Mono', monospace; font-size:11px; color:var(--muted);">${item.ref}</span></td>
        <td>
          <div class="member-cell">
            <div class="avatar-sm blue">${initials(item.name)}</div>
            <strong>${item.name}</strong>
          </div>
        </td>
        <td><strong style="color:var(--lime); font-family:'DM Mono', monospace;">${item.amount}</strong></td>
        <td><span style="color:var(--muted);">${item.method}</span></td>
        <td><span style="font-family:'DM Mono', monospace; font-size:11px;">${item.date}</span></td>
        <td><span class="${statusClass(item.status)}">${item.status === 'Paid' ? 'Payé' : item.status === 'Pending' ? 'En attente' : 'Échoué'}</span></td>
        <td style="text-align:right;">
          <div class="row-actions" style="justify-content:flex-end;">
            <button class="table-action" data-action="print-receipt" title="Facture / Reçu">Reçu PDF</button>
            <button class="table-action" data-action="delete-generic" style="color:var(--red);">Rembourser</button>
          </div>
        </td>
      </tr>
    `).join('');
  }

  if (type === 'access') {
    return list.map(item => `
      <tr>
        <td>
          <div class="member-cell">
            <div class="avatar-sm ${item.status === 'Autorisé' ? 'blue' : 'orange'}">${initials(item.name)}</div>
            <strong>${item.name}</strong>
          </div>
        </td>
        <td><span style="font-family:'DM Mono', monospace; color:var(--muted);">${item.badge}</span></td>
        <td>${item.gate}</td>
        <td><span style="font-family:'DM Mono', monospace; color:var(--lime);">${item.inTime}</span></td>
        <td><span style="font-family:'DM Mono', monospace; color:${item.outTime.includes('salle') ? 'var(--orange)' : 'var(--muted)'};">${item.outTime}</span></td>
        <td><span class="${statusClass(item.status)}">${item.status}</span></td>
        <td style="text-align:right;">
          <div class="row-actions" style="justify-content:flex-end;">
            <button class="table-action" data-action="manual-checkout">Pointer sortie</button>
          </div>
        </td>
      </tr>
    `).join('');
  }

  return '';
}

const tableConfigs = {
  trainers: {
    title: 'Équipe des Coachs',
    subtitle: 'Gérez vos entraîneurs, spécialités et plannings de coaching.',
    action: 'Ajouter un coach',
    heads: ['Coach & Contact', 'Spécialité', 'Disponibilité', 'Membres suivis', 'Évaluation', ''],
    getData: () => tablesGymData.trainers
  },
  memberships: {
    title: 'Grille des Abonnements',
    subtitle: 'Formules, tarifs en TND et prestations incluses dans le club.',
    action: 'Nouvelle formule',
    heads: ['Formule', 'Tarif', 'Durée', 'Prestations incluses', 'Inscrits actifs', 'Statut', ''],
    getData: () => tablesGymData.memberships
  },
  classes: {
    title: 'Planning des Cours Collectifs',
    subtitle: 'Horaires de la semaine, jauges de réservation et salles.',
    action: 'Créer une séance',
    heads: ['Séance', 'Coach', 'Créneau', 'Emplacement / Salle', 'Jauge', 'Statut', ''],
    getData: () => tablesGymData.classes
  },
  bookings: {
    title: 'Réservations & Inscriptions aux Cours',
    subtitle: 'Suivi des réservations d\'adhérents par séance collective.',
    action: 'Nouvelle réservation',
    heads: ['Adhérent', 'Séance', 'Date & Heure', 'Salle', 'Statut', ''],
    getData: () => tablesGymData.bookings
  },
  payments: {
    title: 'Encaissements & Paiements',
    subtitle: 'Historique des transactions, règlements (TND) et reçus émis.',
    action: 'Enregistrer un paiement',
    heads: ['Réf Reçu', 'Adhérent', 'Montant', 'Moyen de règlement', 'Date', 'Statut', ''],
    getData: () => tablesGymData.payments
  },
  access: {
    title: 'Contrôle d\'Accès & Tourniquets',
    subtitle: 'Journal en temps réel des passages aux bornes RFID et QR codes.',
    action: 'Pointage manuel',
    heads: ['Adhérent', 'Identifiant Pass', 'Point de passage', 'Heure Entrée', 'Heure Sortie', 'Statut', ''],
    getData: () => tablesGymData.access
  }
};

function TableView(type) {
  const cfg = tableConfigs[type] || tableConfigs.trainers;
  const list = cfg.getData();

  return `<div class="page-header">
    <div>
      <p class="eyebrow">GymRat CRM / ${cfg.title}</p>
      <h1>${cfg.title}</h1>
      <p>${cfg.subtitle}</p>
    </div>
    <div class="header-actions">
      <button class="secondary-button" data-action="export" data-type="${type}">↓ Exporter CSV</button>
      <button class="primary-button" data-action="generic-add" data-type="${type}">+ ${cfg.action}</button>
    </div>
  </div>

  <section class="panel table-panel">
    <div class="table-toolbar">
      <h2 class="panel-title">${cfg.title} <span class="panel-subtitle">· ${list.length} enregistrements</span></h2>
      <div class="toolbar-right">
        <input class="search-small" id="tableFilterInput" type="search" placeholder="⌕  Filtrer les lignes..." />
      </div>
    </div>
    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            ${cfg.heads.map((head, idx) => `<th style="${idx === cfg.heads.length - 1 ? 'text-align:right;' : ''}">${head}</th>`).join('')}
          </tr>
        </thead>
        <tbody id="tableBody">
          ${renderTableRows(type, list)}
        </tbody>
      </table>
    </div>
    <div class="pagination">
      <span>Affichage de ${list.length} éléments · Synchronisation temps réel</span>
      <div class="pages">
        <button class="page-btn active">1</button>
      </div>
    </div>
  </section>`;
}

window.GymRatComponents = window.GymRatComponents || {};
window.GymRatComponents.TableView = TableView;
window.GymRatComponents.renderTableRows = renderTableRows;
