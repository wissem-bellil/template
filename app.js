const components = window.GymRatComponents;
const appMembers = window.GymRatData.members;

const root = document.getElementById('root');
let currentView = 'dashboard';
let toastTimer;
const simpleViews = ['trainers', 'memberships', 'classes', 'bookings', 'payments', 'access'];
const infoViews = ['notifications', 'reports', 'settings'];

root.innerHTML = `<div class="app-shell">${components.Sidebar()}<main class="main-content">${components.Topbar()}<div id="app" class="view-container"></div></main></div><div class="toast" id="toast"></div>${components.Modal()}`;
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
  document.querySelectorAll('.nav-item[data-view]').forEach(button => button.classList.toggle('active', button.dataset.view === view));
  document.getElementById('breadcrumbLabel').textContent = view.replace('access', 'Facility Access').replace('classes', 'Classes / Sessions').replace('memberships', 'Memberships').replace('notifications', 'Notifications').replace('reports', 'Reports / Statistics').replace('settings', 'Settings');
  sidebar.classList.remove('open');
}

function notify(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2500);
}

function openModal(type = 'member') {
  document.getElementById('modalTitle').textContent = type === 'member' ? 'Add member' : `Add ${type}`;
  recordForm.innerHTML = type === 'member' ? components.memberForm() : `<div class="field"><label>Name</label><input name="name" required placeholder="New record name" /></div><div class="field"><label>Notes</label><input name="notes" placeholder="Add a detail" /></div><div class="form-actions"><button type="button" class="secondary-button" data-action="close-modal">Cancel</button><button class="primary-button">Create record</button></div>`;
  modalBackdrop.hidden = false;
}

document.addEventListener('click', event => {
  const target = event.target.closest('[data-view], [data-action]');
  if (!target) return;
  if (target.dataset.view) render(target.dataset.view);
  if (target.dataset.action === 'add-member') openModal();
  if (target.dataset.action === 'generic-add') openModal(target.dataset.type);
  if (target.dataset.action === 'close-modal') modalBackdrop.hidden = true;
  if (target.dataset.action === 'export') notify('Export ready: gymrat-report-january.csv');
  if (target.dataset.action === 'edit-member') notify('Edit mode ready for this member');
  if (target.dataset.action === 'edit-generic') notify('Edit mode ready for this record');
  if (target.dataset.action === 'delete-generic') notify('Record removed successfully');
  if (target.dataset.action === 'delete-member') {
    const index = appMembers.findIndex(member => member.id === Number(target.dataset.id));
    if (index !== -1) appMembers.splice(index, 1);
    render('members');
    notify('Member removed successfully');
  }
});

document.getElementById('menuToggle').addEventListener('click', () => sidebar.classList.toggle('open'));
document.getElementById('modalClose').addEventListener('click', () => { modalBackdrop.hidden = true; });
modalBackdrop.addEventListener('click', event => { if (event.target === modalBackdrop) modalBackdrop.hidden = true; });
recordForm.addEventListener('submit', event => {
  event.preventDefault();
  const form = new FormData(recordForm);
  if (document.getElementById('modalTitle').textContent === 'Add member') {
    const name = form.get('name');
    appMembers.unshift({ id: Date.now(), name, email: form.get('email'), plan: form.get('plan'), joined: '15 Jan 2025', status: form.get('status'), initials: name.split(' ').map(part => part[0]).slice(0, 2).join('').toUpperCase(), tone: 'blue' });
    render('members');
  }
  modalBackdrop.hidden = true;
  notify('New record created successfully');
});
document.addEventListener('input', event => {
  if (event.target.id !== 'memberSearch') return;
  const query = event.target.value.toLowerCase();
  document.getElementById('membersBody').innerHTML = components.memberRows(appMembers.filter(member => `${member.name} ${member.email}`.toLowerCase().includes(query)));
});
document.addEventListener('change', event => {
  if (event.target.id !== 'statusFilter') return;
  const value = event.target.value;
  document.getElementById('membersBody').innerHTML = components.memberRows(value === 'All status' ? appMembers : appMembers.filter(member => member.status === value));
});

render();
