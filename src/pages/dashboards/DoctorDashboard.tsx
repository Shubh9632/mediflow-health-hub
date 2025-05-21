
import React from 'react';
import { CalendarDays, Users, Clock, CheckCircle2, XCircle } from 'lucide-react';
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
    date: '2025-05-22',
    time: '09:30 AM',
    status: 'scheduled',
    reason: 'Follow-up after medication change'
  },
  {
    id: '2',
    patientName: 'Emma Wilson',
    date: '2025-05-22',
    time: '11:15 AM',
    status: 'pending',
    reason: 'MRI results review'
  },
  {
    id: '3',
    patientName: 'Michael Johnson',
    date: '2025-05-22',
    time: '02:00 PM',
    status: 'pending',
    reason: 'Chest pain evaluation'
  }
];

const DoctorDashboard = () => {
  const [appointments, setAppointments] = React.useState<Appointment[]>(mockAppointments);

  const handleAppointmentAction = (appointmentId: string, action: 'approve' | 'cancel' | 'complete') => {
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
            case 'complete':
              toast.success(`Appointment with ${appointment.patientName} marked as completed`);
              return { ...appointment, status: 'completed' as AppointmentStatus };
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
        <h1 className="text-2xl font-bold tracking-tight">Doctor Dashboard</h1>
        <p className="text-muted-foreground">
          Manage your appointments and patient care.
        </p>
      </div>
      
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <StatsCard 
          title="Today's Appointments" 
          value="5" 
          description="2 pending approval"
          icon={<CalendarDays className="h-5 w-5" />}
        />
        <StatsCard 
          title="Total Patients" 
          value="128" 
          description="3 new this week"
          icon={<Users className="h-5 w-5" />}
        />
        <StatsCard 
          title="Average Wait Time" 
          value="12 min" 
          description="Improved from last week"
          icon={<Clock className="h-5 w-5" />}
          trend={{ value: 5, isPositive: true }}
        />
      </div>
      
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-medium">Today's Schedule</h2>
          <div className="flex space-x-2">
            <Button size="sm" variant="outline">
              <CalendarDays className="h-4 w-4 mr-2" />
              View Calendar
            </Button>
          </div>
        </div>
        
        <AppointmentsList
          appointments={appointments}
          userRole="doctor"
          onAction={handleAppointmentAction}
        />
      </div>
      
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="bg-white rounded-lg shadow-card p-6 border border-border">
          <h3 className="text-lg font-medium mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-4">
            <Button variant="outline" className="h-auto py-4 flex flex-col items-center">
              <CheckCircle2 className="h-6 w-6 mb-2" />
              <span>View Lab Results</span>
            </Button>
            <Button variant="outline" className="h-auto py-4 flex flex-col items-center">
              <XCircle className="h-6 w-6 mb-2" />
              <span>Update Notes</span>
            </Button>
            <Button variant="outline" className="h-auto py-4 flex flex-col items-center">
              <Users className="h-6 w-6 mb-2" />
              <span>Patient Records</span>
            </Button>
            <Button variant="outline" className="h-auto py-4 flex flex-col items-center">
              <CalendarDays className="h-6 w-6 mb-2" />
              <span>Schedule Meeting</span>
            </Button>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-card p-6 border border-border">
          <h3 className="text-lg font-medium mb-4">Recent Patient Notes</h3>
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="font-medium">John Smith</span>
                <span className="text-xs text-muted-foreground">2 days ago</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Blood pressure stable at 120/80. Continue current medication and follow up in 3 months.
              </p>
            </div>
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="font-medium">Emma Wilson</span>
                <span className="text-xs text-muted-foreground">5 days ago</span>
              </div>
              <p className="text-sm text-muted-foreground">
                MRI shows improvement. Reduced pain medication and recommended physical therapy twice weekly.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorDashboard;
