function Modal() {
  return `<div class="modal-backdrop" id="modalBackdrop" hidden>
    <section class="modal" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
      <button class="modal-close" id="modalClose" aria-label="Fermer">×</button>
      <p class="eyebrow" id="modalEyebrow">Nouveau document</p>
      <h2 id="modalTitle">Ajouter un membre</h2>
      <form id="recordForm" class="record-form"></form>
    </section>
  </div>`;
}

function memberForm() {
  return `
    <div class="form-grid">
      <div class="field">
        <label>Nom complet</label>
        <input name="name" required placeholder="Ex. Yassine Ben Amor" />
      </div>
      <div class="field">
        <label>Adresse Email</label>
        <input name="email" type="email" required placeholder="nom@mail.tn" />
      </div>
      <div class="field">
        <label>Numéro de Téléphone</label>
        <input name="phone" type="tel" placeholder="+216 22 000 000" />
      </div>
      <div class="field">
        <label>Formule d'abonnement</label>
        <select name="plan">
          <option>Premium Annual</option>
          <option>Pro Monthly</option>
          <option>Starter Monthly</option>
          <option>VIP All-Access</option>
          <option>Pass Étudiant</option>
        </select>
      </div>
      <div class="field">
        <label>Statut de l'adhésion</label>
        <select name="status">
          <option value="Active">Actif (Active)</option>
          <option value="Pending">En attente (Pending)</option>
        </select>
      </div>
    </div>
    <div class="form-actions">
      <button type="button" class="secondary-button" data-action="close-modal">Annuler</button>
      <button type="submit" class="primary-button">Enregistrer l'adhérent</button>
    </div>
  `;
}

function trainerForm() {
  return `
    <div class="form-grid">
      <div class="field">
        <label>Nom du coach</label>
        <input name="name" required placeholder="Ex. Karim Haddad" />
      </div>
      <div class="field">
        <label>Spécialité sportive</label>
        <input name="specialty" required placeholder="Ex. CrossFit, Yoga, Boxe..." />
      </div>
      <div class="field">
        <label>Téléphone portable</label>
        <input name="phone" placeholder="+216 98 000 000" />
      </div>
      <div class="field">
        <label>Créneau de disponibilité</label>
        <input name="availability" placeholder="Ex. Lun — Ven (14h-21h)" />
      </div>
    </div>
    <div class="form-actions">
      <button type="button" class="secondary-button" data-action="close-modal">Annuler</button>
      <button type="submit" class="primary-button">Ajouter le coach</button>
    </div>
  `;
}

function classForm() {
  return `
    <div class="form-grid">
      <div class="field">
        <label>Intitulé du cours</label>
        <input name="name" required placeholder="Ex. HIIT Cardio Burn" />
      </div>
      <div class="field">
        <label>Coach responsable</label>
        <input name="trainer" required placeholder="Ex. Karim Haddad" />
      </div>
      <div class="field">
        <label>Jour & Heure</label>
        <input name="time" required placeholder="Ex. Demain · 18:30" />
      </div>
      <div class="field">
        <label>Salle / Emplacement</label>
        <input name="room" placeholder="Ex. Studio Cross-Training" />
      </div>
      <div class="field">
        <label>Capacité maximale</label>
        <input name="capacity" placeholder="Ex. 20 participants" />
      </div>
    </div>
    <div class="form-actions">
      <button type="button" class="secondary-button" data-action="close-modal">Annuler</button>
      <button type="submit" class="primary-button">Planifier la séance</button>
    </div>
  `;
}

function paymentForm() {
  return `
    <div class="form-grid">
      <div class="field">
        <label>Nom de l'adhérent</label>
        <input name="name" required placeholder="Ex. Meriem Trabelsi" />
      </div>
      <div class="field">
        <label>Montant en Dinars (TND)</label>
        <input name="amount" required placeholder="Ex. 150 TND" />
      </div>
      <div class="field">
        <label>Mode de règlement</label>
        <select name="method">
          <option>Carte bancaire</option>
          <option>Espèces</option>
          <option>Flouci Mobile Pay</option>
          <option>Virement bancaire (BIAT)</option>
          <option>Chèque bancaire</option>
        </select>
      </div>
      <div class="field">
        <label>Statut du paiement</label>
        <select name="status">
          <option value="Paid">Payé (Validé)</option>
          <option value="Pending">En attente</option>
        </select>
      </div>
    </div>
    <div class="form-actions">
      <button type="button" class="secondary-button" data-action="close-modal">Annuler</button>
      <button type="submit" class="primary-button">Encaisser & Émettre reçu</button>
    </div>
  `;
}

window.GymRatComponents = window.GymRatComponents || {};
window.GymRatComponents.Modal = Modal;
window.GymRatComponents.memberForm = memberForm;
window.GymRatComponents.trainerForm = trainerForm;
window.GymRatComponents.classForm = classForm;
window.GymRatComponents.paymentForm = paymentForm;
