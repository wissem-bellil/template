
import React, { useState, useEffect, useCallback } from 'react';

import type {
  User,
  ViewType,
  Member,
  Trainer,
  GymClass,
  Booking,
  Payment,
  GymData
} from './types';

import {
  initialMembers,
  initialGymData
} from './data/mockData';

import { api } from './services/api';

import { Sidebar } from './components/Sidebar';
import { Topbar } from './components/Topbar';

import { Dashboard } from './views/Dashboard';
import { Members } from './views/Members';
import { Trainers } from './views/Trainers';
import { Memberships } from './views/Memberships';
import { Classes } from './views/Classes';
import { Bookings } from './views/Bookings';
import { Payments } from './views/Payments';
import { Reports } from './views/Reports';
import { Notifications } from './views/Notifications';
import { Settings } from './views/Settings';
import { Login } from './views/Login';

import { MemberDetailModal } from './components/modals/MemberDetailModal';
import { ReceiptModal } from './components/modals/ReceiptModal';

import {
  MemberFormModal,
  TrainerFormModal,
  ClassFormModal,
  BookingFormModal,
  PaymentFormModal
} from './components/modals/FormModals';

const VIEW_TITLES: Record<ViewType, string> = {
  dashboard: 'Tableau de bord',
  members: 'Adhérents & Inscriptions',
  trainers: 'Coachs & Équipe',
  memberships: 'Grille des Abonnements',
  classes: 'Planning des Cours Collectifs',
  bookings: 'Réservations de Séances',
  payments: 'Encaissements & Facturation',
  notifications: 'Notifications & Alertes',
  reports: 'Rapports & Statistiques',
  settings: 'Paramètres du Club'
};

type ModalType =
  | 'add-member'
  | 'edit-member'
  | 'member-detail'
  | 'add-trainer'
  | 'edit-trainer'
  | 'add-class'
  | 'edit-class'
  | 'add-booking'
  | 'edit-booking'
  | 'add-payment'
  | 'edit-payment'
  | 'receipt'
  | null;

export const App: React.FC = () => {
  // --- Session & Authentification ---

  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    try {
      const saved = localStorage.getItem('gymrat_user');

      if (saved) {
        return JSON.parse(saved) as User;
      }
    } catch (error) {
      console.error('Erreur de lecture de la session:', error);
    }

    return null;
  });

  // --- Notifications Toast ---

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const notify = useCallback((message: string) => {
    setToastMessage(message);

    window.setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  }, []);

  // --- Thème Sombre / Clair ---

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    return localStorage.getItem('gymrat_theme') === 'light'
      ? 'light'
      : 'dark';
  });

  useEffect(() => {
    if (theme === 'light') {
      document.body.classList.add('light-theme');
    } else {
      document.body.classList.remove('light-theme');
    }

    localStorage.setItem('gymrat_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light';

    setTheme(next);

    notify(
      next === 'light'
        ? 'Thème Clair activé ☀️'
        : 'Thème Sombre activé 🌙'
    );
  };

  // --- Données CRM ---

  const [members, setMembers] = useState<Member[]>(initialMembers);
  const [gymData, setGymData] = useState<GymData>(initialGymData);

  // --- Synchronisation avec le Backend ---
  useEffect(() => {
    let cancelled = false;

    async function syncBackend() {
      const results = await Promise.allSettled([
        api.getMembers(),
        api.getPayments(),
        api.getClassSessions(),
        api.getTrainers()
      ]);
      const membersResult = results[0];
      const paymentsResult = results[1];
      const classesResult = results[2];
      const trainersResult = results[3];

      if (cancelled) return;

      if (membersResult.status === 'fulfilled') {
        setMembers(membersResult.value);
      } else {
        console.error('Erreur de chargement des membres:', membersResult.reason);
      }

      if (paymentsResult.status === 'fulfilled') {
        setGymData(prev => ({ ...prev, payments: paymentsResult.value }));
      } else {
        console.error('Erreur de chargement des paiements:', paymentsResult.reason);
      }

      if (classesResult.status === 'fulfilled') {
        setGymData(prev => ({ ...prev, classes: classesResult.value }));
      } else {
        console.error('Erreur de chargement du planning:', classesResult.reason);
      }

      if (trainersResult.status === 'fulfilled') {
        setGymData(prev => ({ ...prev, trainers: trainersResult.value }));
      } else {
        console.error('Erreur de chargement des coachs:', trainersResult.reason);
      }
    }

    void syncBackend();

    return () => {
      cancelled = true;
    };
  }, []);

  // --- Navigation ---

  const [currentView, setCurrentView] =
    useState<ViewType>('dashboard');

  const [globalSearch, setGlobalSearch] = useState('');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // --- Modales ---

  const [activeModal, setActiveModal] = useState<ModalType>(null);

  const [selectedMember, setSelectedMember] =
    useState<Member | null>(null);

  const [selectedTrainer, setSelectedTrainer] =
    useState<{ index: number; trainer: Trainer } | null>(null);

  const [selectedBooking, setSelectedBooking] =
    useState<{ index: number; booking: Booking } | null>(null);

  const [selectedPayment, setSelectedPayment] =
    useState<Payment | null>(null);

  const [selectedClass, setSelectedClass] =
    useState<GymClass | null>(null);

  // --- Gestion des Adhérents ---

  const handleSaveMember = async (memberData: Partial<Member>) => {
    if (activeModal === 'edit-member' && selectedMember) {
      try {
        const updatedMember = await api.updateMember(
          selectedMember.id,
          memberData
        );
        setMembers(prev =>
          prev.map(member =>
            member.id === selectedMember.id
              ? { ...member, ...updatedMember }
              : member
          )
        );
        notify(`La fiche de ${updatedMember.name} a été mise à jour.`);
      } catch (error) {
        console.error('Erreur lors de la modification du membre:', error);
        notify(error instanceof Error ? error.message : 'Impossible de modifier l’adhérent.');
        return;
      }
    } else {
      const initials = (memberData.name || 'Adhérent')
        .split(' ')
        .map(part => part[0])
        .slice(0, 2)
        .join('')
        .toUpperCase();

      const newMember: Member = {
        id: Date.now(),
        name: memberData.name || 'Nouvel Adhérent',
        email: memberData.email || 'contact@mail.tn',
        phone: memberData.phone || '+216 20 000 000',
        plan: memberData.plan || 'Pro Monthly',
        joined: "Aujourd'hui",
        expiryDate: 'Dans 1 an',
        status: memberData.status || 'Active',
        initials,
        tone: 'lime',
        visits: 0,
        badgeCode: `RFID-${Math.floor(1000 + Math.random() * 9000)}`,
        weight: memberData.weight || '70 kg',
        bodyFat: '15.0%',
        medicalCert: 'Valide ✓',
        medicalCertDoctor: 'Dr. Ben Salem',
        medicalCertExpiry: 'Dans 1 an',
        emergencyContact: "Contact d'urgence"
      };

      setMembers(prev => [newMember, ...prev]);

      try {
        await api.createMember(newMember);
      } catch (error) {
        console.error('Erreur lors de la création du membre:', error);
      }

      notify(`Adhérent ${newMember.name} enregistré avec succès !`);
    }

    setActiveModal(null);
    setSelectedMember(null);
  };

  const handleDeleteMember = async (id: number | string) => {
    const member = members.find(item => item.id === id);

    if (!member) return;

    if (
      window.confirm(
        `Voulez-vous vraiment supprimer l'adhérent ${member.name} ?`
      )
    ) {
      try {
        await api.deleteMember(id);
        setMembers(prev => prev.filter(item => item.id !== id));
        notify(`Membre ${member.name} supprimé avec succès.`);
      } catch (error) {
        console.error('Erreur lors de la suppression du membre:', error);
        notify(error instanceof Error ? error.message : 'Impossible de supprimer le membre.');
      }
    }
  };

  const handleRenewMember = (member: Member) => {
    const months =
      /annual|annuel|12 mois|vip/i.test(member.plan || '')
        ? 12
        : /trimestriel|quarter|3 mois/i.test(member.plan || '')
          ? 3
          : 1;

    const expiry = new Date();
    expiry.setMonth(expiry.getMonth() + months);

    const expiryDate = expiry.toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });

    setMembers(prev =>
      prev.map(item =>
        item.id === member.id
          ? {
              ...item,
              expiryDate,
              expiryDays: null,
              daysUntilExpiry: null,
              status: 'Active'
            }
          : item
      )
    );

    notify(
      `Abonnement de ${member.name} renouvelé jusqu'au ${expiryDate}.`
    );
  };

  // --- Gestion des Coachs ---

  const handleSaveTrainer = async (trainerData: Partial<Trainer>) => {
    if (activeModal === 'edit-trainer' && selectedTrainer) {
      if (!selectedTrainer.trainer.id) {
        notify('Ce coach local n’a pas d’identifiant backend et ne peut pas être modifié sur le serveur.');
        return;
      }
      try {
        const updatedTrainer = await api.updateTrainer(
          selectedTrainer.trainer.id,
          trainerData
        );
        setGymData(prev => ({
          ...prev,
          trainers: prev.trainers.map(trainer =>
            trainer.id === updatedTrainer.id ? updatedTrainer : trainer
          )
        }));
        notify(`Les informations de ${updatedTrainer.name} ont été mises à jour.`);
      } catch (error) {
        console.error('Erreur lors de la modification du coach:', error);
        notify(error instanceof Error ? error.message : 'Impossible de modifier le coach.');
        return;
      }
    } else {
      const name = trainerData.name || 'Coach';

      const newTrainer: Trainer = {
        name,
        specialty: trainerData.specialty || 'Coaching',
        availability: trainerData.availability || 'Lun — Ven',
        members: 0,
        phone: trainerData.phone || '+216 98 000 000',
        rating: '★ 5.0',
        initials: name
          .split(' ')
          .map(part => part[0])
          .slice(0, 2)
          .join('')
          .toUpperCase()
      };

      setGymData(prev => ({
        ...prev,
        trainers: [newTrainer, ...prev.trainers]
      }));

      notify(`Coach ${name} ajouté à l'équipe !`);
    }

    setActiveModal(null);
    setSelectedTrainer(null);
  };

  const handleDeleteTrainer = async (index: number) => {
    const trainer = gymData.trainers[index];

    if (
      trainer &&
      window.confirm(`Voulez-vous supprimer le coach ${trainer.name} ?`)
    ) {
      if (!trainer.id) {
        notify('Ce coach local ne possède pas d’identifiant backend et ne peut pas être supprimé du serveur.');
        return;
      }
      try {
        await api.deleteTrainer(trainer.id);
        setGymData(prev => ({
          ...prev,
          trainers: prev.trainers.filter(item => item.id !== trainer.id)
        }));
        notify(`Coach ${trainer.name} supprimé de l'équipe.`);
      } catch (error) {
        console.error('Erreur lors de la suppression du coach:', error);
        notify(error instanceof Error ? error.message : 'Impossible de supprimer le coach.');
      }
    }
  };

  // --- Gestion des Cours ---

  const handleSaveClass = async (classData: Partial<GymClass>) => {
    const weekdayNumbers: Record<string, number> = {
      Dimanche: 0, Lundi: 1, Mardi: 2, Mercredi: 3,
      Jeudi: 4, Vendredi: 5, Samedi: 6
    };
    const [startHour = '18', startMinute = '00'] =
      (classData.timeSlot || '18:00').split(' - ')[0].split(':');
    const [endHour = '19', endMinute = '00'] =
      (classData.timeSlot || '18:00 - 19:00').split(' - ')[1]?.split(':') || [];
    const startDate = new Date();
    const day = classData.day || 'Lundi';
    const daysUntil = (weekdayNumbers[day] - startDate.getDay() + 7) % 7 || 7;
    startDate.setDate(startDate.getDate() + daysUntil);
    startDate.setHours(Number(startHour), Number(startMinute), 0, 0);
    const endDate = new Date(startDate);
    endDate.setHours(Number(endHour), Number(endMinute), 0, 0);
    if (endDate <= startDate) endDate.setDate(endDate.getDate() + 1);

    const payload = {
      name: classData.name || 'Cours collectif',
      trainerName: classData.trainer || 'Coach GymRat',
      day,
      room: classData.room || 'Salle Principale',
      capacity: classData.maxCapacity || 20,
      currentParticipants: classData.registeredCount || 0,
      startTime: startDate.toISOString(),
      endTime: endDate.toISOString(),
      status: classData.status === 'Cancelled' ? 'cancelled' : 'scheduled'
    };

    try {
      if (activeModal === 'edit-class' && selectedClass?.id) {
        const updatedClass = await api.updateClassSession(String(selectedClass.id), payload);
        setGymData(prev => ({
          ...prev,
          classes: prev.classes.map(item =>
            item.id === selectedClass.id ? updatedClass : item
          )
        }));
        notify(`Cours ${updatedClass.name} mis à jour.`);
      } else {
        const newClass = await api.createClassSession(payload);
        setGymData(prev => ({ ...prev, classes: [newClass, ...prev.classes] }));
        notify(`Cours ${newClass.name} planifié avec succès !`);
      }
      setActiveModal(null);
      setSelectedClass(null);
    } catch (error) {
      console.error('Erreur lors de l’enregistrement du cours:', error);
      notify(error instanceof Error ? error.message : 'Impossible d’enregistrer le cours.');
    }
  };

  const handleDeleteClass = async (classItem: GymClass) => {
    if (!classItem.id || !window.confirm(`Supprimer le cours ${classItem.name} ?`)) return;
    try {
      await api.deleteClassSession(String(classItem.id));
      setGymData(prev => ({
        ...prev,
        classes: prev.classes.filter(item => item.id !== classItem.id)
      }));
      notify(`Cours ${classItem.name} supprimé.`);
    } catch (error) {
      console.error('Erreur lors de la suppression du cours:', error);
      notify(error instanceof Error ? error.message : 'Impossible de supprimer le cours.');
    }
  };

  // --- Gestion des Réservations ---

  const handleSaveBooking = (bookingData: Partial<Booking>) => {
    if (activeModal === 'edit-booking' && selectedBooking) {
      setGymData(prev => {
        const bookings = [...prev.bookings];

        bookings[selectedBooking.index] = {
          ...bookings[selectedBooking.index],
          ...bookingData
        };

        return { ...prev, bookings };
      });

      notify(`Réservation de ${bookingData.name} mise à jour.`);
    } else {
      const newBooking: Booking = {
        id: Date.now(),
        name: bookingData.name || 'Adhérent',
        session: bookingData.session || 'Cours',
        time: bookingData.time || 'Lundi · 18:30',
        room: bookingData.room || 'Salle Principale',
        status: bookingData.status || 'Pending'
      };

      setGymData(prev => ({
        ...prev,
        bookings: [newBooking, ...prev.bookings]
      }));

      notify(`Réservation de ${newBooking.name} ajoutée.`);
    }

    setActiveModal(null);
    setSelectedBooking(null);
  };

  const handleConfirmBooking = (index: number) => {
    setGymData(prev => {
      const bookings = [...prev.bookings];

      bookings[index] = {
        ...bookings[index],
        status: 'Confirmed'
      };

      return { ...prev, bookings };
    });

    notify('Réservation confirmée avec succès.');
  };

  const handleCancelBooking = (index: number) => {
    const booking = gymData.bookings[index];

    if (
      booking &&
      window.confirm(
        `Annuler la réservation de ${booking.name} pour ${booking.session} ?`
      )
    ) {
      setGymData(prev => {
        const bookings = [...prev.bookings];

        bookings[index] = {
          ...bookings[index],
          status: 'Cancelled'
        };

        return { ...prev, bookings };
      });

      notify(`Réservation de ${booking.name} annulée.`);
    }
  };

  // --- Gestion des Paiements ---

  const handleSavePayment = async (paymentData: Partial<Payment>) => {
    const nextNum =
      gymData.payments.reduce((max, payment) => {
        const match = String(payment.ref || '').match(/(\d+)$/);

        return match
          ? Math.max(max, Number(match[1]))
          : max;
      }, 2040) + 1;

    const newPayment: Payment = {
      ...(activeModal === 'edit-payment' && selectedPayment ? selectedPayment : {}),
      ref: paymentData.ref || `PAY-${Date.now()}-${nextNum}`,
      name: paymentData.name || 'Adhérent',
      amount: paymentData.amount || '150 DT',
      amountNum: paymentData.amountNum || 150,
      method: paymentData.method || 'Carte',
      date: paymentData.date || "Aujourd'hui",
      dueDate: paymentData.dueDate || "Aujourd'hui",
      plan: paymentData.plan || 'Abonnement',
      status: paymentData.status || 'Paid'
    };

    try {
      const savedPayment =
        activeModal === 'edit-payment' && selectedPayment?.id
          ? await api.updatePayment(selectedPayment.id, newPayment)
          : await api.createPayment(newPayment);
      setGymData(prev => ({
        ...prev,
        payments: activeModal === 'edit-payment'
          ? prev.payments.map(item => item.id === savedPayment.id ? savedPayment : item)
          : [savedPayment, ...prev.payments]
      }));
      notify(
        `Paiement de ${savedPayment.amount} enregistré pour ${savedPayment.name}.`
      );
      setActiveModal(null);
      setSelectedPayment(null);
    } catch (error) {
      console.error('Erreur lors de la création du paiement:', error);
      notify(error instanceof Error ? error.message : 'Impossible d’enregistrer le paiement.');
    }
  };

  const handleMarkPaid = async (payment: Payment) => {
    if (!payment.id) {
      notify('Ce paiement doit être enregistré dans le backend avant sa modification.');
      return;
    }
    try {
      const updatedPayment = await api.updatePayment(payment.id, {
        ...payment,
        status: 'Paid'
      });
      setGymData(prev => ({
        ...prev,
        payments: prev.payments.map(item =>
          item.id === updatedPayment.id ? updatedPayment : item
        )
      }));
      notify(`Paiement de ${payment.name} marqué comme Payé.`);
    } catch (error) {
      console.error('Erreur lors de la mise à jour du paiement:', error);
      notify(error instanceof Error ? error.message : 'Impossible de mettre à jour le paiement.');
    }
  };

  const handleDeletePayment = async (payment: Payment) => {
    if (!payment.id || !window.confirm(`Supprimer le paiement ${payment.ref} ?`)) return;
    try {
      await api.deletePayment(payment.id);
      setGymData(prev => ({
        ...prev,
        payments: prev.payments.filter(item => item.id !== payment.id)
      }));
      notify(`Paiement ${payment.ref} supprimé.`);
    } catch (error) {
      console.error('Erreur lors de la suppression du paiement:', error);
      notify(error instanceof Error ? error.message : 'Impossible de supprimer le paiement.');
    }
  };

  const handleRemindPayment = (payment: Payment) => {
    notify(
      `Relance de paiement envoyée par SMS / WhatsApp à ${payment.name}.`
    );
  };

  // --- Authentification ---

  const handleLoginSuccess = (user: User) => {
    setCurrentUser(user);
    localStorage.setItem('gymrat_user', JSON.stringify(user));

    notify(`Bienvenue, ${user.name} !`);
  };

  const handleGuestAccess = () => {
    const guestUser: User = {
      name: 'Wissem Bellil (Invité)',
      email: 'guest@gymrat.com',
      role: 'Administrator',
      initials: 'WB',
      tone: 'metallic'
    };

    setCurrentUser(guestUser);

    notify('Accès invité activé.');
  };

  const handleLogout = () => {
    localStorage.removeItem('gymrat_user');
    setCurrentUser(null);

    notify('Déconnexion réussie.');
  };

  // --- Écran de Connexion ---

  if (!currentUser) {
    return (
      <Login
        onLoginSuccess={handleLoginSuccess}
        onGuestAccess={handleGuestAccess}
      />
    );
  }

  // --- Interface Principale ---

  return (
    <div className="app-shell">
      <Sidebar
        currentView={currentView}
        onNavigate={setCurrentView}
        onLogout={handleLogout}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <main className="main-content">
        <Topbar
          currentView={currentView}
          breadcrumbLabel={VIEW_TITLES[currentView] || 'Tableau de bord'}
          user={currentUser}
          theme={theme}
          onToggleTheme={toggleTheme}
          onToggleSidebar={() => setIsSidebarOpen(prev => !prev)}
          onGlobalSearch={query => {
            setGlobalSearch(query);

            if (query.length > 1 && currentView !== 'members') {
              setCurrentView('members');
            }
          }}
          onNavigate={setCurrentView}
          onLogout={handleLogout}
        />

        <div id="app" className="view-container">
          {currentView === 'dashboard' && (
            <Dashboard
              user={currentUser}
              members={members}
              gymData={gymData}
              onNavigate={setCurrentView}
              onOpenAddMember={() => setActiveModal('add-member')}
              onNotify={notify}
            />
          )}

          {currentView === 'members' && (
            <Members
              members={members}
              initialSearchQuery={globalSearch}
              onOpenAddMember={() => setActiveModal('add-member')}
              onViewMemberDetail={member => {
                setSelectedMember(member);
                setActiveModal('member-detail');
              }}
              onEditMember={member => {
                setSelectedMember(member);
                setActiveModal('edit-member');
              }}
              onDeleteMember={handleDeleteMember}
              onRenewMember={handleRenewMember}
              onNotify={notify}
            />
          )}

          {currentView === 'trainers' && (
            <Trainers
              trainers={gymData.trainers}
              onOpenAddTrainer={() => setActiveModal('add-trainer')}
              onEditTrainer={(index, trainer) => {
                setSelectedTrainer({ index, trainer });
                setActiveModal('edit-trainer');
              }}
              onDeleteTrainer={handleDeleteTrainer}
              onNotify={notify}
            />
          )}

          {currentView === 'memberships' && (
            <Memberships
              memberships={gymData.memberships}
              onOpenAddMembership={() =>
                notify('Ajout de nouvelle formule tarifaire')
              }
              onNotify={notify}
            />
          )}

          {currentView === 'classes' && (
            <Classes
              classes={gymData.classes}
              onOpenAddClass={() => setActiveModal('add-class')}
              onEditClass={classItem => {
                setSelectedClass(classItem);
                setActiveModal('edit-class');
              }}
              onDeleteClass={handleDeleteClass}
              onNotify={notify}
            />
          )}

          {currentView === 'bookings' && (
            <Bookings
              bookings={gymData.bookings}
              onOpenAddBooking={() => setActiveModal('add-booking')}
              onEditBooking={(index, booking) => {
                setSelectedBooking({ index, booking });
                setActiveModal('edit-booking');
              }}
              onConfirmBooking={handleConfirmBooking}
              onCancelBooking={handleCancelBooking}
              onNotify={notify}
            />
          )}

          {currentView === 'payments' && (
            <Payments
              payments={gymData.payments}
              onOpenAddPayment={() => setActiveModal('add-payment')}
              onEditPayment={payment => {
                setSelectedPayment(payment);
                setActiveModal('edit-payment');
              }}
              onDeletePayment={handleDeletePayment}
              onPrintReceipt={payment => {
                setSelectedPayment(payment);
                setActiveModal('receipt');
              }}
              onMarkPaid={handleMarkPaid}
              onRemindPayment={handleRemindPayment}
              onNotify={notify}
            />
          )}

          {currentView === 'reports' && (
            <Reports onNotify={notify} />
          )}

          {currentView === 'notifications' && (
            <Notifications onNotify={notify} />
          )}

          {currentView === 'settings' && (
            <Settings onNotify={notify} />
          )}
        </div>
      </main>

      {/* --- Modales --- */}

      {(activeModal === 'add-member' ||
        activeModal === 'edit-member') && (
        <MemberFormModal
          member={
            activeModal === 'edit-member'
              ? selectedMember
              : null
          }
          onClose={() => {
            setActiveModal(null);
            setSelectedMember(null);
          }}
          onSave={handleSaveMember}
        />
      )}

      {(activeModal === 'add-trainer' ||
        activeModal === 'edit-trainer') && (
        <TrainerFormModal
          trainer={
            activeModal === 'edit-trainer'
              ? selectedTrainer?.trainer
              : null
          }
          onClose={() => {
            setActiveModal(null);
            setSelectedTrainer(null);
          }}
          onSave={handleSaveTrainer}
        />
      )}

      {(activeModal === 'add-class' || activeModal === 'edit-class') && (
        <ClassFormModal
          classItem={activeModal === 'edit-class' ? selectedClass : null}
          onClose={() => setActiveModal(null)}
          onSave={handleSaveClass}
        />
      )}

      {(activeModal === 'add-booking' ||
        activeModal === 'edit-booking') && (
        <BookingFormModal
          booking={
            activeModal === 'edit-booking'
              ? selectedBooking?.booking
              : null
          }
          classes={gymData.classes}
          onClose={() => {
            setActiveModal(null);
            setSelectedBooking(null);
          }}
          onSave={handleSaveBooking}
        />
      )}

      {(activeModal === 'add-payment' || activeModal === 'edit-payment') && (
        <PaymentFormModal
          payment={activeModal === 'edit-payment' ? selectedPayment : null}
          members={members}
          memberships={gymData.memberships}
          onClose={() => setActiveModal(null)}
          onSave={handleSavePayment}
        />
      )}

      {activeModal === 'member-detail' && (
        <MemberDetailModal
          member={selectedMember}
          onClose={() => {
            setActiveModal(null);
            setSelectedMember(null);
          }}
        />
      )}

      {activeModal === 'receipt' && (
        <ReceiptModal
          payment={selectedPayment}
          onClose={() => {
            setActiveModal(null);
            setSelectedPayment(null);
          }}
        />
      )}

      {/* --- Toast global --- */}

      <div
        className={`toast ${toastMessage ? 'show' : ''}`}
        id="toast"
      >
        {toastMessage}
      </div>
    </div>
  );
};

export default App;
