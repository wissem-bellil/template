
import type { Member, Trainer, GymClass, GymData, Payment } from '../types';

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

// تحويل بيانات MongoDB إلى الشكل المستعمل في React
function mapBackendMember(member: any): Member {
  const status: Record<string, string> = {
    active: 'Active',
    inactive: 'Expired'
  };

  return {
    ...member,
    id: member._id,
    name: member.fullname,
    plan: member.membershipType,
    joined: member.createdAt,
    status: status[member.status] || member.status,
  } as Member;
}

function memberPayload(member: Partial<Member>): Record<string, unknown> {
  const payload: Record<string, unknown> = {};
  if (member.name !== undefined) payload.fullname = member.name;
  if (member.email !== undefined) payload.email = member.email;
  if (member.phone !== undefined) payload.phone = member.phone;
  if (member.plan !== undefined) payload.membershipType = member.plan;
  if (member.status !== undefined) {
    payload.status = member.status.toLowerCase() === 'active' ? 'active' : 'inactive';
  }
  return payload;
}

function trainerPayload(trainer: Partial<Trainer>): Record<string, unknown> {
  const payload: Record<string, unknown> = {};
  if (trainer.name !== undefined) payload.fullname = trainer.name;
  if (trainer.phone !== undefined) payload.phone = trainer.phone;
  if (trainer.specialty !== undefined) payload.specialization = trainer.specialty;
  if (trainer.status !== undefined) {
    payload.status = trainer.status.toLowerCase() === 'inactive' ? 'inactive' : 'active';
  }
  return payload;
}

function mapBackendTrainer(trainer: any): Trainer {
  return {
    id: trainer._id,
    name: trainer.fullname || trainer.name || 'Coach',
    specialty: trainer.specialization || trainer.specialty || 'Coaching',
    availability: trainer.availability || 'À définir',
    members: Number(trainer.members) || 0,
    phone: trainer.phone || '',
    rating: trainer.rating || '★ 5.0',
    initials: (trainer.fullname || trainer.name || 'C')
      .split(' ')
      .map((part: string) => part[0])
      .slice(0, 2)
      .join('')
      .toUpperCase(),
    status: trainer.status
  };
}

function mapBackendPayment(payment: any): Payment {
  const methods: Record<string, string> = {
    credit_card: 'Carte',
    debit_card: 'Carte',
    bank_transfer: 'Virement',
    cash: 'Espèces'
  };
  const statuses: Record<string, string> = {
    completed: 'Paid',
    pending: 'Pending',
    failed: 'Late'
  };
  const paymentDate = payment.paymentDate ? new Date(payment.paymentDate) : null;

  return {
    id: payment._id,
    ref: payment.transactionRef || payment._id,
    name: payment.name || 'Adhérent',
    plan: payment.plan || 'Abonnement',
    amountNum: Number(payment.amount) || 0,
    amount: `${Number(payment.amount) || 0} DT`,
    method: methods[payment.method] || payment.method,
    date: paymentDate?.toISOString().slice(0, 10) || '',
    dueDate: paymentDate?.toISOString().slice(0, 10) || '',
    status: statuses[payment.status] || payment.status
  };
}

function mapBackendClass(classSession: any): GymClass {
  const startTime = classSession.startTime ? new Date(classSession.startTime) : null;
  const endTime = classSession.endTime ? new Date(classSession.endTime) : null;
  const day = classSession.day || startTime?.toLocaleDateString('fr-FR', { weekday: 'long' }) || '';
  const timeSlot = startTime
    ? `${startTime.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })} - ${endTime?.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }) || ''}`
    : '';
  const status: Record<string, string> = {
    scheduled: 'Confirmed',
    completed: 'Completed',
    cancelled: 'Cancelled'
  };

  return {
    id: classSession._id,
    name: classSession.name,
    day,
    time: `${day} · ${timeSlot.split(' - ')[0] || ''}`,
    timeSlot,
    trainer: classSession.trainerName || 'Coach GymRat',
    room: classSession.room || 'Salle Principale',
    capacity: `${classSession.currentParticipants || 0} / ${classSession.capacity || 0}`,
    maxCapacity: classSession.capacity,
    registeredCount: classSession.currentParticipants || 0,
    status: status[classSession.status] || classSession.status
  };
}

// ==================== REQUEST GENERIQUE ====================

async function request<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const url = `${API_BASE_URL}${endpoint.startsWith('/') ? endpoint : `/${endpoint}`}`;

  const headers = new Headers(options.headers);
  headers.set('Accept', 'application/json');

  if (options.body && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  const token = localStorage.getItem('gymrat_token');

  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  let response: Response;

  try {
    response = await fetch(url, {
      ...options,
      headers,
    });
  } catch {
    throw new Error(
      'Impossible de contacter le backend. Vérifie que Express fonctionne sur le port 5000.'
    );
  }

  if (!response.ok) {
    const responseText = await response.text();
    let errorBody: { message?: string; error?: string } | null = null;
    try {
      errorBody = JSON.parse(responseText);
    } catch {
      errorBody = null;
    }

    throw new Error(
      errorBody?.message ||
        errorBody?.error ||
        `Erreur HTTP ${response.status} (${response.statusText}) sur ${options.method || 'GET'} ${endpoint}${responseText ? ` : ${responseText}` : ''}`
    );
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json() as Promise<T>;
}

// ==================== API GYMRAT ====================

export const api = {
  async testConnection(): Promise<{ message: string }> {
    return request('/api/test');
  },

  async getInitialData(): Promise<{
    members: Member[];
    gymData: GymData | null;
  } | null> {
    try {
      const members = await this.getMembers();

      return {
        members,
        gymData: null,
      };
    } catch (error) {
      console.error(
        'Erreur lors du chargement des données initiales :',
        error
      );
      return null;
    }
  },

  // ==================== MEMBRES ====================

  async getMembers(): Promise<Member[]> {
    const data = await request<any[]>('/users/member');

    if (!Array.isArray(data)) {
      return [];
    }

    console.log('Membres reçus de MongoDB :', data);

    return data.map(mapBackendMember);
  },

  async createMember(
    member: Partial<Member>
  ): Promise<{ success: boolean; member: Member }> {
    return request('/users/member', {
      method: 'POST',
      body: JSON.stringify(member),
    });
  },

  async updateMember(
    id: number | string,
    member: Partial<Member>
  ): Promise<Member> {
    if (!/^[\da-f]{24}$/i.test(String(id))) {
      throw new Error('Cet adhérent n’a pas d’identifiant MongoDB valide.');
    }
    const saved = await request<any>(`/users/member/${id}`, {
      method: 'PUT',
      body: JSON.stringify(memberPayload(member)),
    });
    return mapBackendMember(saved);
  },

  async deleteMember(id: number | string): Promise<void> {
    await request<void>(`/users/member/${id}`, {
      method: 'DELETE',
    });
  },

  async getTrainers(): Promise<Trainer[]> {
    const data = await request<any[]>('/users/trainer');
    return Array.isArray(data) ? data.map(mapBackendTrainer) : [];
  },

  async deleteTrainer(id: string): Promise<void> {
    await request<void>(`/users/trainer/${id}`, { method: 'DELETE' });
  },

  async updateTrainer(id: string, trainer: Partial<Trainer>): Promise<Trainer> {
    if (!/^[\da-f]{24}$/i.test(id)) {
      throw new Error('Ce coach n’a pas d’identifiant MongoDB valide.');
    }
    const saved = await request<any>(`/users/trainer/${id}`, {
      method: 'PUT',
      body: JSON.stringify(trainerPayload(trainer))
    });
    return mapBackendTrainer(saved);
  },

  // ==================== PAIEMENTS ====================

  async getPayments(): Promise<Payment[]> {
    const data = await request<any[]>('/payment');
    return Array.isArray(data) ? data.map(mapBackendPayment) : [];
  },

  async createPayment(payment: Partial<Payment>): Promise<Payment> {
    const saved = await request<any>('/payment', {
      method: 'POST',
      body: JSON.stringify({
        name: payment.name,
        plan: payment.plan,
        amount: payment.amountNum,
        method: payment.method === 'Virement'
          ? 'bank_transfer'
          : payment.method === 'Espèces' ? 'cash' : 'credit_card',
        status: payment.status === 'Pending' ? 'pending' : payment.status === 'Late' ? 'failed' : 'completed',
        paymentDate: payment.date,
        transactionRef: payment.ref
      })
    });
    return mapBackendPayment(saved);
  },

  async updatePayment(id: string, payment: Partial<Payment>): Promise<Payment> {
    const saved = await request<any>(`/payment/${id}`, {
      method: 'PUT',
      body: JSON.stringify({
        name: payment.name,
        plan: payment.plan,
        amount: payment.amountNum,
        method: payment.method === 'Virement'
          ? 'bank_transfer'
          : payment.method === 'Espèces' ? 'cash' : 'credit_card',
        status: payment.status === 'Pending' ? 'pending' : payment.status === 'Late' ? 'failed' : 'completed',
        paymentDate: payment.date,
        transactionRef: payment.ref
      })
    });
    return mapBackendPayment(saved);
  },

  async deletePayment(id: string): Promise<void> {
    await request<void>(`/payment/${id}`, { method: 'DELETE' });
  },

  async getClassSessions(): Promise<GymClass[]> {
    const data = await request<any[]>('/class-session');
    return Array.isArray(data) ? data.map(mapBackendClass) : [];
  },

  async createClassSession(classSession: Record<string, unknown>): Promise<GymClass> {
    const saved = await request<any>('/class-session', {
      method: 'POST',
      body: JSON.stringify(classSession)
    });
    return mapBackendClass(saved);
  },

  async updateClassSession(id: string, classSession: Record<string, unknown>): Promise<GymClass> {
    const saved = await request<any>(`/class-session/${id}`, {
      method: 'PUT',
      body: JSON.stringify(classSession)
    });
    return mapBackendClass(saved);
  },

  async deleteClassSession(id: string): Promise<void> {
    await request<void>(`/class-session/${id}`, { method: 'DELETE' });
  },

  // ==================== REQUÊTES GENERIQUES ====================

  get<T>(endpoint: string): Promise<T> {
    return request<T>(endpoint, {
      method: 'GET',
    });
  },

  post<T>(endpoint: string, body: unknown): Promise<T> {
    return request<T>(endpoint, {
      method: 'POST',
      body: JSON.stringify(body),
    });
  },

  put<T>(endpoint: string, body: unknown): Promise<T> {
    return request<T>(endpoint, {
      method: 'PUT',
      body: JSON.stringify(body),
    });
  },

  delete<T>(endpoint: string): Promise<T> {
    return request<T>(endpoint, {
      method: 'DELETE',
    });
  },
};
