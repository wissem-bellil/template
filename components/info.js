function InfoView(type) {
  if (type === 'reports') {
    return `
      <div class="page-header">
        <div>
          <p class="eyebrow">Analytique / Performance</p>
          <h1>Rapports & Statistiques</h1>
          <p>Vue d'ensemble sur la croissance, la rentabilité et la fréquentation de votre salle de sport.</p>
        </div>
        <div class="header-actions">
          <button class="secondary-button" data-action="export-pdf">📄 Télécharger Rapport PDF</button>
          <button class="primary-button" data-action="export">↓ Exporter Données CSV</button>
        </div>
      </div>

      <section class="stats-grid" style="grid-template-columns: repeat(4, 1fr); margin-bottom: 24px;">
        <article class="stat-card">
          <span class="stat-label">Chiffre d'Affaires Mensuel</span>
          <strong class="stat-value" style="color:var(--lime);">48,650 TND</strong>
          <span class="stat-meta">+16.8% vs mois précédent</span>
        </article>
        <article class="stat-card">
          <span class="stat-label">Croissance des Membres</span>
          <strong class="stat-value">+12.5%</strong>
          <span class="stat-meta">138 nouveaux inscrits en Janvier</span>
        </article>
        <article class="stat-card">
          <span class="stat-label">Taux d'Assiduité Hebdo</span>
          <strong class="stat-value">87.4%</strong>
          <span class="stat-meta">Moyenne de 3.4 séances / membre</span>
        </article>
        <article class="stat-card">
          <span class="stat-label">Taux de Rétention</span>
          <strong class="stat-value">94.2%</strong>
          <span class="stat-meta">Faible taux de résiliation (-1.2%)</span>
        </article>
      </section>

      <div style="display:grid; grid-template-columns: 1.2fr 1fr; gap: 20px;">
        <article class="panel">
          <div class="panel-head">
            <h2 class="panel-title">Répartition des Formules d'Abonnement</h2>
            <span class="panel-subtitle">Distribution sur 1 248 adhérents</span>
          </div>
          <div style="display:grid; gap: 16px; margin-top: 10px;">
            <div>
              <div style="display:flex; justify-content:space-between; margin-bottom:6px; font-size:12px;">
                <strong>Premium Annual (1 200 TND)</strong>
                <span style="color:var(--lime); font-family:'DM Mono', monospace;">542 membres (43.4%)</span>
              </div>
              <div style="height:8px; border-radius:4px; background:var(--panel-2); overflow:hidden;">
                <div style="width:43.4%; height:100%; background:var(--lime); border-radius:4px;"></div>
              </div>
            </div>

            <div>
              <div style="display:flex; justify-content:space-between; margin-bottom:6px; font-size:12px;">
                <strong>Pro Monthly (150 TND)</strong>
                <span style="color:var(--orange); font-family:'DM Mono', monospace;">486 membres (38.9%)</span>
              </div>
              <div style="height:8px; border-radius:4px; background:var(--panel-2); overflow:hidden;">
                <div style="width:38.9%; height:100%; background:var(--orange); border-radius:4px;"></div>
              </div>
            </div>

            <div>
              <div style="display:flex; justify-content:space-between; margin-bottom:6px; font-size:12px;">
                <strong>Starter Monthly (90 TND)</strong>
                <span style="color:var(--blue); font-family:'DM Mono', monospace;">220 membres (17.7%)</span>
              </div>
              <div style="height:8px; border-radius:4px; background:var(--panel-2); overflow:hidden;">
                <div style="width:17.7%; height:100%; background:var(--blue); border-radius:4px;"></div>
              </div>
            </div>
          </div>
        </article>

        <article class="panel">
          <div class="panel-head">
            <h2 class="panel-title">Affluence & Heures de Pointe</h2>
            <span class="panel-subtitle">Fréquentation journalière moyenne</span>
          </div>
          <div class="activity-list">
            <div class="activity-item">
              <div class="activity-icon">🔥</div>
              <div class="item-copy">
                <strong>Heure de pointe du soir (17h30 - 20h30)</strong>
                <small>64% du flux journalier total · Salles cardio & force chargées</small>
              </div>
              <span class="item-time" style="color:var(--orange);">Max affluence</span>
            </div>
            <div class="activity-item">
              <div class="activity-icon">⚡</div>
              <div class="item-copy">
                <strong>Créneau méridien (12h00 - 14h00)</strong>
                <small>22% du flux journalier · Cours express & cross-training</small>
              </div>
              <span class="item-time">Moyen</span>
            </div>
            <div class="activity-item">
              <div class="activity-icon">☀️</div>
              <div class="item-copy">
                <strong>Séances matinales (07h00 - 10h00)</strong>
                <small>14% du flux journalier · Yoga, mobilité et réveil musculaire</small>
              </div>
              <span class="item-time">Fluide</span>
            </div>
          </div>
        </article>
      </div>
    `;
  }

  if (type === 'notifications') {
    return `
      <div class="page-header">
        <div>
          <p class="eyebrow">Alertes / Centre d'activité</p>
          <h1>Notifications & Événements</h1>
          <p>Toutes les alertes administratives, financières et de planning nécessitant votre attention.</p>
        </div>
        <div class="header-actions">
          <button class="secondary-button" data-action="mark-all-read">✓ Tout marquer comme lu</button>
        </div>
      </div>

      <section class="panel">
        <div class="panel-head">
          <h2 class="panel-title">Flux des notifications récentes</h2>
          <span class="status-badge status-active">5 non lues</span>
        </div>
        <div class="activity-list">
          ${[
            ['⚠️', 'Alerte renouvellement abonnement', '3 abonnements annuels arrivent à expiration dans 7 jours (Yassine Ben Amor, Sarra Mejri, Omar Jaziri).', 'Aujourd\'hui · 09:30', 'Urgent'],
            ['💳', 'Paiement en ligne validé', 'Yassine Ben Amor a réglé son abonnement de 150 TND par carte bancaire avec succès.', 'Aujourd\'hui · 09:42', 'Finance'],
            ['🏋️', 'Jauge cours collectif atteinte', 'La séance HIIT Burn de ce soir est complète (24 participants sur 24).', 'Aujourd\'hui · 10:15', 'Planning'],
            ['✨', 'Nouvelle inscription VIP', 'Tarak Belhadj a souscrit au forfait VIP All-Access (1 800 TND).', 'Hier · 17:20', 'Adhésion'],
            ['🔒', 'Sauvegarde automatique réussie', 'La base de données et l\'historique des accès ont été sauvegardés sur le cloud.', 'Hier · 04:00', 'Système']
          ].map(([icon, title, desc, date, badge]) => `
            <div class="activity-item" style="padding:16px 0;">
              <div class="activity-icon">${icon}</div>
              <div class="item-copy">
                <div style="display:flex; align-items:center; gap:8px;">
                  <strong>${title}</strong>
                  <span class="status-badge ${badge === 'Urgent' ? 'status-pending' : 'status-confirmed'}">${badge}</span>
                </div>
                <small style="margin-top:5px; line-height:1.4;">${desc}</small>
              </div>
              <span class="item-time">${date}</span>
            </div>
          `).join('')}
        </div>
      </section>
    `;
  }

  if (type === 'settings') {
    return `
      <div class="page-header">
        <div>
          <p class="eyebrow">Configuration / Administration</p>
          <h1>Paramètres du Club</h1>
          <p>Configurez les informations officielles de votre établissement, vos préférences et la facturation.</p>
        </div>
        <div class="header-actions">
          <button class="primary-button" data-action="save-settings">💾 Enregistrer les modifications</button>
        </div>
      </div>

      <div style="display:grid; grid-template-columns: 1.2fr 1fr; gap: 20px;">
        <article class="panel">
          <div class="panel-head">
            <h2 class="panel-title">Profil & Coordonnées de la Salle</h2>
            <span class="panel-subtitle">Informations affichées sur les factures et reçus</span>
          </div>
          <form id="settingsForm" class="record-form">
            <div class="field">
              <label>Nom de l'établissement</label>
              <input type="text" id="settingGymName" value="GymRat Fitness Club La Marsa" />
            </div>
            <div class="field">
              <label>Adresse physique</label>
              <input type="text" id="settingAddress" value="Avenue Habib Bourguiba, La Marsa 2070, Tunis" />
            </div>
            <div class="form-grid">
              <div class="field">
                <label>Téléphone standard</label>
                <input type="text" id="settingPhone" value="+216 71 774 000" />
              </div>
              <div class="field">
                <label>Email de contact</label>
                <input type="email" id="settingEmail" value="contact@gymrat.tn" />
              </div>
            </div>
            <div class="form-grid">
              <div class="field">
                <label>Matricule Fiscal</label>
                <input type="text" id="settingTaxId" value="1489201/M/A/000" />
              </div>
              <div class="field">
                <label>Devise principale</label>
                <select id="settingCurrency">
                  <option selected>TND (Dinar Tunisien)</option>
                  <option>EUR (€)</option>
                  <option>USD ($)</option>
                </select>
              </div>
            </div>
          </form>
        </article>

        <div style="display:grid; gap: 20px;">
          <article class="panel">
            <div class="panel-head">
              <h2 class="panel-title">Horaires & Accès</h2>
              <span class="panel-subtitle">Plages de contrôle des tourniquets</span>
            </div>
            <div class="field" style="margin-bottom:12px;">
              <label>Du Lundi au Samedi</label>
              <input type="text" value="06:00 — 23:00" />
            </div>
            <div class="field">
              <label>Dimanche & Jours fériés</label>
              <input type="text" value="08:00 — 20:00" />
            </div>
          </article>

          <article class="panel">
            <div class="panel-head">
              <h2 class="panel-title">État du Système & API</h2>
              <span class="panel-subtitle">Infrastructure technique</span>
            </div>
            <div class="activity-list">
              <div class="activity-item">
                <div class="activity-icon">🟢</div>
                <div class="item-copy">
                  <strong>Serveur Local Node.js</strong>
                  <small>Port 5500 · Mode HTTP actif et opérationnel</small>
                </div>
              </div>
              <div class="activity-item">
                <div class="activity-icon">💾</div>
                <div class="item-copy">
                  <strong>Stockage Navigateur Local</strong>
                  <small>Session active · Données mock synchronisées</small>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    `;
  }

  return `<div class="page-header"><h1>Page non trouvée</h1></div>`;
}

window.GymRatComponents = window.GymRatComponents || {};
window.GymRatComponents.InfoView = InfoView;
