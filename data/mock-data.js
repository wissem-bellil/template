/**
 * GymRat CRM - Données de démonstration réalistes (mock-data.js)
 * Contexte : Club de Fitness & Bien-être à Tunis (La Marsa)
 */

const members = [
  { id: 1, name: 'Yassine Ben Amor', email: 'yassine.benamor@mail.tn', phone: '+216 22 100 200', plan: 'Premium Annual', joined: '12 Jan 2025', status: 'Active', initials: 'YB', tone: '', visits: 42 },
  { id: 2, name: 'Meriem Trabelsi', email: 'meriem.trabelsi@mail.tn', phone: '+216 98 450 120', plan: 'Pro Monthly', joined: '09 Jan 2025', status: 'Active', initials: 'MT', tone: 'orange', visits: 28 },
  { id: 3, name: 'Omar Jaziri', email: 'omar.jaziri@mail.tn', phone: '+216 55 330 910', plan: 'Premium Annual', joined: '04 Jan 2025', status: 'Active', initials: 'OJ', tone: 'blue', visits: 56 },
  { id: 4, name: 'Ines Gharbi', email: 'ines.gharbi@mail.tn', phone: '+216 20 890 312', plan: 'Starter Monthly', joined: '28 Dec 2024', status: 'Pending', initials: 'IG', tone: 'pink', visits: 12 },
  { id: 5, name: 'Houssem Kallel', email: 'houssem.kallel@mail.tn', phone: '+216 94 771 820', plan: 'Pro Monthly', joined: '22 Dec 2024', status: 'Expired', initials: 'HK', tone: '', visits: 19 },
  { id: 6, name: 'Sarra Mejri', email: 'sarra.mejri@mail.tn', phone: '+216 52 640 183', plan: 'Premium Annual', joined: '18 Dec 2024', status: 'Active', initials: 'SM', tone: 'orange', visits: 35 },
  { id: 7, name: 'Tarak Belhadj', email: 'tarak.belhadj@mail.tn', phone: '+216 21 440 990', plan: 'VIP All-Access', joined: '15 Dec 2024', status: 'Active', initials: 'TB', tone: 'blue', visits: 64 },
  { id: 8, name: 'Cyrine Bouazizi', email: 'cyrine.bouazizi@mail.tn', phone: '+216 93 112 405', plan: 'Pass Étudiant', joined: '10 Dec 2024', status: 'Active', initials: 'CB', tone: 'pink', visits: 22 },
  { id: 9, name: 'Walid Chahed', email: 'walid.chahed@mail.tn', phone: '+216 50 820 631', plan: 'Pro Monthly', joined: '02 Dec 2024', status: 'Active', initials: 'WC', tone: '', visits: 31 },
  { id: 10, name: 'Leila Masmoudi', email: 'leila.masmoudi@mail.tn', phone: '+216 28 901 234', plan: 'Starter Monthly', joined: '25 Nov 2024', status: 'Expired', initials: 'LM', tone: 'orange', visits: 8 },
  { id: 11, name: 'Mehdi Chebbi', email: 'mehdi.chebbi@mail.tn', phone: '+216 96 331 890', plan: 'Premium Annual', joined: '19 Nov 2024', status: 'Active', initials: 'MC', tone: 'blue', visits: 48 },
  { id: 12, name: 'Amina Dhouib', email: 'amina.dhouib@mail.tn', phone: '+216 54 200 781', plan: 'VIP All-Access', joined: '14 Nov 2024', status: 'Active', initials: 'AD', tone: 'pink', visits: 52 },
  { id: 13, name: 'Khalil Zouari', email: 'khalil.zouari@mail.tn', phone: '+216 23 710 442', plan: 'Pro Monthly', joined: '08 Nov 2024', status: 'Pending', initials: 'KZ', tone: '', visits: 15 },
  { id: 14, name: 'Fatma Elleuch', email: 'fatma.elleuch@mail.tn', phone: '+216 91 553 219', plan: 'Pass Étudiant', joined: '01 Nov 2024', status: 'Active', initials: 'FE', tone: 'orange', visits: 26 }
];

const gymData = {
  trainers: [
    { name: 'Sami Ben Youssef', specialty: 'Musculation & Force', availability: 'Lun — Sam (07h-15h)', members: 86, phone: '+216 98 123 456', rating: '★ 4.9', initials: 'SB' },
    { name: 'Nour Chérif', specialty: 'Yoga, Pilates & Mobilité', availability: 'Mar — Dim (09h-17h)', members: 52, phone: '+216 22 654 321', rating: '★ 5.0', initials: 'NC' },
    { name: 'Karim Haddad', specialty: 'CrossFit & HIIT Pro', availability: 'Lun — Ven (14h-21h)', members: 78, phone: '+216 55 789 012', rating: '★ 4.8', initials: 'KH' },
    { name: 'Salma Rebai', specialty: 'Boxe & Cardio Fight', availability: 'Mer — Dim (16h-22h)', members: 45, phone: '+216 94 321 987', rating: '★ 4.9', initials: 'SR' },
    { name: 'Aziz Mansour', specialty: 'Préparation Physique & Haltérophilie', availability: 'Lun — Sam (10h-18h)', members: 62, phone: '+216 50 112 334', rating: '★ 4.7', initials: 'AM' },
    { name: 'Dorsaf Dridi', specialty: 'Spinning & Aquafit', availability: 'Mar — Sam (11h-19h)', members: 39, phone: '+216 29 445 667', rating: '★ 4.9', initials: 'DD' }
  ],

  memberships: [
    { name: 'VIP All-Access', price: '1 800 TND', duration: '12 mois', perks: 'Accès 24/7 · Sauna · InBody · 4 Coachings', members: 214, status: 'Active' },
    { name: 'Premium Annual', price: '1 200 TND', duration: '12 mois', perks: 'Accès illimité plateaux & tous cours collectifs', members: 542, status: 'Active' },
    { name: 'Pro Monthly', price: '150 TND', duration: '1 mois', perks: 'Plateau complet + 10 séances collectives / mois', members: 486, status: 'Active' },
    { name: 'Starter Monthly', price: '90 TND', duration: '1 mois', perks: 'Accès heures creuses (08h-16h) Lun-Ven', members: 220, status: 'Active' },
    { name: 'Pass Étudiant', price: '75 TND', duration: '1 mois', perks: 'Accès illimité avec justificatif étudiant valide', members: 168, status: 'Active' }
  ],

  classes: [
    { name: 'HIIT Burn', trainer: 'Karim Haddad', time: 'Aujourd\'hui · 18:30', room: 'Zone Cross-Training', capacity: '22 / 24', status: 'Confirmed' },
    { name: 'Strength Lab & Deadlift', trainer: 'Sami Ben Youssef', time: 'Demain · 07:00', room: 'Plateau Poids Libres', capacity: '12 / 16', status: 'Confirmed' },
    { name: 'Morning Vinyasa Yoga', trainer: 'Nour Chérif', time: 'Demain · 09:30', room: 'Studio Zen & Pilates', capacity: '18 / 20', status: 'Confirmed' },
    { name: 'Boxing Fundamentals', trainer: 'Salma Rebai', time: 'Jeudi · 19:00', room: 'Ring & Sacs de frappe', capacity: '20 / 20', status: 'Full' },
    { name: 'RPM / Spinning Express', trainer: 'Dorsaf Dridi', time: 'Vendredi · 12:30', room: 'Studio Biking', capacity: '15 / 18', status: 'Confirmed' },
    { name: 'Functional Core & Abs', trainer: 'Aziz Mansour', time: 'Samedi · 11:00', room: 'Salle Polyvalente', capacity: '16 / 20', status: 'Confirmed' },
    { name: 'Pilates Posture & Stretch', trainer: 'Nour Chérif', time: 'Samedi · 16:30', room: 'Studio Zen', capacity: '14 / 16', status: 'Confirmed' },
    { name: 'Cross-Training WOD', trainer: 'Karim Haddad', time: 'Dimanche · 10:00', room: 'Box Extérieure', capacity: '24 / 25', status: 'Confirmed' }
  ],

  bookings: [
    { name: 'Yassine Ben Amor', session: 'HIIT Burn', time: 'Aujourd\'hui · 18:30', room: 'Zone Cross-Training', status: 'Confirmed' },
    { name: 'Meriem Trabelsi', session: 'Morning Vinyasa Yoga', time: 'Demain · 09:30', room: 'Studio Zen', status: 'Confirmed' },
    { name: 'Omar Jaziri', session: 'Strength Lab & Deadlift', time: 'Demain · 07:00', room: 'Plateau Poids Libres', status: 'Confirmed' },
    { name: 'Sarra Mejri', session: 'Boxing Fundamentals', time: 'Jeudi · 19:00', room: 'Ring & Sacs', status: 'Confirmed' },
    { name: 'Tarak Belhadj', session: 'RPM / Spinning Express', time: 'Vendredi · 12:30', room: 'Studio Biking', status: 'Confirmed' },
    { name: 'Cyrine Bouazizi', session: 'HIIT Burn', time: 'Aujourd\'hui · 18:30', room: 'Zone Cross-Training', status: 'Confirmed' },
    { name: 'Walid Chahed', session: 'Cross-Training WOD', time: 'Dimanche · 10:00', room: 'Box Extérieure', status: 'Pending' },
    { name: 'Fatma Elleuch', session: 'Pilates Posture & Stretch', time: 'Samedi · 16:30', room: 'Studio Zen', status: 'Confirmed' }
  ],

  payments: [
    { ref: 'REC-2025-089', name: 'Yassine Ben Amor', amount: '150 TND', method: 'Carte bancaire · •• 4821', date: 'Aujourd\'hui · 09:42', status: 'Paid' },
    { ref: 'REC-2025-088', name: 'Meriem Trabelsi', amount: '1 200 TND', method: 'Virement bancaire (BIAT)', date: 'Hier · 14:15', status: 'Paid' },
    { ref: 'REC-2025-087', name: 'Ines Gharbi', amount: '90 TND', method: 'Espèces', date: '14 Jan 2025 · 17:30', status: 'Pending' },
    { ref: 'REC-2025-086', name: 'Omar Jaziri', amount: '150 TND', method: 'Flouci Mobile Pay', date: '13 Jan 2025 · 11:10', status: 'Paid' },
    { ref: 'REC-2025-085', name: 'Tarak Belhadj', amount: '1 800 TND', method: 'Carte bancaire · •• 9931', date: '12 Jan 2025 · 16:45', status: 'Paid' },
    { ref: 'REC-2025-084', name: 'Cyrine Bouazizi', amount: '75 TND', method: 'Carte bancaire · •• 3340', date: '11 Jan 2025 · 10:20', status: 'Paid' },
    { ref: 'REC-2025-083', name: 'Mehdi Chebbi', amount: '1 200 TND', method: 'Chèque bancaire (Attijari)', date: '10 Jan 2025 · 15:00', status: 'Paid' },
    { ref: 'REC-2025-082', name: 'Houssem Kallel', amount: '150 TND', method: 'Carte bancaire (Échec solde)', date: '09 Jan 2025 · 18:22', status: 'Cancelled' }
  ],

  access: [
    { name: 'Yassine Ben Amor', badge: 'RFID #4829', gate: 'Tourniquet Principal', inTime: 'Aujourd\'hui · 08:12', outTime: '09:45', status: 'Autorisé' },
    { name: 'Omar Jaziri', badge: 'QR Code Mobile', gate: 'Entrée Plateau Musculation', inTime: 'Aujourd\'hui · 08:34', outTime: 'Actuellement en salle', status: 'Autorisé' },
    { name: 'Sarra Mejri', badge: 'RFID #1192', gate: 'Tourniquet Principal', inTime: 'Aujourd\'hui · 09:05', outTime: '10:20', status: 'Autorisé' },
    { name: 'Ines Gharbi', badge: 'RFID #7731', gate: 'Tourniquet Principal', inTime: 'Aujourd\'hui · 09:18', outTime: '—', status: 'Refusé' },
    { name: 'Tarak Belhadj', badge: 'VIP Biométrique', gate: 'Espace VIP & Sauna', inTime: 'Aujourd\'hui · 09:45', outTime: 'Actuellement en salle', status: 'Autorisé' },
    { name: 'Meriem Trabelsi', badge: 'QR Code Mobile', gate: 'Tourniquet Principal', inTime: 'Aujourd\'hui · 10:02', outTime: '11:30', status: 'Autorisé' },
    { name: 'Walid Chahed', badge: 'RFID #6620', gate: 'Entrée Plateau Musculation', inTime: 'Aujourd\'hui · 10:25', outTime: 'Actuellement en salle', status: 'Autorisé' },
    { name: 'Houssem Kallel', badge: 'RFID #3011', gate: 'Tourniquet Principal', inTime: 'Aujourd\'hui · 10:40', outTime: '—', status: 'Refusé' }
  ]
};

window.GymRatData = { members, gymData };
