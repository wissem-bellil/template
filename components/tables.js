const tablesData = window.GymRatData;
const tablesGymData = tablesData.gymData;
const tablesMembers = tablesData.members;

const configs = {
  trainers: ['Trainers', 'Build and manage your coaching team.', 'Add trainer', tablesGymData.trainers, ['Coach', 'Specialty', 'Availability', 'Members']],
  memberships: ['Memberships', 'Plans, pricing and active subscriptions at a glance.', 'Add plan', tablesGymData.memberships, ['Plan', 'Price', 'Duration', 'Members']],
  classes: ['Classes / Sessions', 'Plan the weekly schedule and keep capacity under control.', 'Create session', tablesGymData.classes, ['Session', 'Coach / Time', 'Capacity', 'Status']],
  bookings: ['Bookings', 'Track reservations and attendance across every session.', 'New booking', tablesGymData.classes.map((item, i) => ({ name: tablesMembers[i % tablesMembers.length].name, specialty: item.name, availability: item.time, members: item.capacity })), ['Member', 'Session', 'Date', 'Status']],
  payments: ['Payments', 'Follow cash flow, methods and transaction status.', 'Record payment', tablesGymData.payments, ['Member', 'Amount', 'Method', 'Status']],
  access: ['Facility Access', 'Live access activity and entry history.', 'Manual check-in', tablesMembers.slice(0, 5).map((item, i) => ({ name: item.name, specialty: i % 2 ? 'Checked out' : 'Inside gym', availability: `Today · 0${8 + i}:4${i}`, members: i % 2 ? '10:12' : '—' })), ['Member', 'Status', 'Entry time', 'Exit time']]
};

function TableView(type) {
  const [title, subtitle, action, rows, heads] = configs[type];
  return `<div class="page-header"><div><p class="eyebrow">GymRat / ${title}</p><h1>${title}</h1><p>${subtitle}</p></div><button class="primary-button" data-action="generic-add" data-type="${type}">+ ${action}</button></div><section class="panel table-panel"><div class="table-toolbar"><h2 class="panel-title">${title} overview <span class="panel-subtitle">· Updated just now</span></h2><div class="toolbar-right"><input class="search-small" type="search" placeholder="⌕  Search ${title.toLowerCase()}..." /><button class="secondary-button" data-action="export">↓ Export</button></div></div><div class="table-wrap"><table><thead><tr>${heads.map(head => `<th>${head}</th>`).join('')}<th></th></tr></thead><tbody>${rows.map((row, index) => `<tr><td><div class="member-cell"><div class="avatar-sm ${index % 3 === 1 ? 'orange' : index % 3 === 2 ? 'blue' : ''}">${row.initials || initials(row.name)}</div><strong>${row.name}</strong></div></td><td>${row.specialty || row.price || row.trainer || 'Premium Annual'}</td><td>${row.availability || row.duration || row.time || row.method || '12 months'}</td><td>${row.status ? `<span class="${statusClass(row.status)}">${row.status}</span>` : row.members}</td><td><div class="row-actions"><button class="table-action" data-action="edit-generic">Edit</button><button class="table-action" data-action="delete-generic">Delete</button></div></td></tr>`).join('')}</tbody></table></div></section>`;
}

function initials(name) { return name.split(' ').map(part => part[0]).slice(0, 2).join('').toUpperCase(); }
function statusClass(status) { return `status-badge status-${status.toLowerCase().replaceAll(' ', '-')}`; }

window.GymRatComponents = window.GymRatComponents || {};
window.GymRatComponents.TableView = TableView;
