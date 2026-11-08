export interface User {
  name: string;
  email: string;
  role: string;
  initials: string;
  tone?: string;
  loggedInAt?: string;
}

export interface Member {
  id: number | string;
  name: string;
  email: string;
  phone?: string;
  plan: string;
  joined: string;
  expiryDate?: string;
  expiryDays?: number | null;
  daysUntilExpiry?: number | null;
  status: string;
  initials?: string;
  tone?: string;
  visits?: number;
  badgeCode?: string;
  weight?: string;
  bodyFat?: string;
  medicalCert?: string;
  medicalCertDoctor?: string;
  medicalCertExpiry?: string;
  emergencyContact?: string;
  attendancePercent?: number;
  attendance?: number;
  lastVisit?: string;
  lastVisitDays?: number;
}

export interface Trainer {
  id?: string;
  name: string;
  specialty: string;
  availability: string;
  members: number;
  phone: string;
  rating: string;
  initials?: string;
  status?: string;
}

export interface Membership {
  name: string;
  price: string;
  duration: string;
  perks: string;
  members: number;
  status: string;
}

export interface GymClass {
  id?: number | string;
  name: string;
  day: string;
  timeSlot?: string;
  trainer: string;
  time: string;
  room: string;
  capacity: string;
  maxCapacity?: number;
  registeredCount?: number;
  status: string;
  color?: string;
}

export interface Booking {
  id?: number;
  name: string;
  session: string;
  time: string;
  room?: string;
  status: string;
}

export interface Payment {
  id?: string;
  ref: string;
  name: string;
  amount: string;
  amountNum?: number;
  method: string;
  date: string;
  dueDate?: string;
  plan: string;
  status: string;
}

export interface AccessLog {
  name: string;
  badge: string;
  gate: string;
  inTime: string;
  outTime: string;
  status: string;
}

export interface GymData {
  trainers: Trainer[];
  memberships: Membership[];
  classes: GymClass[];
  bookings: Booking[];
  payments: Payment[];
  access?: AccessLog[];
}

export type ViewType =
  | 'dashboard'
  | 'members'
  | 'trainers'
  | 'memberships'
  | 'classes'
  | 'bookings'
  | 'payments'
  | 'notifications'
  | 'reports'
  | 'settings';
