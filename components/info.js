const content = {
  notifications: ['Notifications', 'Keep up with the events that need your attention.', [['Membership renewal reminder', '3 memberships expire within 7 days', 'Today · 09:30'], ['Payment received', 'Yassine Ben Amor completed a payment of 150 TND', 'Today · 09:42'], ['Class capacity alert', 'HIIT Burn is now fully booked for tonight', 'Today · 10:15'], ['New member welcome', 'Sarra Mejri joined Premium Annual', 'Yesterday · 17:20']]],
  reports: ['Reports / Statistics', 'A clear view of your gym performance and growth.', [['Member growth', '+12.5% active members this month', 'January 2025'], ['Revenue performance', '48,650 TND collected this month', 'January 2025'], ['Attendance rate', '87.4% average weekly attendance', 'Last 30 days']]],
  settings: ['Settings', 'Configure your workspace and administrator preferences.', [['Gym profile', 'GymRat · La Marsa, Tunis · +216 71 000 000', 'Workspace'], ['Notifications', 'Email and in-app alerts are enabled', 'Preferences'], ['Data connection', 'Ready for Node.js / Express API integration', 'Developer']]]
};

function InfoView(type) {
  const [title, subtitle, rows] = content[type];
  return `<div class="page-header"><div><p class="eyebrow">GymRat / ${title}</p><h1>${title}</h1><p>${subtitle}</p></div></div><section class="panel"><div class="activity-list">${rows.map(([heading, copy, time]) => `<div class="activity-item"><div class="activity-icon">✦</div><div class="item-copy"><strong>${heading}</strong><small>${copy}</small></div><span class="item-time">${time}</span></div>`).join('')}</div></section>`;
}

window.GymRatComponents = window.GymRatComponents || {};
window.GymRatComponents.InfoView = InfoView;
