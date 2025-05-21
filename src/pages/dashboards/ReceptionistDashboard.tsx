
import React from 'react';
import { CalendarDays, UserCheck, Clock, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import StatsCard from '@/components/dashboard/StatsCard';
import AppointmentsList from '@/components/dashboard/AppointmentsList';
import { toast } from 'sonner';
import { Appointment, AppointmentStatus } from '@/types/appointment';

// Mock appointments data
const mockAppointments: Appointment[] = [
  {
    id: '1',
    patientName: 'John Smith',
    doctorName: 'Dr. Sarah Johnson',
    specialty: 'Cardiology',
    date: '2025-05-22',
    time: '09:30 AM',
    status: 'scheduled',
    reason: 'Follow-up after medication change'
  },
  {
    id: '2',
    patientName: 'Emma Wilson',
    doctorName: 'Dr. Robert Chen',
    specialty: 'Neurology',
    date: '2025-05-22',
    time: '11:15 AM',
    status: 'pending',
    reason: 'MRI results review'
  },
  {
    id: '3',
    patientName: 'Michael Johnson',
    doctorName: 'Dr. Sarah Johnson',
    specialty: 'Cardiology',
    date: '2025-05-22',
    time: '02:00 PM',
    status: 'pending',
    reason: 'Chest pain evaluation'
  },
  {
    id: '4',
    patientName: 'Sophia Lee',
    doctorName: 'Dr. David Wang',
    specialty: 'Pediatrics',
    date: '2025-05-22',
    time: '03:30 PM',
    status: 'scheduled',
    reason: 'Annual checkup'
  }
];

const ReceptionistDashboard = () => {
  const [appointments, setAppointments] = React.useState<Appointment[]>(mockAppointments);

  const handleAppointmentAction = (appointmentId: string, action: 'approve' | 'cancel') => {
    setAppointments(prevAppointments =>
      prevAppointments.map(appointment => {
        if (appointment.id === appointmentId) {
          switch (action) {
            case 'approve':
              toast.success(`Appointment with ${appointment.patientName} approved`);
              return { ...appointment, status: 'scheduled' as AppointmentStatus };
            case 'cancel':
              toast.info(`Appointment with ${appointment.patientName} cancelled`);
              return { ...appointment, status: 'cancelled' as AppointmentStatus };
            default:
              return appointment;
          }
        }
        return appointment;
      })
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Receptionist Dashboard</h1>
        <p className="text-muted-foreground">
          Manage patient appointments and check-ins.
        </p>
      </div>
      
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard 
          title="Today's Appointments" 
          value="24" 
          description="4 awaiting check-in"
          icon={<CalendarDays className="h-5 w-5" />}
        />
        <StatsCard 
          title="Checked In" 
          value="16" 
          description="67% of appointments"
          icon={<UserCheck className="h-5 w-5" />}
          trend={{ value: 12, isPositive: true }}
        />
        <StatsCard 
          title="Average Wait Time" 
          value="14 min" 
          description="Slightly higher than usual"
          icon={<Clock className="h-5 w-5" />}
          trend={{ value: 5, isPositive: false }}
        />
        <StatsCard 
          title="Pending Approvals" 
          value="8" 
          description="Requires review"
          icon={<Calendar className="h-5 w-5" />}
        />
      </div>
      
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-medium">Today's Appointments</h2>
          <div className="flex space-x-2">
            <Button variant="outline" size="sm">
              <Calendar className="h-4 w-4 mr-2" />
              Schedule New
            </Button>
          </div>
        </div>
        
        <AppointmentsList
          appointments={appointments}
          userRole="receptionist"
          onAction={handleAppointmentAction}
        />
      </div>
      
      <div className="bg-white rounded-lg shadow-card p-6 border border-border">
        <h2 className="text-lg font-medium mb-4">Check-in Queue</h2>
        <div className="space-y-4">
          <div className="bg-secondary/50 p-4 rounded-lg flex items-center justify-between">
            <div>
              <p className="font-medium">John Smith</p>
              <p className="text-sm text-muted-foreground">Dr. Sarah Johnson (Cardiology) - 09:30 AM</p>
            </div>
            <Button>Check In</Button>
          </div>
          
          <div className="bg-secondary/50 p-4 rounded-lg flex items-center justify-between">
            <div>
              <p className="font-medium">Sophia Lee</p>
              <p className="text-sm text-muted-foreground">Dr. David Wang (Pediatrics) - 03:30 PM</p>
            </div>
            <Button>Check In</Button>
          </div>
          
          <div className="text-center p-4 text-muted-foreground text-sm">
            No more patients in the queue
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReceptionistDashboard;
