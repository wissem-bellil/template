const membersData = window.GymRatData.members;

function Members() {
  return `<div class="page-header"><div><p class="eyebrow">People / members</p><h1>Members</h1><p>Manage your GymRat community and membership status.</p></div><button class="primary-button" data-action="add-member">+ Add member</button></div><section class="panel table-panel"><div class="table-toolbar"><h2 class="panel-title">All members <span class="panel-subtitle">· ${membersData.length} shown</span></h2><div class="toolbar-right"><input class="search-small" id="memberSearch" type="search" placeholder="⌕  Search members..." /><select class="select-small" id="statusFilter"><option>All status</option><option>Active</option><option>Pending</option><option>Expired</option></select></div></div><div class="table-wrap"><table><thead><tr><th>Member</th><th>Membership</th><th>Joined date</th><th>Status</th><th></th></tr></thead><tbody id="membersBody">${memberRows(membersData)}</tbody></table></div><div class="pagination"><span>Showing 1 to ${membersData.length} of 1,248 members</span><div class="pages"><button class="page-btn active">1</button><button class="page-btn">2</button><button class="page-btn">3</button><button class="page-btn">›</button></div></div></section>`;
}

function memberRows(list) { return list.map(item => `<tr><td><div class="member-cell"><div class="avatar-sm ${item.tone}">${item.initials}</div><div><strong>${item.name}</strong><small>${item.email}</small></div></div></td><td>${item.plan}</td><td>${item.joined}</td><td><span class="${statusClass(item.status)}">${item.status}</span></td><td><div class="row-actions"><button class="table-action" data-action="edit-member" data-id="${item.id}">Edit</button><button class="table-action" data-action="delete-member" data-id="${item.id}">Delete</button></div></td></tr>`).join(''); }

function statusClass(status) { return `status-badge status-${status.toLowerCase().replaceAll(' ', '-')}`; }

window.GymRatComponents = window.GymRatComponents || {};
window.GymRatComponents.Members = Members;
window.GymRatComponents.memberRows = memberRows;
