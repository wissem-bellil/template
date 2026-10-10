/**
 * GymRat CRM - Logique d'authentification (login.js)
 */

(function () {
  'use strict';

  // Comptes de démonstration prédéfinis
  const DEMO_ACCOUNTS = {
    admin: {
      email: 'admin@gymrat.com',
      password: 'admin',
      name: 'Wissem Bellil',
      role: 'Administrator',
      initials: 'WB',
      tone: 'lime'
    },
    coach: {
      email: 'coach@gymrat.com',
      password: 'coach',
      name: 'Sami Ben Youssef',
      role: 'Coach Principal',
      initials: 'SB',
      tone: 'orange'
    }
  };

  // Éléments du DOM
  const loginForm = document.getElementById('loginForm');
  const emailInput = document.getElementById('email');
  const passwordInput = document.getElementById('password');
  const rememberCheckbox = document.getElementById('rememberMe');
  const togglePasswordBtn = document.getElementById('togglePassword');
  const loginBtn = document.getElementById('loginSubmitBtn');
  const loginAlert = document.getElementById('loginAlert');
  const toast = document.getElementById('loginToast');
  const forgotModal = document.getElementById('forgotModal');
  const forgotForm = document.getElementById('forgotForm');
  const forgotEmailInput = document.getElementById('forgotEmail');
  const openForgotBtn = document.getElementById('openForgotModal');
  const closeForgotBtn = document.getElementById('closeForgotModal');
  const cancelForgotBtn = document.getElementById('cancelForgotModal');

  let toastTimer;

  // Afficher un message Toast temporaire
  function showToast(message, duration = 3000) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, duration);
  }

  // Afficher une alerte dans le formulaire
  function showAlert(message, type = 'error') {
    if (!loginAlert) return;
    loginAlert.className = `login-alert show alert-${type}`;
    loginAlert.innerHTML = `
      <span class="alert-icon">${type === 'error' ? '⚠️' : '✓'}</span>
      <span>${message}</span>
    `;
  }

  // Masquer l'alerte
  function hideAlert() {
    if (!loginAlert) return;
    loginAlert.className = 'login-alert';
    loginAlert.innerHTML = '';
  }

  // Basculer l'affichage du mot de passe
  if (togglePasswordBtn && passwordInput) {
    togglePasswordBtn.addEventListener('click', () => {
      const isPassword = passwordInput.getAttribute('type') === 'password';
      passwordInput.setAttribute('type', isPassword ? 'text' : 'password');
      togglePasswordBtn.setAttribute('aria-label', isPassword ? 'Masquer le mot de passe' : 'Afficher le mot de passe');
      togglePasswordBtn.innerHTML = isPassword
        ? `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>`
        : `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>`;
    });
  }

  // Pré-remplissage si "Se souvenir de moi" était coché
  const savedEmail = localStorage.getItem('gymrat_remembered_email');
  if (savedEmail && emailInput) {
    emailInput.value = savedEmail;
    if (rememberCheckbox) rememberCheckbox.checked = true;
  }

  // Fonction d'exécution de la connexion
  function executeLogin(userData) {
    if (loginBtn) {
      loginBtn.disabled = true;
      loginBtn.innerHTML = `<span class="spinner"></span> <span>Connexion en cours...</span>`;
    }

    // Gestion du "Se souvenir de moi"
    if (rememberCheckbox && rememberCheckbox.checked) {
      localStorage.setItem('gymrat_remembered_email', userData.email);
    } else {
      localStorage.removeItem('gymrat_remembered_email');
    }

    // Stockage de la session utilisateur
    localStorage.setItem('gymrat_user', JSON.stringify({
      name: userData.name,
      email: userData.email,
      role: userData.role,
      initials: userData.initials,
      tone: userData.tone || 'lime',
      loggedInAt: new Date().toISOString()
    }));

    showAlert(`Connexion réussie ! Redirection vers le tableau de bord...`, 'success');

    // Redirection fluide
    setTimeout(() => {
      window.location.href = 'index.html';
    }, 700);
  }

  // Soumission du formulaire
  if (loginForm) {
    loginForm.addEventListener('submit', event => {
      event.preventDefault();
      hideAlert();

      const email = emailInput.value.trim().toLowerCase();
      const password = passwordInput.value.trim();

      if (!email || !password) {
        showAlert('Veuillez remplir tous les champs.');
        return;
      }

      // Vérification des comptes démo ou acceptation générique
      let matchedAccount = null;
      if (email === DEMO_ACCOUNTS.admin.email && (password === DEMO_ACCOUNTS.admin.password || password === 'admin123')) {
        matchedAccount = DEMO_ACCOUNTS.admin;
      } else if (email === DEMO_ACCOUNTS.coach.email && (password === DEMO_ACCOUNTS.coach.password || password === 'coach123')) {
        matchedAccount = DEMO_ACCOUNTS.coach;
      } else if (password.length >= 4) {
        // Accepte tout compte de test avec au moins 4 caractères
        const namePart = email.split('@')[0].replace(/[._-]/g, ' ');
        const formattedName = namePart.charAt(0).toUpperCase() + namePart.slice(1);
        matchedAccount = {
          email: email,
          name: formattedName || 'Utilisateur GymRat',
          role: 'Gestionnaire',
          initials: formattedName.slice(0, 2).toUpperCase() || 'GR',
          tone: 'blue'
        };
      }

      if (matchedAccount) {
        executeLogin(matchedAccount);
      } else {
        emailInput.classList.add('has-error');
        passwordInput.classList.add('has-error');
        showAlert('Adresse email ou mot de passe incorrect.');
        setTimeout(() => {
          emailInput.classList.remove('has-error');
          passwordInput.classList.remove('has-error');
        }, 3000);
      }
    });
  }

  // Modal Mot de passe oublié
  if (openForgotBtn && forgotModal) {
    openForgotBtn.addEventListener('click', e => {
      e.preventDefault();
      hideAlert();
      forgotModal.hidden = false;
      if (forgotEmailInput) {
        forgotEmailInput.value = emailInput.value || '';
        forgotEmailInput.focus();
      }
    });
  }

  function closeForgot() {
    if (forgotModal) forgotModal.hidden = true;
  }

  if (closeForgotBtn) closeForgotBtn.addEventListener('click', closeForgot);
  if (cancelForgotBtn) cancelForgotBtn.addEventListener('click', closeForgot);
  if (forgotModal) {
    forgotModal.addEventListener('click', e => {
      if (e.target === forgotModal) closeForgot();
    });
  }

  if (forgotForm) {
    forgotForm.addEventListener('submit', e => {
      e.preventDefault();
      const resetEmail = forgotEmailInput.value.trim();
      closeForgot();
      showToast(`Un email de réinitialisation a été envoyé à ${resetEmail}`);
    });
  }

  // Message si déconnexion récente
  if (window.location.search.includes('logout=true')) {
    showAlert('Vous avez été déconnecté avec succès.', 'success');
  }
})();
