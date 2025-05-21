
import React from 'react';
import { CalendarDays, Users, Activity, User, PieChart } from 'lucide-react';
import StatsCard from '@/components/dashboard/StatsCard';
import AppointmentsList from '@/components/dashboard/AppointmentsList';

// Mock appointments data
const mockAppointments = [
  {
    id: '1',
    patientName: 'John Smith',
    doctorName: 'Dr. Sarah Johnson',
    specialty: 'Cardiology',
    date: '2025-05-22',
    time: '09:30 AM',
    status: 'scheduled' as const,
    reason: 'Follow-up after medication change'
  },
  {
    id: '2',
    patientName: 'Emma Wilson',
    doctorName: 'Dr. Robert Chen',
    specialty: 'Neurology',
    date: '2025-05-22',
    time: '11:15 AM',
    status: 'completed' as const,
    reason: 'MRI results review'
  },
  {
    id: '3',
    patientName: 'Michael Johnson',
    doctorName: 'Dr. Sarah Johnson',
    specialty: 'Cardiology',
    date: '2025-05-23',
    time: '02:00 PM',
    status: 'pending' as const,
    reason: 'Chest pain evaluation'
  }
];

const AdminDashboard = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Admin Dashboard</h1>
        <p className="text-muted-foreground">
          Overview of hospital activity and key metrics.
        </p>
      </div>
      
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard 
          title="Total Patients" 
          value="2,456" 
          description="78 new this month"
          icon={<Users className="h-5 w-5" />}
          trend={{ value: 12, isPositive: true }}
        />
        <StatsCard 
          title="Today's Appointments" 
          value="42" 
          description="8 pending approval"
          icon={<CalendarDays className="h-5 w-5" />}
        />
        <StatsCard 
          title="Active Doctors" 
          value="18" 
          description="2 on leave today"
          icon={<User className="h-5 w-5" />}
          trend={{ value: 5, isPositive: false }}
        />
        <StatsCard 
          title="Department Activity" 
          value="High" 
          description="Cardiology most active"
          icon={<Activity className="h-5 w-5" />}
        />
      </div>
      
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-medium">Recent Appointments</h2>
          </div>
          <AppointmentsList
            appointments={mockAppointments}
            userRole="admin"
          />
        </div>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-medium">Analytics</h2>
          </div>
          <div className="bg-white rounded-lg shadow-card aspect-[4/3] flex flex-col items-center justify-center border border-border">
            <PieChart className="h-16 w-16 text-hmis-primary mb-2" />
            <p className="text-muted-foreground text-sm">
              Analytics charts will appear here
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
