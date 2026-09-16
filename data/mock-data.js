const members = [
  { id: 1, name: 'Yassine Ben Amor', email: 'yassine.benamor@mail.tn', plan: 'Premium Annual', joined: '12 Jan 2025', status: 'Active', initials: 'YB', tone: '' },
  { id: 2, name: 'Meriem Trabelsi', email: 'meriem.trabelsi@mail.tn', plan: 'Pro Monthly', joined: '09 Jan 2025', status: 'Active', initials: 'MT', tone: 'orange' },
  { id: 3, name: 'Omar Jaziri', email: 'omar.jaziri@mail.tn', plan: 'Premium Annual', joined: '04 Jan 2025', status: 'Active', initials: 'OJ', tone: 'blue' },
  { id: 4, name: 'Ines Gharbi', email: 'ines.gharbi@mail.tn', plan: 'Starter Monthly', joined: '28 Dec 2024', status: 'Pending', initials: 'IG', tone: 'pink' },
  { id: 5, name: 'Houssem Kallel', email: 'houssem.kallel@mail.tn', plan: 'Pro Monthly', joined: '22 Dec 2024', status: 'Expired', initials: 'HK', tone: '' },
  { id: 6, name: 'Sarra Mejri', email: 'sarra.mejri@mail.tn', plan: 'Premium Annual', joined: '18 Dec 2024', status: 'Active', initials: 'SM', tone: 'orange' }
];

const gymData = {
  trainers: [{ name: 'Sami Ben Youssef', specialty: 'Strength & Conditioning', availability: 'Mon — Sat', members: 86, initials: 'SB' }, { name: 'Nour Chérif', specialty: 'Yoga & Mobility', availability: 'Tue — Sun', members: 42, initials: 'NC' }, { name: 'Karim Haddad', specialty: 'CrossFit & HIIT', availability: 'Mon — Fri', members: 73, initials: 'KH' }],
  memberships: [{ name: 'Premium Annual', price: '1 200 TND', duration: '12 months', members: 542, status: 'Active' }, { name: 'Pro Monthly', price: '150 TND', duration: '1 month', members: 486, status: 'Active' }, { name: 'Starter Monthly', price: '90 TND', duration: '1 month', members: 220, status: 'Active' }],
  classes: [{ name: 'HIIT Burn', trainer: 'Karim Haddad', time: 'Today · 18:30', capacity: '18 / 24', status: 'Confirmed' }, { name: 'Strength Lab', trainer: 'Sami Ben Youssef', time: 'Tomorrow · 07:00', capacity: '12 / 16', status: 'Confirmed' }, { name: 'Morning Yoga', trainer: 'Nour Chérif', time: 'Tomorrow · 09:30', capacity: '8 / 20', status: 'Confirmed' }, { name: 'Boxing Fundamentals', trainer: 'Karim Haddad', time: 'Thu · 19:00', capacity: '21 / 24', status: 'Pending' }],
  payments: [{ name: 'Yassine Ben Amor', amount: '150 TND', method: 'Card · •• 4821', date: 'Today, 09:42', status: 'Paid' }, { name: 'Meriem Trabelsi', amount: '1 200 TND', method: 'Bank transfer', date: 'Yesterday', status: 'Paid' }, { name: 'Ines Gharbi', amount: '90 TND', method: 'Cash', date: '14 Jan 2025', status: 'Pending' }, { name: 'Omar Jaziri', amount: '150 TND', method: 'Card · •• 1098', date: '13 Jan 2025', status: 'Paid' }]
};

window.GymRatData = { members, gymData };
