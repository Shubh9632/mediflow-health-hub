
import React from 'react';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Calendar, Clock, CheckCircle2, XCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

// Define appointment types
type AppointmentStatus = 'scheduled' | 'completed' | 'cancelled' | 'pending';

interface Appointment {
  id: string;
  patientName: string;
  doctorName?: string;
  specialty?: string;
  date: string;
  time: string;
  status: AppointmentStatus;
  reason?: string;
}

interface AppointmentsListProps {
  appointments: Appointment[];
  userRole: 'admin' | 'doctor' | 'receptionist' | 'patient';
  onAction?: (appointmentId: string, action: 'approve' | 'cancel' | 'complete') => void;
}

const AppointmentsList: React.FC<AppointmentsListProps> = ({
  appointments,
  userRole,
  onAction
}) => {
  const getStatusBadge = (status: AppointmentStatus) => {
    switch (status) {
      case 'scheduled':
        return <Badge className="bg-hmis-primary">Scheduled</Badge>;
      case 'completed':
        return <Badge className="bg-hmis-success">Completed</Badge>;
      case 'cancelled':
        return <Badge variant="destructive">Cancelled</Badge>;
      case 'pending':
        return <Badge variant="outline" className="text-hmis-warning">Pending</Badge>;
      default:
        return null;
    }
  };

  return (
    <div className="rounded-lg overflow-hidden border border-border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Patient</TableHead>
            {(userRole === 'admin' || userRole === 'patient') && <TableHead>Doctor</TableHead>}
            {(userRole === 'admin' || userRole === 'receptionist') && <TableHead>Specialty</TableHead>}
            <TableHead>Date</TableHead>
            <TableHead>Time</TableHead>
            <TableHead>Status</TableHead>
            {(userRole !== 'patient') && <TableHead>Reason</TableHead>}
            {(userRole === 'doctor' || userRole === 'receptionist') && <TableHead>Actions</TableHead>}
          </TableRow>
        </TableHeader>
        <TableBody>
          {appointments.length > 0 ? (
            appointments.map((appointment) => (
              <TableRow key={appointment.id}>
                <TableCell className="font-medium">{appointment.patientName}</TableCell>
                {(userRole === 'admin' || userRole === 'patient') && (
                  <TableCell>{appointment.doctorName}</TableCell>
                )}
                {(userRole === 'admin' || userRole === 'receptionist') && (
                  <TableCell>{appointment.specialty}</TableCell>
                )}
                <TableCell>
                  <div className="flex items-center">
                    <Calendar className="h-4 w-4 mr-1 text-muted-foreground" />
                    {appointment.date}
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 mr-1 text-muted-foreground" />
                    {appointment.time}
                  </div>
                </TableCell>
                <TableCell>{getStatusBadge(appointment.status)}</TableCell>
                {(userRole !== 'patient') && (
                  <TableCell className="max-w-[200px] truncate">{appointment.reason}</TableCell>
                )}
                {(userRole === 'doctor' || userRole === 'receptionist') && (
                  <TableCell>
                    <div className="flex items-center gap-2">
                      {appointment.status === 'pending' && (
                        <>
                          <Button
                            size="sm"
                            variant="outline"
                            className="border-hmis-success text-hmis-success hover:bg-hmis-success/10 hover:text-hmis-success"
                            onClick={() => onAction?.(appointment.id, 'approve')}
                          >
                            <CheckCircle2 className="h-4 w-4 mr-1" />
                            Approve
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="border-hmis-danger text-hmis-danger hover:bg-hmis-danger/10 hover:text-hmis-danger"
                            onClick={() => onAction?.(appointment.id, 'cancel')}
                          >
                            <XCircle className="h-4 w-4 mr-1" />
                            Cancel
                          </Button>
                        </>
                      )}
                      {appointment.status === 'scheduled' && userRole === 'doctor' && (
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-hmis-success text-hmis-success hover:bg-hmis-success/10 hover:text-hmis-success"
                          onClick={() => onAction?.(appointment.id, 'complete')}
                        >
                          <CheckCircle2 className="h-4 w-4 mr-1" />
                          Complete
                        </Button>
                      )}
                    </div>
                  </TableCell>
                )}
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={8} className="text-center h-24">
                <p className="text-muted-foreground">No appointments found</p>
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
};

export default AppointmentsList;
