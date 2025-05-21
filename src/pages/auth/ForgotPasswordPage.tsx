
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, Hospital, Loader2, MailCheck } from 'lucide-react';

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const { forgotPassword, isLoading } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const success = await forgotPassword(email);
    if (success) {
      setSubmitted(true);
    }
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
            <CardTitle className="text-2xl font-bold text-center">
              {submitted ? 'Check Your Email' : 'Forgot Password'}
            </CardTitle>
            <CardDescription className="text-center">
              {submitted 
                ? 'We have sent a password reset link to your email' 
                : 'Enter your email to receive a password reset link'}
            </CardDescription>
          </CardHeader>
          
          {submitted ? (
            <CardContent className="flex flex-col items-center py-8">
              <MailCheck className="h-16 w-16 text-hmis-primary mb-4" />
              <p className="text-center text-muted-foreground mb-4">
                If an account exists for {email}, you will receive a password reset link shortly.
              </p>
            </CardContent>
          ) : (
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
                <Button 
                  type="submit" 
                  className="w-full" 
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Sending instructions...
                    </>
                  ) : (
                    'Send Reset Instructions'
                  )}
                </Button>
              </form>
            </CardContent>
          )}
          
          <CardFooter>
            <Link 
              to="/login" 
              className="text-sm text-hmis-primary hover:underline flex items-center w-full justify-center"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Login
            </Link>
          </CardFooter>
        </Card>
        
        <p className="mt-8 text-center text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} HMIS System - Course Code: 22CSE48
        </p>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
