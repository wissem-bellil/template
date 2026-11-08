import React, { useState, useMemo } from 'react';
import type { Payment } from '../types';
import { getInitials, exportCSVData } from '../utils/formatters';

interface PaymentsProps {
  payments: Payment[];
  onOpenAddPayment: () => void;
  onEditPayment: (payment: Payment) => void;
  onDeletePayment: (payment: Payment) => void;
  onPrintReceipt: (payment: Payment) => void;
  onMarkPaid: (payment: Payment) => void;
  onRemindPayment: (payment: Payment) => void;
  onNotify: (msg: string) => void;
}

export const Payments: React.FC<PaymentsProps> = ({
  payments,
  onOpenAddPayment,
  onEditPayment,
  onDeletePayment,
  onPrintReceipt,
  onMarkPaid,
  onRemindPayment,
  onNotify
}) => {
  const [filter, setFilter] = useState<'all' | 'paid' | 'pending' | 'late'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleLimit, setVisibleLimit] = useState(20);

  function paymentAmount(p: Payment): number {
    if (Number.isFinite(p.amountNum)) return Number(p.amountNum);
    return (
      Number(
        String(p.amount || '')
          .replace(/[^\d,.-]/g, '')
          .replace(',', '.')
      ) || 0
    );
  }

  function paymentState(p: Payment): 'paid' | 'pending' | 'late' {
    const s = String(p.status || '').toLowerCase();
    if (s === 'paid' || s === 'payé' || s === 'paye') return 'paid';
    if (s === 'pending' || s.includes('attente')) return 'pending';
    return 'late';
  }

  function paymentMethodLabel(method?: string): string {
    const val = String(method || '');
    if (/carte/i.test(val)) return 'Carte';
    if (/virement/i.test(val)) return 'Virement';
    if (/esp[eè]ces/i.test(val)) return 'Espèces';
    return val.split(/[·(]/)[0].trim() || 'Autre';
  }

  const paid = payments.filter(p => paymentState(p) === 'paid');
  const pending = payments.filter(p => paymentState(p) === 'pending');
  const late = payments.filter(p => paymentState(p) === 'late');

  const monthSum = (items: Payment[]) =>
    items.reduce((sum, p) => sum + paymentAmount(p), 0);

  const collected = monthSum(paid);
  const totalExpected = monthSum(payments);
  const recoveryRate = totalExpected
    ? Math.round((collected / totalExpected) * 100)
    : 0;

  const paymentCounts = {
    all: payments.length,
    paid: paid.length,
    pending: pending.length,
    late: late.length
  };

  const filteredPayments = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return payments.filter(p => {
      const state = paymentState(p);
      const matchesFilter = filter === 'all' || filter === state;
      const matchesQuery =
        !q ||
        `${p.ref || ''} ${p.name || ''} ${p.plan || ''} ${p.method || ''}`
          .toLowerCase()
          .includes(q);
      return matchesFilter && matchesQuery;
    });
  }, [payments, filter, searchQuery]);

  const displayedPayments = filteredPayments.slice(0, visibleLimit);
  const displayedTotal = displayedPayments.reduce(
    (sum, p) => sum + paymentAmount(p),
    0
  );

  const methods = useMemo(() => {
    const uniqueMethods = [
      ...new Set(paid.map(p => paymentMethodLabel(p.method)))
    ];
    return uniqueMethods
      .map(m => ({
        method: m,
        amount: paid
          .filter(p => paymentMethodLabel(p.method) === m)
          .reduce((sum, p) => sum + paymentAmount(p), 0)
      }))
      .sort((a, b) => b.amount - a.amount);
  }, [paid]);

  const maxMethodAmount = Math.max(1, ...methods.map(i => i.amount));

  const historical: [string, number][] = [
    ['Mai', 14200],
    ['Juin', 15100],
    ['Juillet', 13800],
    ['Août', 16400],
    ['Sept.', 16300],
    ['Oct.', collected]
  ];
  const maxHistorical = Math.max(1, ...historical.map(([, amt]) => amt));

  const handleExport = () => {
    const filename = `gymrat-payments-${new Date().toISOString().slice(0, 10)}.csv`;
    const rows: (string | number)[][] = [
      ['Reference', 'Adherent', 'Montant', 'Methode', 'Date', 'Statut'],
      ...payments.map(p => [
        p.ref,
        p.name,
        p.amount,
        p.method,
        p.date,
        p.status
      ])
    ];
    exportCSVData(filename, rows);
    onNotify(`Export CSV paiements généré : ${filename}`);
  };

  return (
    <section className="payments-view">
      <header className="payments-page-header">
        <div>
          <h1>Paiements</h1>
          <p>Suivez les encaissements, les échéances et les retards du mois.</p>
        </div>
        <div className="payments-header-actions">
          <button
            type="button"
            className="payments-export"
            onClick={handleExport}
          >
            Exporter CSV
          </button>
          <button
            type="button"
            className="payments-primary"
            onClick={onOpenAddPayment}
          >
            Enregistrer un paiement
          </button>
        </div>
      </header>

      <section className="payment-metrics" aria-label="Indicateurs financiers">
        <article>
          <span>Encaissé ce mois</span>
          <strong>{collected.toLocaleString('fr-FR')} DT</strong>
          <small className="positive">+16.8% par rapport au mois précédent</small>
        </article>
        <article>
          <span>En attente</span>
          <strong>{monthSum(pending).toLocaleString('fr-FR')} DT</strong>
          <small>
            {pending.length} paiement{pending.length === 1 ? '' : 's'} à venir
          </small>
        </article>
        <article>
          <span>En retard</span>
          <strong className="late-value">
            {monthSum(late).toLocaleString('fr-FR')} DT
          </strong>
          <small>
            {late.length} paiement{late.length === 1 ? '' : 's'} à relancer
          </small>
        </article>
        <article>
          <span>Taux de recouvrement</span>
          <strong>{recoveryRate}%</strong>
          <small>
            {monthSum(paid).toLocaleString('fr-FR')} DT encaissés sur{' '}
            {totalExpected.toLocaleString('fr-FR')} DT attendus
          </small>
        </article>
      </section>

      <section className="payment-charts">
        <article className="finance-card finance-chart-card">
          <header>
            <h2>Encaissements des 6 derniers mois (DT)</h2>
          </header>
          <div
            className="finance-chart"
            role="img"
            aria-label="Histogramme des encaissements"
          >
            {historical.map(([m, amt], idx) => (
              <div className="finance-chart-column" key={m}>
                <strong>
                  {(amt / 1000).toLocaleString('fr-FR', { maximumFractionDigits: 1 })}
                  k
                </strong>
                <div
                  className={`finance-chart-bar ${
                    idx === historical.length - 1 ? 'current' : ''
                  }`}
                  style={{
                    height: `${Math.max(5, (amt / maxHistorical) * 100)}%`
                  }}
                ></div>
                <span>{m}</span>
              </div>
            ))}
          </div>
        </article>

        <article className="finance-card">
          <header>
            <h2>Répartition par mode de paiement</h2>
          </header>
          <div className="payment-method-list">
            {methods.length ? (
              methods.map(item => (
                <div className="payment-method-row" key={item.method}>
                  <div>
                    <span>{item.method}</span>
                    <strong>
                      {item.amount.toLocaleString('fr-FR')} DT{' '}
                      <small>
                        {collected
                          ? Math.round((item.amount / collected) * 100)
                          : 0}
                        %
                      </small>
                    </strong>
                  </div>
                  <div className="payment-method-track">
                    <span
                      style={{
                        width: `${(item.amount / maxMethodAmount) * 100}%`
                      }}
                    ></span>
                  </div>
                </div>
              ))
            ) : (
              <p className="payment-no-data">Aucun encaissement pour le moment.</p>
            )}
          </div>
        </article>
      </section>

      <section className="payment-table-card">
        <div className="payment-table-toolbar">
          <div className="payment-tabs" role="group">
            {[
              ['all', 'Tous'],
              ['paid', 'Payés'],
              ['pending', 'En attente'],
              ['late', 'En retard']
            ].map(([key, label]) => (
              <button
                key={key}
                type="button"
                className={filter === key ? 'active' : ''}
                onClick={() => {
                  setFilter(key as any);
                  setVisibleLimit(20);
                }}
              >
                {label}
                <span>{paymentCounts[key as keyof typeof paymentCounts]}</span>
              </button>
            ))}
          </div>
          <label className="payment-search">
            <input
              id="paymentSearch"
              type="search"
              value={searchQuery}
              onChange={e => {
                setSearchQuery(e.target.value);
                setVisibleLimit(20);
              }}
              placeholder="Rechercher un adhérent ou une référence"
            />
          </label>
        </div>

        <div className="payment-table-scroll">
          <table className="payment-table">
            <thead>
              <tr>
                <th>Référence</th>
                <th>Adhérent</th>
                <th>Échéance</th>
                <th>Mode de paiement</th>
                <th className="numeric-heading">Montant</th>
                <th>Statut</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody id="paymentRows">
              {displayedPayments.map(payment => {
                const state = paymentState(payment);
                const statusLabel =
                  state === 'paid'
                    ? 'Payé'
                    : state === 'pending'
                    ? 'En attente'
                    : 'En retard';

                return (
                  <tr key={payment.ref}>
                    <td>
                      <span className="payment-reference">{payment.ref || '—'}</span>
                    </td>
                    <td>
                      <div className="payment-member">
                        <span className="payment-member-avatar">
                          {getInitials(payment.name)}
                        </span>
                        <div>
                          <strong>{payment.name}</strong>
                          <small>{payment.plan || 'Abonnement'}</small>
                        </div>
                      </div>
                    </td>
                    <td>{payment.dueDate || payment.date || '—'}</td>
                    <td>{paymentMethodLabel(payment.method)}</td>
                    <td className="payment-amount">
                      {paymentAmount(payment).toLocaleString('fr-FR')} <span>DT</span>
                    </td>
                    <td>
                      <span className={`payment-status status-${state}`}>
                        {statusLabel}
                      </span>
                    </td>
                    <td>
                      <div className="payment-row-actions">
                        {state === 'paid' ? (
                          <button
                            className="payment-row-action"
                            onClick={() => onPrintReceipt(payment)}
                          >
                            Reçu PDF 📄
                          </button>
                        ) : (
                          <>
                            {state === 'late' && (
                              <button
                                className="payment-row-action reminder"
                                onClick={() => onRemindPayment(payment)}
                              >
                                Relancer
                              </button>
                            )}
                            <button
                              className="payment-row-action mark-paid"
                              onClick={() => onMarkPaid(payment)}
                            >
                              Marquer payé
                            </button>
                          </>
                        )}
                        <button
                          type="button"
                          className="payment-row-action"
                          onClick={() => onEditPayment(payment)}
                          disabled={!payment.id}
                        >
                          Modifier
                        </button>
                        <button
                          type="button"
                          className="payment-row-action"
                          onClick={() => onDeletePayment(payment)}
                          disabled={!payment.id}
                          style={{ color: 'var(--red)' }}
                        >
                          Supprimer
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}

              {displayedPayments.length === 0 && (
                <tr>
                  <td colSpan={7} className="payment-empty">
                    Aucun paiement ne correspond à votre recherche.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <footer className="payment-table-footer">
          <span id="paymentFooterCount">
            {displayedPayments.length} sur {filteredPayments.length} paiements
            affichés
          </span>
          <strong id="paymentFooterTotal">
            Total affiché : {displayedTotal.toLocaleString('fr-FR')} DT
          </strong>
          {filteredPayments.length > visibleLimit && (
            <button
              type="button"
              id="paymentLoadMore"
              onClick={() => setVisibleLimit(prev => prev + 20)}
            >
              Charger plus
            </button>
          )}
        </footer>
      </section>
    </section>
  );
};
