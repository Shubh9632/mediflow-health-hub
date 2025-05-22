
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import { useAuth } from "./context/AuthContext";

// Layouts
import DashboardLayout from "./components/layout/DashboardLayout";

// Auth Pages
import LoginPage from "./pages/auth/LoginPage";
import ForgotPasswordPage from "./pages/auth/ForgotPasswordPage";

// Admin Routes
import AdminDashboard from "./pages/dashboards/AdminDashboard";
import PatientsManagement from "./pages/patients/PatientsManagement";
import AppointmentsManagement from "./pages/appointments/AppointmentsManagement";

// Doctor Routes
import DoctorDashboard from "./pages/dashboards/DoctorDashboard";

// Receptionist Routes
import ReceptionistDashboard from "./pages/dashboards/ReceptionistDashboard";

// Patient Routes
import PatientDashboard from "./pages/dashboards/PatientDashboard";

// NotFound
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

// Root redirect component
const RootRedirect = () => {
  const { user } = useAuth();
  
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  
  switch (user.role) {
    case 'admin':
      return <Navigate to="/admin" replace />;
    case 'doctor':
      return <Navigate to="/doctor" replace />;
    case 'receptionist':
      return <Navigate to="/receptionist" replace />;
    case 'patient':
      return <Navigate to="/patient" replace />;
    default:
      return <Navigate to="/login" replace />;
  }
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <BrowserRouter>
        <AuthProvider>
          <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />

            {/* Redirect root based on user role */}
            <Route path="/" element={<RootRedirect />} />

            {/* Protected Admin Routes */}
            <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
              <Route element={<DashboardLayout />}>
                <Route path="/admin" element={<AdminDashboard />} />
                <Route path="/admin/patients" element={<PatientsManagement />} />
                <Route path="/admin/appointments" element={<AppointmentsManagement />} />
                <Route path="/admin/doctors" element={<PatientsManagement />} />
                <Route path="/admin/analytics" element={<AdminDashboard />} />
                <Route path="/admin/settings" element={<AdminDashboard />} />
              </Route>
            </Route>

            {/* Protected Doctor Routes */}
            <Route element={<ProtectedRoute allowedRoles={['doctor']} />}>
              <Route element={<DashboardLayout />}>
                <Route path="/doctor" element={<DoctorDashboard />} />
                <Route path="/doctor/appointments" element={<AppointmentsManagement />} />
                <Route path="/doctor/patients" element={<PatientsManagement />} />
                <Route path="/doctor/medical-records" element={<DoctorDashboard />} />
              </Route>
            </Route>

            {/* Protected Receptionist Routes */}
            <Route element={<ProtectedRoute allowedRoles={['receptionist']} />}>
              <Route element={<DashboardLayout />}>
                <Route path="/receptionist" element={<ReceptionistDashboard />} />
                <Route path="/receptionist/appointments" element={<AppointmentsManagement />} />
                <Route path="/receptionist/patients" element={<PatientsManagement />} />
                <Route path="/receptionist/check-in" element={<ReceptionistDashboard />} />
              </Route>
            </Route>

            {/* Protected Patient Routes */}
            <Route element={<ProtectedRoute allowedRoles={['patient']} />}>
              <Route element={<DashboardLayout />}>
                <Route path="/patient" element={<PatientDashboard />} />
                <Route path="/patient/appointments" element={<AppointmentsManagement />} />
                <Route path="/patient/medical-records" element={<PatientDashboard />} />
                <Route path="/patient/profile" element={<PatientDashboard />} />
              </Route>
            </Route>

            {/* Catch All */}
            <Route path="*" element={<NotFound />} />
          </Routes>
          
          <Toaster />
          <Sonner />
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
