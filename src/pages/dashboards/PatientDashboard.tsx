
import React from 'react';
import { CalendarDays, FileText, HeartPulse, CalendarRange } from 'lucide-react';
import { Button } from '@/components/ui/button';
import StatsCard from '@/components/dashboard/StatsCard';
import AppointmentsList from '@/components/dashboard/AppointmentsList';

// Mock appointments data
const mockAppointments = [
  {
    id: '1',
    patientName: 'John Smith',
    doctorName: 'Dr. Sarah Johnson',
    specialty: 'Cardiology',
    date: '2025-05-26',
    time: '09:30 AM',
    status: 'scheduled' as const
  },
  {
    id: '2',
    patientName: 'John Smith',
    doctorName: 'Dr. Robert Chen',
    specialty: 'Neurology',
    date: '2025-06-15',
    time: '11:15 AM',
    status: 'pending' as const
  },
  {
    id: '3',
    patientName: 'John Smith',
    doctorName: 'Dr. Sarah Johnson',
    specialty: 'Cardiology',
    date: '2025-04-10',
    time: '02:00 PM',
    status: 'completed' as const
  }
];

const PatientDashboard = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Patient Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome back, John. Manage your appointments and health records.
        </p>
      </div>
      
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard 
          title="Upcoming Appointments" 
          value="2" 
          description="Next: May 26, 2025"
          icon={<CalendarDays className="h-5 w-5" />}
        />
        <StatsCard 
          title="Medical Records" 
          value="8" 
          description="Last updated: 2 weeks ago"
          icon={<FileText className="h-5 w-5" />}
        />
        <StatsCard 
          title="Vital Stats" 
          value="Normal" 
          description="BP: 120/80, HR: 72"
          icon={<HeartPulse className="h-5 w-5" />}
        />
        <StatsCard 
          title="Last Visit" 
          value="Apr 10" 
          description="With Dr. Sarah Johnson"
          icon={<CalendarRange className="h-5 w-5" />}
        />
      </div>
      
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-medium">My Appointments</h2>
            <Button>Book New Appointment</Button>
          </div>
          
          <AppointmentsList
            appointments={mockAppointments}
            userRole="patient"
          />
        </div>
        
        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-card p-6 border border-border">
            <h3 className="text-lg font-medium mb-4">Recent Lab Results</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center py-2 border-b">
                <div>
                  <p className="font-medium">Blood Work Analysis</p>
                  <p className="text-xs text-muted-foreground">May 2, 2025</p>
                </div>
                <Button variant="ghost" size="sm">View</Button>
              </div>
              <div className="flex justify-between items-center py-2 border-b">
                <div>
                  <p className="font-medium">ECG Results</p>
                  <p className="text-xs text-muted-foreground">April 10, 2025</p>
                </div>
                <Button variant="ghost" size="sm">View</Button>
              </div>
              <div className="flex justify-between items-center py-2">
                <div>
                  <p className="font-medium">Cholesterol Panel</p>
                  <p className="text-xs text-muted-foreground">March 15, 2025</p>
                </div>
                <Button variant="ghost" size="sm">View</Button>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-card p-6 border border-border">
            <h3 className="text-lg font-medium mb-4">Medication Schedule</h3>
            <div className="space-y-3">
              <div className="bg-hmis-subtle rounded-lg p-3">
                <div className="flex justify-between">
                  <p className="font-medium">Lisinopril 10mg</p>
                  <span className="text-xs bg-hmis-primary/20 text-hmis-primary px-2 py-1 rounded-full">Daily</span>
                </div>
                <p className="text-xs text-muted-foreground mt-1">1 tablet, morning with food</p>
              </div>
              
              <div className="bg-hmis-subtle rounded-lg p-3">
                <div className="flex justify-between">
                  <p className="font-medium">Metformin 500mg</p>
                  <span className="text-xs bg-hmis-primary/20 text-hmis-primary px-2 py-1 rounded-full">Twice Daily</span>
                </div>
                <p className="text-xs text-muted-foreground mt-1">1 tablet, morning and evening with meals</p>
              </div>
            </div>
            <div className="mt-4 text-center">
              <Button variant="outline" size="sm">View Full Medication List</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientDashboard;
