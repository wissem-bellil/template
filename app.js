// Vérification de la session utilisateur
const hasSession = !!localStorage.getItem('gymrat_user');
const isGuest = window.location.search.includes('guest');
if (!hasSession && !isGuest) {
  window.location.replace('login.html');
}

const components = window.GymRatComponents;
const appData = window.GymRatData;
const appMembers = appData.members;
const appGymData = appData.gymData;

const root = document.getElementById('root');
let currentView = 'dashboard';
let toastTimer;
let currentModalType = 'member';

const simpleViews = ['trainers', 'memberships', 'classes', 'bookings', 'payments', 'access'];
const infoViews = ['notifications', 'reports', 'settings'];

const viewBreadcrumbs = {
  dashboard: 'Tableau de bord',
  members: 'Adhérents & Inscriptions',
  trainers: 'Coachs & Équipe',
  memberships: 'Grille des Abonnements',
  classes: 'Planning des Cours Collectifs',
  bookings: 'Réservations de Séances',
  payments: 'Encaissements & Facturation',
  access: 'Contrôle d\'Accès & Tourniquets',
  notifications: 'Notifications & Alertes',
  reports: 'Rapports & Statistiques',
  settings: 'Paramètres du Club'
};

root.innerHTML = `
  <div class="app-shell">
    ${components.Sidebar()}
    <main class="main-content">
      ${components.Topbar()}
      <div id="app" class="view-container"></div>
    </main>
  </div>
  <div class="toast" id="toast"></div>
  ${components.Modal()}
`;

const app = document.getElementById('app');
const sidebar = document.getElementById('sidebar');
const modalBackdrop = document.getElementById('modalBackdrop');
const recordForm = document.getElementById('recordForm');

function viewContent(view) {
  if (view === 'dashboard') return components.Dashboard();
  if (view === 'members') return components.Members();
  if (simpleViews.includes(view)) return components.TableView(view);
  if (infoViews.includes(view)) return components.InfoView(view);
  return components.Dashboard();
}

function render(view = currentView) {
  currentView = view;
  app.innerHTML = viewContent(view);
  document.querySelectorAll('.nav-item[data-view]').forEach(button => {
    button.classList.toggle('active', button.dataset.view === view);
  });
  const label = viewBreadcrumbs[view] || view;
  const breadcrumbEl = document.getElementById('breadcrumbLabel');
  if (breadcrumbEl) breadcrumbEl.textContent = label;
  sidebar.classList.remove('open');
}

function notify(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}

// Fonction de téléchargement réel de fichier CSV
function exportCSV(type = currentView) {
  let filename = `gymrat-${type}-${new Date().toISOString().slice(0, 10)}.csv`;
  let csvRows = [];

  if (type === 'members' || type === 'dashboard') {
    csvRows.push(['ID', 'Nom', 'Email', 'Telephone', 'Formule', 'Date_Inscription', 'Statut', 'Visites'].join(','));
    appMembers.forEach(m => {
      csvRows.push([m.id, `"${m.name}"`, `"${m.email}"`, `"${m.phone || ''}"`, `"${m.plan}"`, `"${m.joined}"`, `"${m.status}"`, m.visits || 0].join(','));
    });
  } else if (type === 'trainers') {
    csvRows.push(['Nom', 'Specialite', 'Disponibilite', 'Eleves', 'Telephone', 'Note'].join(','));
    appGymData.trainers.forEach(t => {
      csvRows.push([`"${t.name}"`, `"${t.specialty}"`, `"${t.availability}"`, t.members, `"${t.phone}"`, `"${t.rating}"`].join(','));
    });
  } else if (type === 'payments') {
    csvRows.push(['Reference', 'Adherent', 'Montant', 'Methode', 'Date', 'Statut'].join(','));
    appGymData.payments.forEach(p => {
      csvRows.push([`"${p.ref}"`, `"${p.name}"`, `"${p.amount}"`, `"${p.method}"`, `"${p.date}"`, `"${p.status}"`].join(','));
    });
  } else {
    csvRows.push(['Item', 'Detail', 'Date', 'Statut'].join(','));
    csvRows.push(['Rapport_Standard', 'Donnees exportees', new Date().toLocaleDateString(), 'Valide'].join(','));
  }

  const blob = new Blob([csvRows.join('\n')], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  notify(`Export CSV prêt : ${filename}`);
}

function openModal(type = 'member') {
  currentModalType = type;
  const modalTitle = document.getElementById('modalTitle');
  const modalEyebrow = document.getElementById('modalEyebrow');

  if (type === 'member') {
    if (modalTitle) modalTitle.textContent = 'Inscrire un nouvel adhérent';
    if (modalEyebrow) modalEyebrow.textContent = 'Fiche Adhérent';
    recordForm.innerHTML = components.memberForm();
  } else if (type === 'trainers') {
    if (modalTitle) modalTitle.textContent = 'Ajouter un coach';
    if (modalEyebrow) modalEyebrow.textContent = 'Équipe Coachs';
    recordForm.innerHTML = components.trainerForm();
  } else if (type === 'classes') {
    if (modalTitle) modalTitle.textContent = 'Planifier un cours collectif';
    if (modalEyebrow) modalEyebrow.textContent = 'Planning des Cours';
    recordForm.innerHTML = components.classForm();
  } else if (type === 'payments') {
    if (modalTitle) modalTitle.textContent = 'Encaisser un paiement';
    if (modalEyebrow) modalEyebrow.textContent = 'Caisse & Facturation';
    recordForm.innerHTML = components.paymentForm();
  } else {
    if (modalTitle) modalTitle.textContent = `Ajouter ${type}`;
    if (modalEyebrow) modalEyebrow.textContent = 'Nouvel Enregistrement';
    recordForm.innerHTML = `
      <div class="field">
        <label>Intitulé / Nom</label>
        <input name="name" required placeholder="Nom de l'élément" />
      </div>
      <div class="field">
        <label>Détails / Notes</label>
        <input name="notes" placeholder="Description ou observation" />
      </div>
      <div class="form-actions">
        <button type="button" class="secondary-button" data-action="close-modal">Annuler</button>
        <button class="primary-button">Enregistrer</button>
      </div>
    `;
  }
  modalBackdrop.hidden = false;
}

// Gestion globale des clics
document.addEventListener('click', event => {
  const target = event.target.closest('[data-view], [data-action]');
  if (!target) return;

  // Navigation
  if (target.dataset.view) {
    render(target.dataset.view);
    return;
  }

  // Déconnexion
  if (target.dataset.action === 'logout') {
    localStorage.removeItem('gymrat_user');
    notify('Déconnexion en cours...');
    setTimeout(() => {
      window.location.href = 'login.html?logout=true';
    }, 350);
    return;
  }

  // Modales
  if (target.dataset.action === 'add-member') openModal('member');
  if (target.dataset.action === 'generic-add') openModal(target.dataset.type);
  if (target.dataset.action === 'close-modal') modalBackdrop.hidden = true;

  // Actions
  if (target.dataset.action === 'export') exportCSV(target.dataset.type || currentView);
  if (target.dataset.action === 'export-pdf') notify('Génération du rapport annuel en cours (format PDF)...');
  if (target.dataset.action === 'mark-all-read') notify('Toutes les notifications ont été marquées comme lues.');
  if (target.dataset.action === 'save-settings') notify('Paramètres de l\'établissement sauvegardés avec succès !');
  if (target.dataset.action === 'print-receipt') notify('Reçu fiscal généré et téléchargé.');
  if (target.dataset.action === 'manual-checkout') notify('Pointage de sortie validé pour cet adhérent.');
  if (target.dataset.action === 'generic-check') notify('Présence au cours confirmée avec succès ✓');
  if (target.dataset.action === 'change-chart-period') notify('Période du graphique mise à jour : 6 derniers mois');

  if (target.dataset.action === 'edit-member') notify('Mode modification ouvert pour cet adhérent.');
  if (target.dataset.action === 'edit-generic') notify('Fiche ouverte pour mise à jour.');

  if (target.dataset.action === 'delete-generic') {
    notify('Enregistrement supprimé.');
    const row = target.closest('tr');
    if (row) row.style.opacity = '0.3';
  }

  if (target.dataset.action === 'delete-member') {
    const memberId = Number(target.dataset.id);
    const index = appMembers.findIndex(m => m.id === memberId);
    if (index !== -1) {
      const removed = appMembers.splice(index, 1)[0];
      render('members');
      notify(`Membre ${removed.name} supprimé avec succès.`);
    }
  }

  // Pagination sur la table des membres
  if (target.classList.contains('page-btn') && currentView === 'members') {
    document.querySelectorAll('.pages .page-btn').forEach(btn => btn.classList.remove('active'));
    target.classList.add('active');
    notify(`Affichage de la page ${target.textContent.trim()}`);
  }
});

// Menu mobile
const menuToggle = document.getElementById('menuToggle');
if (menuToggle) {
  menuToggle.addEventListener('click', () => sidebar.classList.toggle('open'));
}

// Fermeture modale
const modalClose = document.getElementById('modalClose');
if (modalClose) {
  modalClose.addEventListener('click', () => { modalBackdrop.hidden = true; });
}
if (modalBackdrop) {
  modalBackdrop.addEventListener('click', event => {
    if (event.target === modalBackdrop) modalBackdrop.hidden = true;
  });
}

// Soumission du formulaire modal
if (recordForm) {
  recordForm.addEventListener('submit', event => {
    event.preventDefault();
    const form = new FormData(recordForm);

    if (currentModalType === 'member') {
      const name = form.get('name') || 'Nouvel Adhérent';
      const initials = name.split(' ').map(part => part[0]).slice(0, 2).join('').toUpperCase();
      appMembers.unshift({
        id: Date.now(),
        name: name,
        email: form.get('email') || 'contact@mail.tn',
        phone: form.get('phone') || '+216 20 000 000',
        plan: form.get('plan') || 'Pro Monthly',
        joined: 'Aujourd\'hui',
        status: form.get('status') || 'Active',
        initials: initials || 'NA',
        tone: 'lime',
        visits: 0
      });
      render('members');
      notify(`Adhérent ${name} enregistré avec succès !`);
    } else if (currentModalType === 'trainers') {
      const name = form.get('name');
      appGymData.trainers.unshift({
        name: name,
        specialty: form.get('specialty') || 'Coaching',
        availability: form.get('availability') || 'Lun — Ven',
        members: 0,
        phone: form.get('phone') || '+216 98 000 000',
        rating: '★ 5.0',
        initials: name.split(' ').map(p => p[0]).slice(0, 2).join('').toUpperCase()
      });
      render('trainers');
      notify(`Coach ${name} ajouté à l'équipe !`);
    } else if (currentModalType === 'classes') {
      const name = form.get('name');
      appGymData.classes.unshift({
        name: name,
        trainer: form.get('trainer') || 'Coach GymRat',
        time: form.get('time') || 'Demain · 18:00',
        room: form.get('room') || 'Salle 1',
        capacity: `0 / ${form.get('capacity') || '20'}`,
        status: 'Confirmed'
      });
      render('classes');
      notify(`Cours ${name} planifié avec succès !`);
    } else if (currentModalType === 'payments') {
      const name = form.get('name');
      appGymData.payments.unshift({
        ref: `REC-${Date.now().toString().slice(-4)}`,
        name: name,
        amount: form.get('amount') || '150 TND',
        method: form.get('method') || 'Carte bancaire',
        date: 'Aujourd\'hui · Instantané',
        status: form.get('status') || 'Paid'
      });
      render('payments');
      notify(`Paiement de ${name} enregistré et validé !`);
    } else {
      notify('Enregistrement créé avec succès.');
    }

    modalBackdrop.hidden = true;
  });
}

// Recherche & Filtres dynamiques
document.addEventListener('input', event => {
  // Recherche des membres
  if (event.target.id === 'memberSearch') {
    const query = event.target.value.toLowerCase().trim();
    const filtered = appMembers.filter(m =>
      `${m.name} ${m.email} ${m.phone || ''} ${m.plan}`.toLowerCase().includes(query)
    );
    const body = document.getElementById('membersBody');
    if (body) body.innerHTML = components.memberRows(filtered);
    const count = document.getElementById('memberCountLabel');
    if (count) count.textContent = `· ${filtered.length} affichés`;
  }

  // Filtrage du tableau générique
  if (event.target.id === 'tableFilterInput') {
    const query = event.target.value.toLowerCase().trim();
    const tableBody = document.getElementById('tableBody');
    if (!tableBody) return;
    const rows = tableBody.querySelectorAll('tr');
    rows.forEach(row => {
      row.style.display = row.textContent.toLowerCase().includes(query) ? '' : 'none';
    });
  }

  // Recherche globale dans la barre supérieure
  if (event.target.id === 'globalSearch') {
    const query = event.target.value.toLowerCase().trim();
    if (query.length > 1) {
      if (currentView !== 'members') {
        render('members');
      }
      const memberSearch = document.getElementById('memberSearch');
      if (memberSearch) {
        memberSearch.value = query;
        memberSearch.dispatchEvent(new Event('input', { bubbles: true }));
      }
    }
  }
});

// Filtre de statut sur la page des membres
document.addEventListener('change', event => {
  if (event.target.id !== 'statusFilter') return;
  const value = event.target.value;
  const filtered = value === 'All status'
    ? appMembers
    : appMembers.filter(m => m.status === value);
  const body = document.getElementById('membersBody');
  if (body) body.innerHTML = components.memberRows(filtered);
  const count = document.getElementById('memberCountLabel');
  if (count) count.textContent = `· ${filtered.length} affichés`;
});

// Premier rendu
render();
