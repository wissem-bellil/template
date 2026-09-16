function Modal() {
  return `<div class="modal-backdrop" id="modalBackdrop" hidden><section class="modal" role="dialog" aria-modal="true" aria-labelledby="modalTitle"><button class="modal-close" id="modalClose" aria-label="Fermer">×</button><p class="eyebrow">New record</p><h2 id="modalTitle">Add member</h2><form id="recordForm" class="record-form"></form></section></div>`;
}

function memberForm() {
  return `<div class="form-grid"><div class="field"><label>Full name</label><input name="name" required placeholder="Ex. Amira Mansour" /></div><div class="field"><label>Email</label><input name="email" type="email" required placeholder="name@mail.tn" /></div><div class="field"><label>Membership</label><select name="plan"><option>Premium Annual</option><option>Pro Monthly</option><option>Starter Monthly</option></select></div><div class="field"><label>Status</label><select name="status"><option>Active</option><option>Pending</option></select></div></div><div class="form-actions"><button type="button" class="secondary-button" data-action="close-modal">Cancel</button><button class="primary-button">Create member</button></div>`;
}

window.GymRatComponents = window.GymRatComponents || {};
window.GymRatComponents.Modal = Modal;
window.GymRatComponents.memberForm = memberForm;
