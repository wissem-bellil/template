import React from 'react';
import type { Member } from '../../types';

interface MemberDetailModalProps {
  member: Member | null;
  onClose: () => void;
}

export const MemberDetailModal: React.FC<MemberDetailModalProps> = ({
  member,
  onClose
}) => {
  if (!member) return null;

  const cleanPhone = (member.phone || '').replace(/[^0-9]/g, '');
  const whatsappMsg = encodeURIComponent(
    `Bonjour ${member.name}, votre salle GymRat vous informe concernant votre abonnement (${member.plan}). Restant à votre disposition !`
  );
  const whatsappUrl = `https://wa.me/${cleanPhone}?text=${whatsappMsg}`;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <section
        className="modal modal-large"
        role="dialog"
        aria-modal="true"
        onClick={e => e.stopPropagation()}
      >
        <button className="modal-close" onClick={onClose} aria-label="Fermer">
          ×
        </button>
        <p className="eyebrow">Santé, Assiduité & Contrat</p>
        <h2>Dossier 360° Adhérent</h2>

        <div className="profile-hero">
          <div className={`profile-avatar-lg ${member.tone || ''}`}>
            {member.initials || 'YB'}
          </div>
          <div className="profile-hero-info">
            <h3 className="profile-hero-title">
              <span>{member.name}</span>
              <span
                className={`status-badge ${
                  member.status === 'Active'
                    ? 'status-active'
                    : member.status === 'Pending'
                    ? 'status-pending'
                    : 'status-expired'
                }`}
              >
                {member.status}
              </span>
            </h3>
            <div className="profile-hero-sub">
              <span>✉ {member.email}</span>
              <span>📞 {member.phone || '+216 -- --- ---'}</span>
              <span
                style={{
                  fontFamily: "'DM Mono', monospace",
                  color: 'var(--lime)'
                }}
              >
                Badge : {member.badgeCode || 'RFID-AUTO'}
              </span>
            </div>
          </div>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="whatsapp-action-btn"
            title="Envoyer un message WhatsApp de relance"
          >
            <span>💬 Relance WhatsApp</span>
          </a>
        </div>

        <div className="profile-kpi-grid">
          <div className="profile-kpi-card">
            <small>Total Séances</small>
            <strong style={{ color: 'var(--lime)' }}>{member.visits || 0}</strong>
          </div>
          <div className="profile-kpi-card">
            <small>Poids Actuel</small>
            <strong>{member.weight || '72 kg'}</strong>
          </div>
          <div className="profile-kpi-card">
            <small>Masse Grasse InBody</small>
            <strong style={{ color: 'var(--orange)' }}>
              {member.bodyFat || '16.0%'}
            </strong>
          </div>
          <div className="profile-kpi-card">
            <small>Certificat Médical</small>
            <strong
              style={{
                color: (member.medicalCert || '').includes('Valide')
                  ? 'var(--lime)'
                  : 'var(--red)',
                fontSize: '13px'
              }}
            >
              {member.medicalCert || 'Valide ✓'}
            </strong>
          </div>
        </div>

        <div className="profile-details-grid">
          <div className="profile-card">
            <h4 className="profile-card-title">
              <span>📋</span> Adhésion & Période
            </h4>
            <div className="profile-info-row">
              <span>Formule actuelle :</span>
              <strong>{member.plan}</strong>
            </div>
            <div className="profile-info-row">
              <span>Date d'inscription :</span>
              <span>{member.joined}</span>
            </div>
            <div className="profile-info-row">
              <span>Date d'expiration :</span>
              <strong style={{ color: 'var(--lime)' }}>
                {member.expiryDate || '12 Jan 2026'}
              </strong>
            </div>
            <div className="profile-info-row">
              <span>Badge / Identifiant :</span>
              <span style={{ fontFamily: "'DM Mono', monospace" }}>
                {member.badgeCode || 'RFID-4829'}
              </span>
            </div>
          </div>

          <div className="profile-card">
            <h4 className="profile-card-title">
              <span>🩺</span> Suivi Médical & Urgences
            </h4>
            <div className="profile-info-row">
              <span>Médecin référent :</span>
              <span>{member.medicalCertDoctor || 'Dr. Ben Salem'}</span>
            </div>
            <div className="profile-info-row">
              <span>Validité certificat :</span>
              <span>{member.medicalCertExpiry || 'Fin 2025'}</span>
            </div>
            <div className="profile-info-row">
              <span>Contact d'urgence :</span>
              <span style={{ fontSize: '11px' }}>
                {member.emergencyContact || 'Proche (+216)'}
              </span>
            </div>
            <div className="profile-info-row">
              <span>Bilan InBody :</span>
              <strong style={{ color: 'var(--lime)' }}>Programme Optimal</strong>
            </div>
          </div>
        </div>

        <div className="form-actions" style={{ marginTop: '16px' }}>
          <button type="button" className="secondary-button" onClick={onClose}>
            Fermer la fiche
          </button>
        </div>
      </section>
    </div>
  );
};
