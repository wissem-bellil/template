import React, { useState } from 'react';
import type { Member, Trainer, GymClass, Booking, Payment, Membership } from '../../types';

// ==========================================
// MEMBER FORM MODAL
// ==========================================
interface MemberModalProps {
  member?: Member | null;
  onClose: () => void;
  onSave: (data: Partial<Member>) => void;
}

export const MemberFormModal: React.FC<MemberModalProps> = ({
  member,
  onClose,
  onSave
}) => {
  const [name, setName] = useState(member?.name || '');
  const [email, setEmail] = useState(member?.email || '');
  const [phone, setPhone] = useState(member?.phone || '');
  const [plan, setPlan] = useState(member?.plan || 'Pro Monthly');
  const [status, setStatus] = useState(member?.status || 'Active');
  const [weight, setWeight] = useState(member?.weight || '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      name,
      email,
      phone,
      plan,
      status,
      weight
    });
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <section
        className="modal"
        role="dialog"
        aria-modal="true"
        onClick={e => e.stopPropagation()}
      >
        <button className="modal-close" onClick={onClose} aria-label="Fermer">
          ×
        </button>
        <p className="eyebrow">Fiche Adhérent</p>
        <h2>{member ? "Modifier l'adhérent" : 'Inscrire un nouvel adhérent'}</h2>

        <form className="record-form" onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="field">
              <label>Nom complet</label>
              <input
                required
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="Ex. Yassine Ben Amor"
              />
            </div>
            <div className="field">
              <label>Adresse Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="nom@mail.tn"
              />
            </div>
            <div className="field">
              <label>Numéro de Téléphone</label>
              <input
                type="tel"
                value={phone}
                onChange={e => setPhone(e.target.value)}
                placeholder="+216 22 000 000"
              />
            </div>
            <div className="field">
              <label>Formule d'abonnement</label>
              <select value={plan} onChange={e => setPlan(e.target.value)}>
                <option>Premium Annual</option>
                <option>Pro Monthly</option>
                <option>Starter Monthly</option>
                <option>VIP All-Access</option>
                <option>Pass Étudiant</option>
              </select>
            </div>
            <div className="field">
              <label>Statut de l'adhésion</label>
              <select value={status} onChange={e => setStatus(e.target.value)}>
                <option value="Active">Actif (Active)</option>
                <option value="Pending">En attente (Pending)</option>
                <option value="Expired">Expiré (Expired)</option>
              </select>
            </div>
            <div className="field">
              <label>Poids actuel (Optionnel)</label>
              <input
                value={weight}
                onChange={e => setWeight(e.target.value)}
                placeholder="Ex. 75 kg"
              />
            </div>
          </div>
          <div className="form-actions">
            <button type="button" className="secondary-button" onClick={onClose}>
              Annuler
            </button>
            <button type="submit" className="primary-button">
              {member ? 'Enregistrer les modifications' : "Enregistrer l'adhérent"}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
};

// ==========================================
// TRAINER FORM MODAL
// ==========================================
interface TrainerModalProps {
  trainer?: Trainer | null;
  onClose: () => void;
  onSave: (data: Partial<Trainer>) => void;
}

export const TrainerFormModal: React.FC<TrainerModalProps> = ({
  trainer,
  onClose,
  onSave
}) => {
  const [name, setName] = useState(trainer?.name || '');
  const [specialty, setSpecialty] = useState(trainer?.specialty || '');
  const [phone, setPhone] = useState(trainer?.phone || '');
  const [availability, setAvailability] = useState(trainer?.availability || '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({ name, specialty, phone, availability });
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <section
        className="modal"
        role="dialog"
        aria-modal="true"
        onClick={e => e.stopPropagation()}
      >
        <button className="modal-close" onClick={onClose} aria-label="Fermer">
          ×
        </button>
        <p className="eyebrow">Équipe Coachs</p>
        <h2>{trainer ? 'Modifier le coach' : 'Ajouter un coach'}</h2>

        <form className="record-form" onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="field">
              <label>Nom du coach</label>
              <input
                required
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="Ex. Karim Haddad"
              />
            </div>
            <div className="field">
              <label>Spécialité sportive</label>
              <input
                required
                value={specialty}
                onChange={e => setSpecialty(e.target.value)}
                placeholder="Ex. CrossFit, Yoga, Boxe..."
              />
            </div>
            <div className="field">
              <label>Téléphone portable</label>
              <input
                value={phone}
                onChange={e => setPhone(e.target.value)}
                placeholder="+216 98 000 000"
              />
            </div>
            <div className="field">
              <label>Créneau de disponibilité</label>
              <input
                value={availability}
                onChange={e => setAvailability(e.target.value)}
                placeholder="Ex. Lun — Ven (14h-21h)"
              />
            </div>
          </div>
          <div className="form-actions">
            <button type="button" className="secondary-button" onClick={onClose}>
              Annuler
            </button>
            <button type="submit" className="primary-button">
              {trainer ? 'Enregistrer les modifications' : 'Ajouter le coach'}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
};

// ==========================================
// CLASS FORM MODAL
// ==========================================
interface ClassModalProps {
  classItem?: GymClass | null;
  onClose: () => void;
  onSave: (data: Partial<GymClass>) => void;
}

export const ClassFormModal: React.FC<ClassModalProps> = ({ classItem, onClose, onSave }) => {
  const [name, setName] = useState(classItem?.name || '');
  const [trainer, setTrainer] = useState(classItem?.trainer || '');
  const [day, setDay] = useState(classItem?.day || 'Lundi');
  const [time, setTime] = useState(classItem?.timeSlot?.split(' - ')[0] || '18:30');
  const [room, setRoom] = useState(classItem?.room || 'Salle Principale');
  const [capacity, setCapacity] = useState(String(
    classItem?.maxCapacity || classItem?.capacity?.split('/')[1]?.trim() || 20
  ));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      name,
      trainer,
      day,
      time: `${day} · ${time}`,
      timeSlot: `${time} - 19:30`,
      room,
      capacity: `0 / ${capacity}`,
      maxCapacity: Number(capacity) || 20,
      registeredCount: 0,
      status: classItem?.status || 'Confirmed',
      color: 'blue'
    });
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <section
        className="modal"
        role="dialog"
        aria-modal="true"
        onClick={e => e.stopPropagation()}
      >
        <button className="modal-close" onClick={onClose} aria-label="Fermer">
          ×
        </button>
        <p className="eyebrow">Planning des Cours</p>
        <h2>{classItem ? 'Modifier le cours' : 'Planifier un cours collectif'}</h2>

        <form className="record-form" onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="field">
              <label>Intitulé du cours</label>
              <input
                required
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="Ex. HIIT Cardio Burn"
              />
            </div>
            <div className="field">
              <label>Coach responsable</label>
              <input
                required
                value={trainer}
                onChange={e => setTrainer(e.target.value)}
                placeholder="Ex. Karim Haddad"
              />
            </div>
            <div className="field">
              <label>Jour de la semaine</label>
              <select value={day} onChange={e => setDay(e.target.value)}>
                <option>Lundi</option>
                <option>Mardi</option>
                <option>Mercredi</option>
                <option>Jeudi</option>
                <option>Vendredi</option>
                <option>Samedi</option>
                <option>Dimanche</option>
              </select>
            </div>
            <div className="field">
              <label>Horaire / Heure</label>
              <input
                required
                value={time}
                onChange={e => setTime(e.target.value)}
                placeholder="Ex. 18:30"
              />
            </div>
            <div className="field">
              <label>Salle / Emplacement</label>
              <input
                value={room}
                onChange={e => setRoom(e.target.value)}
                placeholder="Ex. Studio Cross-Training"
              />
            </div>
            <div className="field">
              <label>Capacité maximale</label>
              <input
                type="number"
                value={capacity}
                onChange={e => setCapacity(e.target.value)}
                placeholder="Ex. 20"
              />
            </div>
          </div>
          <div className="form-actions">
            <button type="button" className="secondary-button" onClick={onClose}>
              Annuler
            </button>
            <button type="submit" className="primary-button">
              {classItem ? 'Enregistrer les modifications' : 'Planifier la séance'}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
};

// ==========================================
// BOOKING FORM MODAL
// ==========================================
interface BookingModalProps {
  booking?: Booking | null;
  classes: GymClass[];
  onClose: () => void;
  onSave: (data: Partial<Booking>) => void;
}

export const BookingFormModal: React.FC<BookingModalProps> = ({
  booking,
  classes,
  onClose,
  onSave
}) => {
  const [name, setName] = useState(booking?.name || '');
  const [session, setSession] = useState(booking?.session || '');
  const [time, setTime] = useState(booking?.time || 'Lundi · 18:30');
  const [room, setRoom] = useState(booking?.room || 'Salle Principale');
  const [status, setStatus] = useState(booking?.status || 'Pending');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({ name, session, time, room, status });
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <section
        className="modal"
        role="dialog"
        aria-modal="true"
        onClick={e => e.stopPropagation()}
      >
        <button className="modal-close" onClick={onClose} aria-label="Fermer">
          ×
        </button>
        <p className="eyebrow">Cours collectifs</p>
        <h2>{booking ? 'Modifier la réservation' : 'Ajouter une réservation'}</h2>

        <form className="record-form" onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="field">
              <label>Nom de l'adhérent</label>
              <input
                required
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="Ex. Meriem Trabelsi"
              />
            </div>
            <div className="field">
              <label>Cours collectif</label>
              <input
                required
                list="bookingSessionsList"
                value={session}
                onChange={e => setSession(e.target.value)}
                placeholder="Ex. HIIT Burn"
              />
              <datalist id="bookingSessionsList">
                {classes.map(c => (
                  <option key={c.id || c.name} value={c.name} />
                ))}
              </datalist>
            </div>
            <div className="field">
              <label>Jour & horaire</label>
              <input
                required
                value={time}
                onChange={e => setTime(e.target.value)}
                placeholder="Ex. Lundi · 18:30"
              />
            </div>
            <div className="field">
              <label>Salle</label>
              <input
                value={room}
                onChange={e => setRoom(e.target.value)}
                placeholder="Ex. Studio Zen"
              />
            </div>
            <div className="field">
              <label>Statut</label>
              <select value={status} onChange={e => setStatus(e.target.value)}>
                <option value="Confirmed">Confirmée</option>
                <option value="Pending">En attente</option>
                <option value="Cancelled">Annulée</option>
              </select>
            </div>
          </div>
          <div className="form-actions">
            <button type="button" className="secondary-button" onClick={onClose}>
              Annuler
            </button>
            <button type="submit" className="primary-button">
              {booking ? 'Enregistrer les modifications' : 'Ajouter la réservation'}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
};

// ==========================================
// PAYMENT FORM MODAL
// ==========================================
interface PaymentModalProps {
  payment?: Payment | null;
  members: Member[];
  memberships: Membership[];
  onClose: () => void;
  onSave: (data: Partial<Payment>) => void;
}

export const PaymentFormModal: React.FC<PaymentModalProps> = ({
  payment,
  members,
  memberships,
  onClose,
  onSave
}) => {
  const [name, setName] = useState(payment?.name || '');
  const [plan, setPlan] = useState(payment?.plan || memberships[0]?.name || 'Pro Monthly');
  const [amount, setAmount] = useState(String(payment?.amountNum || 150));
  const [method, setMethod] = useState(payment?.method || 'Carte');
  const [status, setStatus] = useState(payment?.status || 'Paid');
  const [date, setDate] = useState(
    payment?.date && !Number.isNaN(Date.parse(payment.date))
      ? new Date(payment.date).toISOString().slice(0, 10)
      : new Date().toISOString().slice(0, 10)
  );
  const [errors, setErrors] = useState<{ name?: string; amount?: string }>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: { name?: string; amount?: string } = {};

    if (!name.trim()) newErrors.name = 'Choisissez un adhérent.';
    const num = Number(amount);
    if (!Number.isFinite(num) || num <= 0)
      newErrors.amount = 'Le montant doit être supérieur à 0 DT.';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    onSave({
      name: name.trim(),
      plan,
      amount: `${num.toLocaleString('fr-FR')} DT`,
      amountNum: num,
      method,
      date,
      dueDate: date,
      status,
      ref: payment?.ref
    });
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <section
        className="modal"
        role="dialog"
        aria-modal="true"
        onClick={e => e.stopPropagation()}
      >
        <button className="modal-close" onClick={onClose} aria-label="Fermer">
          ×
        </button>
        <p className="eyebrow">Caisse & Facturation</p>
        <h2>{payment ? 'Modifier un paiement' : 'Encaisser un paiement'}</h2>

        <form className="record-form" onSubmit={handleSubmit}>
          <div className="form-grid payment-form-grid">
            <div className="field payment-form-field">
              <label>Adhérent</label>
              <input
                required
                list="paymentMembersList"
                value={name}
                onChange={e => {
                  setName(e.target.value);
                  setErrors(prev => ({ ...prev, name: '' }));
                }}
                placeholder="Rechercher un adhérent…"
              />
              <datalist id="paymentMembersList">
                {members.map(m => (
                  <option key={m.id} value={m.name} />
                ))}
              </datalist>
              {errors.name && (
                <small className="payment-field-error" style={{ color: 'var(--red)' }}>
                  {errors.name}
                </small>
              )}
            </div>

            <div className="field payment-form-field">
              <label>Formule</label>
              <select
                value={plan}
                onChange={e => {
                  const nextPlan = e.target.value;
                  setPlan(nextPlan);
                  const selected = memberships.find(m => m.name === nextPlan);
                  if (selected) {
                    const priceNum =
                      Number(
                        String(selected.price || '')
                          .replace(/[^\d,.-]/g, '')
                          .replace(',', '.')
                      ) || 150;
                    setAmount(String(priceNum));
                  }
                }}
              >
                {memberships.map(m => (
                  <option key={m.name} value={m.name}>
                    {m.name} ({m.price})
                  </option>
                ))}
              </select>
            </div>

            <div className="field payment-form-field">
              <label>Montant (DT)</label>
              <input
                type="number"
                step="0.01"
                min="0.01"
                required
                value={amount}
                onChange={e => {
                  setAmount(e.target.value);
                  setErrors(prev => ({ ...prev, amount: '' }));
                }}
                placeholder="Ex. 150"
              />
              {errors.amount && (
                <small className="payment-field-error" style={{ color: 'var(--red)' }}>
                  {errors.amount}
                </small>
              )}
            </div>

            <div className="field payment-form-field">
              <label>Mode de paiement</label>
              <select value={method} onChange={e => setMethod(e.target.value)}>
                <option value="Carte">Carte</option>
                <option value="Virement">Virement</option>
                <option value="Espèces">Espèces</option>
              </select>
            </div>

            <div className="field payment-form-field">
              <label>Date</label>
              <input
                type="date"
                required
                value={date}
                onChange={e => setDate(e.target.value)}
              />
            </div>
            <div className="field payment-form-field">
              <label>Statut</label>
              <select value={status} onChange={e => setStatus(e.target.value)}>
                <option value="Paid">Payé</option>
                <option value="Pending">En attente</option>
                <option value="Late">En retard</option>
              </select>
            </div>
          </div>

          <div className="form-actions payment-form-actions">
            <button type="button" className="secondary-button" onClick={onClose}>
              Annuler
            </button>
            <button type="submit" className="payment-submit-button">
              {payment ? 'Enregistrer les modifications' : 'Enregistrer'}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
};
