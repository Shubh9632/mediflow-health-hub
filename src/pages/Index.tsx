
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Hospital, ArrowRight } from 'lucide-react';

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-hmis-primary/5 to-background">
      {/* Hero Section */}
      <header className="bg-white shadow-sm">
        <div className="container mx-auto py-4 px-4 sm:px-6 flex justify-between items-center">
          <div className="flex items-center">
            <Hospital className="h-8 w-8 text-hmis-primary mr-2" />
            <span className="font-bold text-xl">HMIS</span>
          </div>
          <div className="flex items-center">
            <Button variant="ghost" onClick={() => navigate('/login')} className="text-hmis-primary">
              Log In
            </Button>
            <Button onClick={() => navigate('/login')} className="ml-4">
              Get Started
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-3xl md:text-5xl font-bold mb-6">
                Health Management Information System
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                A comprehensive platform for healthcare management and patient care.
                <br />Course Code: 22CSE48, Semester IV, March–June 2025
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Button size="lg" onClick={() => navigate('/login')}>
                  Login to System
                </Button>
              </div>
            </div>
          </div>
        </section>
        
        {/* Features Section */}
        <section className="py-12 bg-gray-50">
          <div className="container mx-auto px-4 sm:px-6">
            <h2 className="text-2xl font-bold text-center mb-12">Key Features</h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  title: "User Role Management",
                  description: "Role-based access control for admin, doctors, receptionists, and patients",
                  icon: "👥"
                },
                {
                  title: "Patient Records",
                  description: "Comprehensive patient information management and history tracking",
                  icon: "🏥"
                },
                {
                  title: "Appointment System",
                  description: "Efficient scheduling and management of patient appointments",
                  icon: "📅"
                },
                {
                  title: "Analytics Dashboard",
                  description: "Visualize healthcare data and trends with powerful analytics",
                  icon: "📊"
                }
              ].map((feature, i) => (
                <div key={i} className="bg-white p-6 rounded-2xl shadow-card">
                  <div className="text-4xl mb-4">{feature.icon}</div>
                  <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        
        {/* Tech Stack Section */}
        <section className="py-12">
          <div className="container mx-auto px-4 sm:px-6">
            <h2 className="text-2xl font-bold text-center mb-6">Technology Stack</h2>
            <p className="text-center text-muted-foreground mb-12">Built with modern technologies for performance and reliability</p>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-8 max-w-4xl mx-auto">
              {[
                { name: "React.js", icon: "⚛️" },
                { name: "Tailwind CSS", icon: "🎨" },
                { name: "Java", icon: "☕" },
                { name: "Spring Boot", icon: "🍃" },
                { name: "MySQL", icon: "🗄️" },
                { name: "REST APIs", icon: "🔄" }
              ].map((tech, i) => (
                <div key={i} className="flex flex-col items-center">
                  <div className="text-3xl mb-2">{tech.icon}</div>
                  <span className="text-sm font-medium">{tech.name}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      
      {/* Footer */}
      <footer className="bg-gray-100 py-8">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center">
            <p className="text-muted-foreground text-sm">
              &copy; {new Date().getFullYear()} Health Management Information System
              <br />
              Java-based Mini Project (Course Code: 22CSE48, Semester IV)
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
