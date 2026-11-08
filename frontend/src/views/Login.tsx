import React, { useState } from 'react';
import type { User } from '../types';

interface LoginProps {
  onLoginSuccess: (user: User) => void;
  onGuestAccess: () => void;
}

const DEMO_ACCOUNTS: Record<string, User & { password: string }> = {
  admin: {
    email: 'admin@gymrat.com',
    password: 'admin',
    name: 'Wissem Bellil',
    role: 'Administrator',
    initials: 'WB',
    tone: 'metallic'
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

export const Login: React.FC<LoginProps> = ({ onLoginSuccess, onGuestAccess }) => {
  const [email, setEmail] = useState(() => localStorage.getItem('gymrat_remembered_email') || 'admin@gymrat.com');
  const [password, setPassword] = useState('admin');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [alert, setAlert] = useState<{ message: string; type: 'error' | 'success' } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isForgotOpen, setIsForgotOpen] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [toastMessage, setToastMessage] = useState('');

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAlert(null);

    const cleanEmail = email.trim().toLowerCase();
    const cleanPass = password.trim();

    if (!cleanEmail || !cleanPass) {
      setAlert({ message: 'Veuillez remplir tous les champs.', type: 'error' });
      return;
    }

    let matchedUser: User | null = null;

    if (
      cleanEmail === DEMO_ACCOUNTS.admin.email &&
      (cleanPass === DEMO_ACCOUNTS.admin.password || cleanPass === 'admin123')
    ) {
      matchedUser = DEMO_ACCOUNTS.admin;
    } else if (
      cleanEmail === DEMO_ACCOUNTS.coach.email &&
      (cleanPass === DEMO_ACCOUNTS.coach.password || cleanPass === 'coach123')
    ) {
      matchedUser = DEMO_ACCOUNTS.coach;
    } else if (cleanPass.length >= 4) {
      const namePart = cleanEmail.split('@')[0].replace(/[._-]/g, ' ');
      const formatted = namePart.charAt(0).toUpperCase() + namePart.slice(1);
      matchedUser = {
        email: cleanEmail,
        name: formatted || 'Utilisateur GymRat',
        role: 'Gestionnaire',
        initials: formatted.slice(0, 2).toUpperCase() || 'GR',
        tone: 'blue'
      };
    }

    if (matchedUser) {
      setIsSubmitting(true);
      if (rememberMe) {
        localStorage.setItem('gymrat_remembered_email', cleanEmail);
      } else {
        localStorage.removeItem('gymrat_remembered_email');
      }

      setAlert({
        message: 'Connexion réussie ! Redirection vers le tableau de bord...',
        type: 'success'
      });

      setTimeout(() => {
        onLoginSuccess(matchedUser!);
      }, 600);
    } else {
      setAlert({
        message: 'Adresse email ou mot de passe incorrect.',
        type: 'error'
      });
    }
  };

  const handleForgotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsForgotOpen(false);
    triggerToast(`Un email de réinitialisation a été envoyé à ${forgotEmail || email}`);
  };

  return (
    <div className="login-page">
      <div className="login-wrapper">
        {/* Panneau Gauche : Formulaire */}
        <div className="login-form-container">
          <div>
            <div className="login-header">
              <div className="brand">
                <span className="brand-mark">G</span>
                <span>
                  Gym<span className="accent-text">Rat</span>
                </span>
              </div>
              <h1 className="login-title">Espace Connexion</h1>
              <p className="login-subtitle">
                Accédez à votre tableau de bord de gestion pour piloter votre club de fitness.
              </p>
            </div>

            {alert && (
              <div
                className={`login-alert show alert-${alert.type}`}
                role="alert"
                style={{ marginBottom: '16px' }}
              >
                <span className="alert-icon">{alert.type === 'error' ? '⚠️' : '✓'}</span>
                <span>{alert.message}</span>
              </div>
            )}

            <form className="login-form" onSubmit={handleSubmit} noValidate>
              <div className="form-group">
                <label className="form-label" htmlFor="email">
                  Adresse Email ou Identifiant
                </label>
                <div className="input-wrapper">
                  <span className="input-icon-left" aria-hidden="true">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                      <polyline points="22,6 12,13 2,6"></polyline>
                    </svg>
                  </span>
                  <input
                    type="email"
                    id="email"
                    className="login-input"
                    placeholder="ex. admin@gymrat.com"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <div className="form-label-row">
                  <label className="form-label" htmlFor="password">
                    Mot de passe
                  </label>
                  <a
                    href="#"
                    className="forgot-link"
                    onClick={e => {
                      e.preventDefault();
                      setForgotEmail(email);
                      setIsForgotOpen(true);
                    }}
                  >
                    Mot de passe oublié ?
                  </a>
                </div>
                <div className="input-wrapper">
                  <span className="input-icon-left" aria-hidden="true">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                      <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                    </svg>
                  </span>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="password"
                    className="login-input"
                    placeholder="Entrez votre mot de passe"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    required
                  />
                  <button
                    type="button"
                    className="toggle-password"
                    aria-label={showPassword ? 'Masquer' : 'Afficher'}
                    onClick={() => setShowPassword(p => !p)}
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                      <circle cx="12" cy="12" r="3"></circle>
                    </svg>
                  </button>
                </div>
              </div>

              <div className="form-options">
                <label className="checkbox-label" htmlFor="rememberMe">
                  <input
                    type="checkbox"
                    id="rememberMe"
                    checked={rememberMe}
                    onChange={e => setRememberMe(e.target.checked)}
                  />
                  <span>Se souvenir de moi</span>
                </label>
              </div>

              <button
                type="submit"
                className="primary-button btn-submit"
                disabled={isSubmitting}
              >
                <span>{isSubmitting ? 'Connexion en cours...' : 'Se connecter'}</span>
              </button>
            </form>

            <button
              type="button"
              className="guest-access-link"
              onClick={onGuestAccess}
              style={{
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
                textAlign: 'left',
                padding: '12px 0'
              }}
            >
              Continuer en invité (accéder directement au CRM) →
            </button>
          </div>

          <div className="login-footer">
            GymRat CRM · Plateforme Fitness · Tunis, Tunisie
          </div>
        </div>

        {/* Panneau Droit : Vitrine */}
        <div className="login-showcase">
          <div>
            <div className="showcase-badge">
              <span className="badge-dot"></span>
              <span>Plateforme CRM Pro</span>
            </div>

            <div className="showcase-content">
              <h2 className="showcase-title">
                Gérez vos membres, coachs et abonnements avec efficacité.
              </h2>
              <p className="showcase-desc">
                Une interface intuitive conçue pour la performance et le suivi quotidien de votre club de fitness.
              </p>

              <div className="showcase-features">
                <div className="feature-item">
                  <div className="feature-icon">📈</div>
                  <div className="feature-text">
                    <strong>Tableau de bord & indicateurs temps réel</strong>
                    <small>Suivi des revenus mensuels, présences et croissance.</small>
                  </div>
                </div>

                <div className="feature-item">
                  <div className="feature-icon">👥</div>
                  <div className="feature-text">
                    <strong>Gestion intégrale des adhérents</strong>
                    <small>Fiches 360°, relances WhatsApp en 1 clic et statuts.</small>
                  </div>
                </div>

                <div className="feature-item">
                  <div className="feature-icon">💳</div>
                  <div className="feature-text">
                    <strong>Paiements & abonnements en TND</strong>
                    <small>Historique des encaissements par carte, virement ou espèces.</small>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="showcase-footer-card">
            <div className="status-live">
              <span className="live-indicator"></span>
              <span>Système opérationnel</span>
            </div>
            <span className="metric-pill">1,248 membres actifs</span>
          </div>
        </div>
      </div>

      {/* Modal Mot de passe oublié */}
      {isForgotOpen && (
        <div className="modal-backdrop" onClick={() => setIsForgotOpen(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <button
              className="modal-close"
              onClick={() => setIsForgotOpen(false)}
              aria-label="Fermer"
            >
              ×
            </button>
            <p className="eyebrow">Récupération de compte</p>
            <h2>Mot de passe oublié</h2>
            <p
              style={{
                color: 'var(--muted)',
                fontSize: '12.5px',
                margin: '-12px 0 18px',
                lineHeight: 1.5
              }}
            >
              Saisissez l'adresse email associée à votre compte GymRat CRM. Nous vous enverrons les instructions pour réinitialiser votre accès.
            </p>
            <form className="record-form" onSubmit={handleForgotSubmit}>
              <div className="field">
                <label htmlFor="forgotEmail">Adresse Email</label>
                <input
                  type="email"
                  id="forgotEmail"
                  required
                  placeholder="nom@gymrat.com"
                  value={forgotEmail}
                  onChange={e => setForgotEmail(e.target.value)}
                />
              </div>
              <div className="modal-form-actions">
                <button
                  type="button"
                  className="secondary-button"
                  onClick={() => setIsForgotOpen(false)}
                >
                  Annuler
                </button>
                <button type="submit" className="primary-button">
                  Envoyer le lien
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {toastMessage && <div className="toast show">{toastMessage}</div>}
    </div>
  );
};
