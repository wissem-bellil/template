import React, { useState } from 'react';
import type { Booking } from '../types';
import { getInitials, exportCSVData } from '../utils/formatters';

interface BookingsProps {
  bookings: Booking[];
  onOpenAddBooking: () => void;
  onEditBooking: (index: number, booking: Booking) => void;
  onConfirmBooking: (index: number) => void;
  onCancelBooking: (index: number) => void;
  onNotify: (msg: string) => void;
}

export const Bookings: React.FC<BookingsProps> = ({
  bookings,
  onOpenAddBooking,
  onEditBooking,
  onConfirmBooking,
  onCancelBooking,
  onNotify
}) => {
  const [viewMode, setViewMode] = useState<'agenda' | 'statuses' | 'dashboard'>('agenda');
  const [searchQuery, setSearchQuery] = useState('');

  const bookingColorPalette = [
    '#F2762E',
    '#2F5BFF',
    '#E0457B',
    '#17A589',
    '#7A4DFF',
    '#D99A00'
  ];

  function getBookingColor(session?: string): string {
    let hash = 0;
    for (const char of String(session || 'Cours')) {
      hash = (hash * 31 + char.charCodeAt(0)) | 0;
    }
    return bookingColorPalette[Math.abs(hash) % bookingColorPalette.length];
  }

  function getBookingStatus(status?: string): 'confirmed' | 'pending' | 'cancelled' {
    const s = String(status || '').toLowerCase();
    if (s.includes('cancel') || s.includes('annul')) return 'cancelled';
    if (s.includes('pending') || s.includes('attente')) return 'pending';
    return 'confirmed';
  }

  function getBookingStatusLabel(status?: string): string {
    const s = getBookingStatus(status);
    return s === 'cancelled' ? 'Annulée' : s === 'pending' ? 'En attente' : 'Confirmée';
  }

  function getBookingDay(time?: string): string {
    const days = [
      'Lundi',
      'Mardi',
      'Mercredi',
      'Jeudi',
      'Vendredi',
      'Samedi',
      'Dimanche'
    ];
    const found = days.find(d =>
      String(time || '').toLowerCase().includes(d.toLowerCase())
    );
    return found || 'À planifier';
  }

  const filteredBookings = bookings.map((b, index) => ({ booking: b, index })).filter(
    ({ booking }) => {
      const q = searchQuery.toLowerCase().trim();
      return (
        !q ||
        `${booking.name} ${booking.session} ${booking.time} ${booking.room || ''} ${
          booking.status
        }`
          .toLowerCase()
          .includes(q)
      );
    }
  );

  const confirmed = bookings.filter(b => getBookingStatus(b.status) === 'confirmed').length;
  const pending = bookings.filter(b => getBookingStatus(b.status) === 'pending').length;
  const cancelled = bookings.filter(b => getBookingStatus(b.status) === 'cancelled').length;
  const uniqueSessions = new Set(
    bookings.filter(b => getBookingStatus(b.status) !== 'cancelled').map(b => b.session)
  ).size;

  const handleExport = () => {
    const filename = `gymrat-bookings-${new Date().toISOString().slice(0, 10)}.csv`;
    const rows: (string | number)[][] = [
      ['Adherent', 'Seance', 'Horaire', 'Salle', 'Statut'],
      ...bookings.map(b => [b.name, b.session, b.time, b.room || '', b.status])
    ];
    exportCSVData(filename, rows);
    onNotify(`Export CSV réservations généré : ${filename}`);
  };

  const renderCard = (booking: Booking, index: number) => {
    const status = getBookingStatus(booking.status);
    const color = getBookingColor(booking.session);
    const sameSession = bookings.filter(
      b => b.session === booking.session && getBookingStatus(b.status) !== 'cancelled'
    );

    return (
      <article
        key={index}
        className={`booking-card booking-status-${status}`}
        style={{ '--booking-color': color } as React.CSSProperties}
      >
        <div className="booking-card-heading">
          <span className="booking-person-avatar">{getInitials(booking.name)}</span>
          <div className="booking-card-copy">
            <h3>{booking.name}</h3>
            <span>{booking.session}</span>
          </div>
          <span className={`booking-status-pill booking-pill-${status}`}>
            {getBookingStatusLabel(booking.status)}
          </span>
        </div>
        <div className="booking-card-meta">
          <span>{booking.time || 'Horaire à définir'}</span>
          <span>{booking.room || 'Salle Principale'}</span>
        </div>

        <div
          className="booking-avatar-stack"
          aria-label={`${sameSession.length} participants`}
        >
          {sameSession.slice(0, 4).map((p, idx) => (
            <span
              key={idx}
              className="booking-avatar"
              style={{
                background:
                  bookingColorPalette[
                    (bookingColorPalette.indexOf(color) + idx) %
                      bookingColorPalette.length
                  ]
              }}
              title={p.name}
            >
              {getInitials(p.name)}
            </span>
          ))}
          {sameSession.length > 4 && (
            <span className="booking-avatar booking-avatar-more">
              +{sameSession.length - 4}
            </span>
          )}
        </div>

        <div className="booking-card-actions">
          {status === 'cancelled' ? (
            <button type="button" onClick={() => onConfirmBooking(index)}>
              Réactiver
            </button>
          ) : (
            <>
              {status === 'pending' && (
                <button type="button" onClick={() => onConfirmBooking(index)}>
                  Confirmer
                </button>
              )}
              <button type="button" onClick={() => onEditBooking(index, booking)}>
                Modifier
              </button>
              <button
                type="button"
                className="booking-cancel-action"
                onClick={() => onCancelBooking(index)}
              >
                Annuler
              </button>
            </>
          )}
        </div>
      </article>
    );
  };

  return (
    <section className="bookings-view">
      <header className="bookings-page-header">
        <div>
          <h1>Réservations</h1>
          <p>Organisez les inscriptions et suivez les places de vos cours.</p>
        </div>
        <div className="booking-header-actions">
          <button className="booking-export-button" onClick={handleExport}>
            ↓ Exporter CSV
          </button>
          <button className="booking-add-button" onClick={onOpenAddBooking}>
            + Nouvelle réservation
          </button>
        </div>
      </header>

      <div className="bookings-toolbar">
        <label className="booking-search">
          <span aria-hidden="true">⌕</span>
          <input
            id="bookingFilterInput"
            type="search"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Rechercher une réservation…"
          />
        </label>
        <div className="booking-view-switch" role="group">
          {(
            [
              ['agenda', 'Agenda'],
              ['statuses', 'Statuts'],
              ['dashboard', 'Tableau de bord']
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              className={viewMode === key ? 'selected' : ''}
              onClick={() => setViewMode(key)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <p className="booking-result-count">
        {filteredBookings.length} réservation
        {filteredBookings.length > 1 ? 's' : ''}
      </p>

      <div id="bookingViewContent">
        {viewMode === 'agenda' && (
          <div className="booking-agenda-grid">
            {[
              'Lundi',
              'Mardi',
              'Mercredi',
              'Jeudi',
              'Vendredi',
              'Samedi',
              'Dimanche',
              'À planifier'
            ].map(day => {
              const dayItems = filteredBookings.filter(
                ({ booking }) => getBookingDay(booking.time) === day
              );
              return (
                <section className="booking-agenda-day" key={day}>
                  <header>
                    <h2>{day}</h2>
                    <span>{dayItems.length}</span>
                  </header>
                  <div className="booking-agenda-items">
                    {dayItems.length ? (
                      dayItems.map(({ booking, index }) => renderCard(booking, index))
                    ) : (
                      <p className="booking-view-empty">Aucune réservation</p>
                    )}
                  </div>
                </section>
              );
            })}
          </div>
        )}

        {viewMode === 'statuses' && (
          <div className="booking-status-groups">
            {(
              [
                ['confirmed', 'Confirmées'],
                ['pending', 'En attente'],
                ['cancelled', 'Annulées']
              ] as const
            ).map(([status, title]) => {
              const items = filteredBookings.filter(
                ({ booking }) => getBookingStatus(booking.status) === status
              );
              return (
                <section className="booking-status-group" key={status}>
                  <header>
                    <h2>{title}</h2>
                    <span>{items.length}</span>
                  </header>
                  <div className="booking-status-list">
                    {items.length ? (
                      items.map(({ booking, index }) => renderCard(booking, index))
                    ) : (
                      <p className="booking-view-empty">Aucune réservation</p>
                    )}
                  </div>
                </section>
              );
            })}
          </div>
        )}

        {viewMode === 'dashboard' && (
          <div className="booking-dashboard">
            <section className="booking-dashboard-metrics">
              <article>
                <strong>{bookings.length}</strong>
                <span>Réservations au total</span>
              </article>
              <article>
                <strong>{confirmed}</strong>
                <span>Confirmées</span>
              </article>
              <article>
                <strong>{pending}</strong>
                <span>En attente</span>
              </article>
              <article>
                <strong>{uniqueSessions}</strong>
                <span>Cours réservés</span>
              </article>
            </section>
            <section className="booking-overview-panel">
              <header>
                <div>
                  <h2>Activité des réservations</h2>
                  <p>Vue d’ensemble des statuts et des prochains cours.</p>
                </div>
                <span className="booking-cancelled-total">
                  {cancelled} annulée{cancelled === 1 ? '' : 's'}
                </span>
              </header>
              <div className="booking-status-bars">
                {[
                  ['Confirmées', confirmed, '#17A589'],
                  ['En attente', pending, '#D99A00'],
                  ['Annulées', cancelled, '#E0457B']
                ].map(([label, count, color]) => (
                  <div className="booking-status-bar-row" key={String(label)}>
                    <span>{label}</span>
                    <div>
                      <i
                        style={
                          {
                            width: `${
                              bookings.length
                                ? Math.round((Number(count) / bookings.length) * 100)
                                : 0
                            }%`,
                            '--bar-color': color
                          } as React.CSSProperties
                        }
                      ></i>
                    </div>
                    <strong>{count}</strong>
                  </div>
                ))}
              </div>
              <h3 style={{ marginTop: '24px', marginBottom: '12px' }}>
                Réservations récentes
              </h3>
              <div className="booking-recent-list">
                {filteredBookings.slice(0, 6).map(({ booking, index }) =>
                  renderCard(booking, index)
                )}
              </div>
            </section>
          </div>
        )}
      </div>
    </section>
  );
};
