
import React, { createContext, useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from '@/components/ui/sonner';

// Define user roles
export type UserRole = 'admin' | 'doctor' | 'receptionist' | 'patient';

// Define user type
export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

// Mock users for demo
const MOCK_USERS = [
  {
    id: '1',
    email: 'admin@hmis.com',
    password: 'admin123',
    name: 'Admin User',
    role: 'admin' as UserRole,
    avatar: '/assets/avatars/admin-avatar.jpg',
  },
  {
    id: '2',
    email: 'doctor@hmis.com',
    password: 'doctor123',
    name: 'Dr. Sarah Johnson',
    role: 'doctor' as UserRole,
    avatar: '/assets/avatars/doctor-avatar.jpg',
    specialty: 'Cardiology'
  },
  {
    id: '3',
    email: 'receptionist@hmis.com',
    password: 'reception123',
    name: 'Maya Patel',
    role: 'receptionist' as UserRole,
    avatar: '/assets/avatars/receptionist-avatar.jpg',
  },
  {
    id: '4',
    email: 'patient@hmis.com',
    password: 'patient123',
    name: 'John Smith',
    role: 'patient' as UserRole,
    avatar: '/assets/avatars/patient-avatar.jpg',
  },
];

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
  forgotPassword: (email: string) => Promise<boolean>;
  redirectToDashboard: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  // Check for existing session on load
  useEffect(() => {
    const storedUser = localStorage.getItem('hmis_user');
    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser);
        setUser(parsedUser);
        // Redirect to appropriate dashboard if on login page
        if (window.location.pathname === '/login') {
          redirectToDashboardBasedOnRole(parsedUser.role);
        }
      } catch (error) {
        console.error('Failed to parse stored user:', error);
        localStorage.removeItem('hmis_user');
      }
    }
    setIsLoading(false);
  }, []);

  const redirectToDashboardBasedOnRole = (role: UserRole) => {
    switch (role) {
      case 'admin':
        navigate('/admin');
        break;
      case 'doctor':
        navigate('/doctor');
        break;
      case 'receptionist':
        navigate('/receptionist');
        break;
      case 'patient':
        navigate('/patient');
        break;
      default:
        navigate('/login');
    }
  };

  const redirectToDashboard = () => {
    if (user) {
      redirectToDashboardBasedOnRole(user.role);
    }
  };

  const login = async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true);
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const foundUser = MOCK_USERS.find(
      (u) => u.email === email && u.password === password
    );
    
    if (foundUser) {
      // Remove password before storing
      const { password, ...userWithoutPassword } = foundUser;
      setUser(userWithoutPassword);
      localStorage.setItem('hmis_user', JSON.stringify(userWithoutPassword));
      toast.success(`Welcome back, ${userWithoutPassword.name}!`);
      setIsLoading(false);
      
      // Redirect to role-specific dashboard
      redirectToDashboardBasedOnRole(userWithoutPassword.role);
      return true;
    }
    
    setIsLoading(false);
    toast.error('Invalid email or password');
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('hmis_user');
    navigate('/login');
    toast.info('Logged out successfully');
  };

  const forgotPassword = async (email: string): Promise<boolean> => {
    setIsLoading(true);
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const userExists = MOCK_USERS.some((u) => u.email === email);
    
    setIsLoading(false);
    
    if (userExists) {
      toast.success('Password reset instructions sent to your email');
      return true;
    } else {
      toast.error('No account found with that email');
      return false;
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isLoading, forgotPassword, redirectToDashboard }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
