import React from 'react';
import type { Payment } from '../../types';

interface ReceiptModalProps {
  payment: Payment | null;
  onClose: () => void;
}

export const ReceiptModal: React.FC<ReceiptModalProps> = ({ payment, onClose }) => {
  if (!payment) return null;

  const amountNum =
    payment.amountNum ||
    Number(
      String(payment.amount || '')
        .replace(/[^\d,.-]/g, '')
        .replace(',', '.')
    ) ||
    150;

  const ht = (amountNum / 1.19).toFixed(2);
  const tva = (amountNum - Number(ht)).toFixed(2);

  const handlePrint = () => {
    window.print();
  };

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
        <p className="eyebrow">Justificatif de Paiement</p>
        <h2>Reçu d'encaissement fiscal</h2>

        <div className="receipt-sheet" id="receiptPrintArea">
          <div className="receipt-header">
            <div className="receipt-logo">
              Gym<span>Rat</span> CRM
            </div>
            <p>
              <strong>GymRat Fitness Club La Marsa</strong>
            </p>
            <p>Avenue Habib Bourguiba, La Marsa 2070, Tunis</p>
            <p>Tél : +216 71 774 000 · MF : 1489201/M/A/000</p>
          </div>

          <div className="receipt-meta-grid">
            <div>
              <small>N° REÇU / FACTURE :</small>
              <strong>{payment.ref}</strong>
            </div>
            <div>
              <small>DATE & HEURE :</small>
              <span>{payment.date}</span>
            </div>
            <div>
              <small>CLIENT :</small>
              <strong>{payment.name}</strong>
            </div>
            <div>
              <small>MODE DE RÈGLEMENT :</small>
              <span>{payment.method}</span>
            </div>
          </div>

          <table className="receipt-items-table">
            <thead>
              <tr>
                <th style={{ textAlign: 'left' }}>Désignation</th>
                <th style={{ textAlign: 'center' }}>Qté</th>
                <th style={{ textAlign: 'right' }}>Total TTC</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <strong>{payment.plan || 'Abonnement Salle de Sport'}</strong>
                  <small style={{ display: 'block', color: '#64748b', fontSize: '10px' }}>
                    Accès aux équipements et vestiaires
                  </small>
                </td>
                <td style={{ textAlign: 'center' }}>1</td>
                <td style={{ textAlign: 'right', fontWeight: 700 }}>
                  {amountNum} TND
                </td>
              </tr>
            </tbody>
          </table>

          <div className="receipt-totals">
            <div className="receipt-totals-row">
              <span>Total Hors Taxe (HT) :</span>
              <span>{ht} TND</span>
            </div>
            <div className="receipt-totals-row">
              <span>TVA (19%) :</span>
              <span>{tva} TND</span>
            </div>
            <div className="receipt-totals-row grand-total">
              <span>NET À PAYER :</span>
              <span>{amountNum} TND</span>
            </div>
          </div>

          <div className="receipt-footer">
            <div className="receipt-barcode">||| | || ||||| | ||| |||| |</div>
            <p>Reçu délivré avec succès · Merci de votre fidélité à GymRat !</p>
          </div>
        </div>

        <div className="form-actions" style={{ marginTop: '20px', justifyContent: 'center' }}>
          <button type="button" className="secondary-button" onClick={onClose}>
            Fermer
          </button>
          <button type="button" className="primary-button" onClick={handlePrint}>
            🖨️ Imprimer / Télécharger PDF
          </button>
        </div>
      </section>
    </div>
  );
};
