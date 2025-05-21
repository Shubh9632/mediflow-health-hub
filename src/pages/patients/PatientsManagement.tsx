
import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/button';
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogFooter, 
  DialogHeader, 
  DialogTitle 
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { PersonAdd, UserPlus } from 'lucide-react';
import PatientsList, { Patient } from '@/components/patients/PatientsList';

// Mock patients data
const mockPatients: Patient[] = [
  {
    id: '1',
    name: 'John Smith',
    dob: '1985-08-12',
    gender: 'male',
    contactNumber: '+1 (555) 123-4567',
    email: 'john.smith@example.com',
    bloodGroup: 'A+',
    allergies: ['Penicillin', 'Dust'],
    chronicIllnesses: ['Hypertension'],
    lastVisit: '2025-04-10'
  },
  {
    id: '2',
    name: 'Emma Wilson',
    dob: '1992-03-24',
    gender: 'female',
    contactNumber: '+1 (555) 234-5678',
    email: 'emma.wilson@example.com',
    bloodGroup: 'O-',
    allergies: ['Nuts'],
    chronicIllnesses: [],
    lastVisit: '2025-05-02'
  },
  {
    id: '3',
    name: 'Michael Johnson',
    dob: '1978-11-05',
    gender: 'male',
    contactNumber: '+1 (555) 345-6789',
    email: 'michael.j@example.com',
    bloodGroup: 'B+',
    allergies: [],
    chronicIllnesses: ['Diabetes Type 2', 'Asthma'],
    lastVisit: '2025-03-18'
  },
  {
    id: '4',
    name: 'Sophia Lee',
    dob: '2020-06-17',
    gender: 'female',
    contactNumber: '+1 (555) 456-7890',
    email: 'sophia.parent@example.com',
    bloodGroup: 'AB+',
    allergies: ['Pollen'],
    chronicIllnesses: [],
    lastVisit: '2025-05-15'
  }
];

const PatientsManagement = () => {
  const { user } = useAuth();
  const [patients, setPatients] = useState(mockPatients);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [newPatientForm, setNewPatientForm] = useState({
    name: '',
    dob: '',
    gender: 'male',
    contactNumber: '',
    email: '',
    bloodGroup: '',
  });
  const { toast } = useToast();

  if (!user) return null;

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setNewPatientForm(prev => ({ ...prev, [name]: value }));
  };

  const handleAddPatient = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newPatient: Patient = {
      id: `${patients.length + 1}`,
      name: newPatientForm.name,
      dob: newPatientForm.dob,
      gender: newPatientForm.gender as 'male' | 'female' | 'other',
      contactNumber: newPatientForm.contactNumber,
      email: newPatientForm.email,
      bloodGroup: newPatientForm.bloodGroup,
      allergies: [],
      chronicIllnesses: [],
    };
    
    setPatients(prev => [...prev, newPatient]);
    setIsAddDialogOpen(false);
    toast({
      title: "Success",
      description: `Patient ${newPatientForm.name} has been added.`,
    });
    
    // Reset form
    setNewPatientForm({
      name: '',
      dob: '',
      gender: 'male',
      contactNumber: '',
      email: '',
      bloodGroup: '',
    });
  };

  const handleViewPatient = (patientId: string) => {
    // This would navigate to patient detail page in a real app
    toast({
      title: "View Patient",
      description: `Viewing details for patient ID: ${patientId}`,
    });
  };

  const handleEditPatient = (patientId: string) => {
    // This would open an edit dialog or navigate to edit page in a real app
    toast({
      title: "Edit Patient",
      description: `Editing patient ID: ${patientId}`,
    });
  };

  const handleDeletePatient = (patientId: string) => {
    // This would show a confirmation dialog in a real app
    setPatients(prev => prev.filter(patient => patient.id !== patientId));
    toast({
      title: "Patient Deleted",
      description: `Patient ID: ${patientId} has been removed.`,
      variant: "destructive",
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Patients Management</h1>
          <p className="text-muted-foreground">
            View and manage patient records.
          </p>
        </div>
        
        {(user.role === 'admin' || user.role === 'doctor') && (
          <Button onClick={() => setIsAddDialogOpen(true)}>
            <UserPlus className="h-4 w-4 mr-2" />
            Add Patient
          </Button>
        )}
      </div>
      
      <PatientsList 
        patients={patients}
        userRole={user.role as 'admin' | 'doctor' | 'receptionist'}
        onViewPatient={handleViewPatient}
        onEditPatient={handleEditPatient}
        onDeletePatient={handleDeletePatient}
      />
      
      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Add New Patient</DialogTitle>
            <DialogDescription>
              Enter the patient's information below to create a new patient record.
            </DialogDescription>
          </DialogHeader>
          
          <form onSubmit={handleAddPatient} className="space-y-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  name="name"
                  placeholder="John Smith"
                  value={newPatientForm.name}
                  onChange={handleFormChange}
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="dob">Date of Birth</Label>
                <Input
                  id="dob"
                  name="dob"
                  type="date"
                  value={newPatientForm.dob}
                  onChange={handleFormChange}
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="gender">Gender</Label>
                <select
                  id="gender"
                  name="gender"
                  value={newPatientForm.gender}
                  onChange={handleFormChange}
                  className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  required
                >
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="bloodGroup">Blood Group</Label>
                <Input
                  id="bloodGroup"
                  name="bloodGroup"
                  placeholder="A+, B-, etc."
                  value={newPatientForm.bloodGroup}
                  onChange={handleFormChange}
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="contactNumber">Contact Number</Label>
                <Input
                  id="contactNumber"
                  name="contactNumber"
                  placeholder="+1 (555) 123-4567"
                  value={newPatientForm.contactNumber}
                  onChange={handleFormChange}
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="patient@example.com"
                  value={newPatientForm.email}
                  onChange={handleFormChange}
                  required
                />
              </div>
            </div>
            
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">Add Patient</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default PatientsManagement;
