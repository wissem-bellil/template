import type { Member } from '../types';

export function getInitials(name?: string): string {
  if (!name) return 'GR';
  return name
    .split(/\s+/)
    .filter(Boolean)
    .map(p => p[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

export function memberStatus(member: Member): 'active' | 'soon' | 'expired' {
  const status = String(member.status || '').toLowerCase();
  if (status === 'expired' || status === 'expiré' || status === 'expirée') return 'expired';
  if (status === 'pending' || status === 'en attente' || status.includes('soon')) return 'soon';
  const days = Number(member.expiryDays ?? member.daysUntilExpiry);
  if (Number.isFinite(days) && days < 0) return 'expired';
  if (Number.isFinite(days) && days <= 30) return 'soon';
  return 'active';
}

export function memberStatusLabel(member: Member): string {
  const state = memberStatus(member);
  if (state === 'expired') return 'Expiré';
  if (state === 'soon') {
    const days = Number(member.expiryDays ?? member.daysUntilExpiry);
    return Number.isFinite(days) ? `Expire dans ${Math.max(0, days)} j` : 'Expire bientôt';
  }
  return 'Actif';
}

export function memberAttendance(member: Member): number | null {
  const attendance = Number(member.attendancePercent ?? member.attendance);
  return Number.isFinite(attendance) ? Math.max(0, Math.min(100, Math.round(attendance))) : null;
}

export function memberLastVisit(member: Member): string {
  if (member.lastVisit) return member.lastVisit;
  const days = Number(member.lastVisitDays);
  if (Number.isFinite(days)) {
    if (days <= 0) return "Aujourd'hui";
    if (days === 1) return 'Hier';
    return `Il y a ${days} j`;
  }
  return 'Non renseignée';
}

export function exportCSVData(filename: string, rows: (string | number)[][]) {
  const csvContent = rows
    .map(row =>
      row
        .map(field => {
          const str = String(field ?? '');
          return `"${str.replace(/"/g, '""')}"`;
        })
        .join(',')
    )
    .join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
