
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent } from '@/components/ui/sheet';
import { useIsMobile } from '@/hooks/use-mobile';
import { 
  Home, Users, Calendar, FileText, 
  PieChart, UserCog, Settings, LogOut, 
  X, Clock, HeartPulse, User, Stethoscope
} from 'lucide-react';

interface NavItemProps {
  to: string;
  icon: React.ReactNode;
  label: string;
  active: boolean;
}

const NavItem: React.FC<NavItemProps> = ({ to, icon, label, active }) => {
  return (
    <Link
      to={to}
      className={cn(
        "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-all",
        active 
          ? "bg-sidebar-accent text-sidebar-accent-foreground" 
          : "text-sidebar-foreground/80 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
      )}
    >
      {icon}
      <span>{label}</span>
    </Link>
  );
};

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ open, onClose }) => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const isMobile = useIsMobile();
  
  if (!user) return null;

  const getNavItems = () => {
    switch (user.role) {
      case 'admin':
        return [
          { to: '/admin', icon: <Home className="h-4 w-4" />, label: 'Dashboard' },
          { to: '/admin/patients', icon: <Users className="h-4 w-4" />, label: 'Patients' },
          { to: '/admin/doctors', icon: <Stethoscope className="h-4 w-4" />, label: 'Doctors' },
          { to: '/admin/appointments', icon: <Calendar className="h-4 w-4" />, label: 'Appointments' },
          { to: '/admin/analytics', icon: <PieChart className="h-4 w-4" />, label: 'Analytics' },
          { to: '/admin/settings', icon: <Settings className="h-4 w-4" />, label: 'Settings' },
        ];
      
      case 'doctor':
        return [
          { to: '/doctor', icon: <Home className="h-4 w-4" />, label: 'Dashboard' },
          { to: '/doctor/appointments', icon: <Calendar className="h-4 w-4" />, label: 'Appointments' },
          { to: '/doctor/patients', icon: <Users className="h-4 w-4" />, label: 'My Patients' },
          { to: '/doctor/medical-records', icon: <FileText className="h-4 w-4" />, label: 'Records' },
        ];
      
      case 'receptionist':
        return [
          { to: '/receptionist', icon: <Home className="h-4 w-4" />, label: 'Dashboard' },
          { to: '/receptionist/appointments', icon: <Calendar className="h-4 w-4" />, label: 'Appointments' },
          { to: '/receptionist/patients', icon: <Users className="h-4 w-4" />, label: 'Patients' },
          { to: '/receptionist/check-in', icon: <Clock className="h-4 w-4" />, label: 'Check-in' },
        ];
      
      case 'patient':
        return [
          { to: '/patient', icon: <Home className="h-4 w-4" />, label: 'Dashboard' },
          { to: '/patient/appointments', icon: <Calendar className="h-4 w-4" />, label: 'My Appointments' },
          { to: '/patient/medical-records', icon: <FileText className="h-4 w-4" />, label: 'Medical Records' },
          { to: '/patient/profile', icon: <User className="h-4 w-4" />, label: 'My Profile' },
        ];
      
      default:
        return [];
    }
  };

  const navItems = getNavItems();

  const sidebarContent = (
    <>
      <div className="flex items-center gap-2 px-4 py-4">
        <HeartPulse className="h-8 w-8 text-white" />
        <div className="flex flex-col">
          <span className="font-bold text-lg text-white">HMIS</span>
          <span className="text-xs text-white/70">Health Management</span>
        </div>
        {isMobile && (
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={onClose}
            className="ml-auto text-white"
          >
            <X className="h-5 w-5" />
          </Button>
        )}
      </div>

      <div className="px-3 py-2">
        <div className="mb-4 px-4 py-2 bg-sidebar-accent/30 rounded-lg">
          <div className="text-xs text-white/70 mb-1">Signed in as</div>
          <div className="font-medium text-sm text-white">{user.name}</div>
          <div className="text-xs text-white/70 capitalize mt-1">{user.role}</div>
        </div>

        <nav className="space-y-1 mb-6">
          {navItems.map((item) => (
            <NavItem
              key={item.to}
              to={item.to}
              icon={item.icon}
              label={item.label}
              active={location.pathname === item.to}
            />
          ))}
        </nav>
      </div>

      <div className="mt-auto px-3 py-4">
        <Button 
          variant="ghost" 
          className="w-full justify-start text-sidebar-foreground/80 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
          onClick={logout}
        >
          <LogOut className="mr-2 h-4 w-4" />
          Logout
        </Button>
      </div>
    </>
  );

  return (
    <>
      {isMobile ? (
        <Sheet open={open} onOpenChange={onClose}>
          <SheetContent 
            side="left" 
            className="w-64 p-0 bg-sidebar text-sidebar-foreground border-r border-sidebar-border"
          >
            {sidebarContent}
          </SheetContent>
        </Sheet>
      ) : (
        <aside
          className={cn(
            "bg-sidebar text-sidebar-foreground border-r border-sidebar-border",
            "transition-all duration-300 ease-in-out",
            open ? "w-64" : "w-0"
          )}
        >
          {open && (
            <div className="h-full flex flex-col">
              {sidebarContent}
            </div>
          )}
        </aside>
      )}
    </>
  );
};

export default Sidebar;
