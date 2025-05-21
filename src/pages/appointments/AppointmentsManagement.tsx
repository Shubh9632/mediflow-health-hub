import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { CalendarPlus, Calendar, Filter, RefreshCcw } from 'lucide-react';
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
    status: 'completed',
    reason: 'MRI results review'
  },
  {
    id: '3',
    patientName: 'Michael Johnson',
    doctorName: 'Dr. Sarah Johnson',
    specialty: 'Cardiology',
    date: '2025-05-23',
    time: '02:00 PM',
    status: 'pending',
    reason: 'Chest pain evaluation'
  },
  {
    id: '4',
    patientName: 'Sophia Lee',
    doctorName: 'Dr. David Wang',
    specialty: 'Pediatrics',
    date: '2025-05-25',
    time: '10:00 AM',
    status: 'scheduled',
    reason: 'Annual checkup'
  },
  {
    id: '5',
    patientName: 'James Wilson',
    doctorName: 'Dr. Maria Garcia',
    specialty: 'Dermatology',
    date: '2025-05-26',
    time: '01:30 PM',
    status: 'scheduled',
    reason: 'Skin rash examination'
  }
];

// Mock doctors data
const mockDoctors = [
  { id: '1', name: 'Dr. Sarah Johnson', specialty: 'Cardiology' },
  { id: '2', name: 'Dr. Robert Chen', specialty: 'Neurology' },
  { id: '3', name: 'Dr. David Wang', specialty: 'Pediatrics' },
  { id: '4', name: 'Dr. Maria Garcia', specialty: 'Dermatology' }
];

// Mock patients data
const mockPatients = [
  { id: '1', name: 'John Smith' },
  { id: '2', name: 'Emma Wilson' },
  { id: '3', name: 'Michael Johnson' },
  { id: '4', name: 'Sophia Lee' },
  { id: '5', name: 'James Wilson' }
];

const AppointmentsManagement = () => {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState<Appointment[]>(mockAppointments);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [newAppointmentForm, setNewAppointmentForm] = useState({
    patientId: '',
    doctorId: '',
    date: '',
    time: '',
    reason: '',
  });
  const { toast: uiToast } = useToast();

  if (!user) return null;

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setNewAppointmentForm(prev => ({ ...prev, [name]: value }));
  };

  const handleAddAppointment = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Find patient and doctor
    const patient = mockPatients.find(p => p.id === newAppointmentForm.patientId);
    const doctor = mockDoctors.find(d => d.id === newAppointmentForm.doctorId);
    
    if (!patient || !doctor) {
      uiToast({
        title: "Error",
        description: "Please select both patient and doctor",
        variant: "destructive",
      });
      return;
    }
    
    const newAppointment = {
      id: `${appointments.length + 1}`,
      patientName: patient.name,
      doctorName: doctor.name,
      specialty: doctor.specialty,
      date: newAppointmentForm.date,
      time: newAppointmentForm.time,
      status: 'pending' as AppointmentStatus,
      reason: newAppointmentForm.reason
    };
    
    setAppointments(prev => [...prev, newAppointment]);
    setIsAddDialogOpen(false);
    toast.success("Appointment scheduled successfully");
    
    // Reset form
    setNewAppointmentForm({
      patientId: '',
      doctorId: '',
      date: '',
      time: '',
      reason: '',
    });
  };

  const handleAppointmentAction = (appointmentId: string, action: 'approve' | 'cancel' | 'complete') => {
    setAppointments(prevAppointments =>
      prevAppointments.map(appointment => {
        if (appointment.id === appointmentId) {
          switch (action) {
            case 'approve':
              toast.success(`Appointment approved`);
              return { ...appointment, status: 'scheduled' as AppointmentStatus };
            case 'cancel':
              toast.info(`Appointment cancelled`);
              return { ...appointment, status: 'cancelled' as AppointmentStatus };
            case 'complete':
              toast.success(`Appointment marked as completed`);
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
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Appointments</h1>
          <p className="text-muted-foreground">
            Manage and schedule patient appointments.
          </p>
        </div>
        
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm">
            <Filter className="h-4 w-4 mr-2" />
            Filter
          </Button>
          <Button variant="outline" size="sm">
            <RefreshCcw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
          <Button onClick={() => setIsAddDialogOpen(true)}>
            <CalendarPlus className="h-4 w-4 mr-2" />
            Schedule Appointment
          </Button>
        </div>
      </div>
      
      <div className="bg-white rounded-lg shadow-card border border-border p-4">
        <div className="flex items-center gap-2 mb-4">
          <Calendar className="h-5 w-5 text-hmis-primary" />
          <h2 className="text-lg font-medium">All Appointments</h2>
        </div>
        
        <AppointmentsList
          appointments={appointments}
          userRole={user.role as any}
          onAction={handleAppointmentAction}
        />
      </div>
      
      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent className="sm:max-w-[550px]">
          <DialogHeader>
            <DialogTitle>Schedule New Appointment</DialogTitle>
            <DialogDescription>
              Enter appointment details to schedule a new appointment.
            </DialogDescription>
          </DialogHeader>
          
          <form onSubmit={handleAddAppointment} className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="patientId">Patient</Label>
              <select
                id="patientId"
                name="patientId"
                value={newAppointmentForm.patientId}
                onChange={handleFormChange}
                className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                required
              >
                <option value="">Select Patient</option>
                {mockPatients.map((patient) => (
                  <option key={patient.id} value={patient.id}>
                    {patient.name}
                  </option>
                ))}
              </select>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="doctorId">Doctor</Label>
              <select
                id="doctorId"
                name="doctorId"
                value={newAppointmentForm.doctorId}
                onChange={handleFormChange}
                className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                required
              >
                <option value="">Select Doctor</option>
                {mockDoctors.map((doctor) => (
                  <option key={doctor.id} value={doctor.id}>
                    {doctor.name} - {doctor.specialty}
                  </option>
                ))}
              </select>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="date">Date</Label>
                <Input
                  id="date"
                  name="date"
                  type="date"
                  value={newAppointmentForm.date}
                  onChange={handleFormChange}
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="time">Time</Label>
                <Input
                  id="time"
                  name="time"
                  type="time"
                  value={newAppointmentForm.time}
                  onChange={handleFormChange}
                  required
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="reason">Reason for Appointment</Label>
              <textarea
                id="reason"
                name="reason"
                placeholder="Describe the reason for the appointment"
                value={newAppointmentForm.reason}
                onChange={handleFormChange}
                className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 min-h-[100px]"
                required
              />
            </div>
            
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">Schedule Appointment</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AppointmentsManagement;
