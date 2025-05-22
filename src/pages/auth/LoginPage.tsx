
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { HeartPulse, Loader2, Hospital } from 'lucide-react';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login, isLoading, user, redirectToDashboard } = useAuth();

  // If user is already logged in, redirect to their dashboard
  useEffect(() => {
    if (user) {
      redirectToDashboard();
    }
  }, [user, redirectToDashboard]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await login(email, password);
    // No need to navigate here, the login function will handle the redirect
  };

  const handleDemoLogin = async (role: string) => {
    let email, password;
    switch (role) {
      case 'admin':
        email = 'admin@hmis.com';
        password = 'admin123';
        break;
      case 'doctor':
        email = 'doctor@hmis.com';
        password = 'doctor123';
        break;
      case 'receptionist':
        email = 'receptionist@hmis.com';
        password = 'reception123';
        break;
      case 'patient':
        email = 'patient@hmis.com';
        password = 'patient123';
        break;
      default:
        return;
    }
    
    await login(email, password);
    // No need to navigate here, the login function will handle the redirect
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-hmis-primary/10 to-background p-4">
      <div className="w-full max-w-md">
        <div className="flex items-center justify-center mb-8">
          <Hospital className="h-10 w-10 text-hmis-primary mr-2" />
          <div>
            <h1 className="text-2xl font-bold text-foreground">HMIS</h1>
            <p className="text-sm text-muted-foreground">Health Management Information System</p>
          </div>
        </div>
        
        <Card className="shadow-lg border-0">
          <CardHeader className="space-y-1">
            <CardTitle className="text-2xl font-bold text-center">Login</CardTitle>
            <CardDescription className="text-center">
              Enter your credentials to access your account
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your.email@example.com"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="hmis-input"
                />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password">Password</Label>
                  <Link 
                    to="/forgot-password" 
                    className="text-xs text-hmis-primary hover:underline"
                  >
                    Forgot password?
                  </Link>
                </div>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="hmis-input"
                />
              </div>
              <Button 
                type="submit" 
                className="w-full" 
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Signing in...
                  </>
                ) : (
                  'Sign In'
                )}
              </Button>
            </form>
          </CardContent>
          <CardFooter className="flex flex-col space-y-4">
            <div className="text-sm text-muted-foreground text-center w-full">
              Don't have an account? Contact administrator
            </div>
            
            <div className="w-full space-y-2">
              <p className="text-xs text-center text-muted-foreground">Demo Accounts</p>
              <div className="grid grid-cols-2 gap-2">
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => handleDemoLogin('admin')}
                  className="text-xs"
                >
                  Admin Demo
                </Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => handleDemoLogin('doctor')}
                  className="text-xs"
                >
                  Doctor Demo
                </Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => handleDemoLogin('receptionist')}
                  className="text-xs"
                >
                  Receptionist Demo
                </Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => handleDemoLogin('patient')}
                  className="text-xs"
                >
                  Patient Demo
                </Button>
              </div>
            </div>
          </CardFooter>
        </Card>
        
        <p className="mt-8 text-center text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} HMIS System - Course Code: 22CSE48
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
