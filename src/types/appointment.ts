
export type AppointmentStatus = 'scheduled' | 'pending' | 'cancelled' | 'completed';

export interface Appointment {
  id: string;
  patientName: string;
  doctorName?: string;
  specialty?: string;
  date: string;
  time: string;
  status: AppointmentStatus;
  reason?: string;
}
