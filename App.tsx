
import React, { useState, useCallback, useMemo } from 'react';
import Header from './components/Header';
import BottomNav from './components/BottomNav';
import LoginScreen from './components/LoginScreen';
import Dashboard from './components/Dashboard';
import ReportForm from './components/ReportForm';
import ReportsList from './components/ReportsList';
import GarbageSchedule from './components/GarbageSchedule';
import Chatbot from './components/Chatbot';
import ImageEditor from './components/ImageEditor';
import { User, Report, View } from './types';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [reports, setReports] = useState<Report[]>([]);
  const [activeView, setActiveView] = useState<View>('login');

  const handleLogin = (name: string, phone: string) => {
    setUser({ name, phone });
    setActiveView('dashboard');
  };

  const addReport = useCallback((newReport: Report) => {
    setReports(prevReports => [...prevReports, newReport]);
    setActiveView('reports');
  }, []);

  const renderContent = () => {
    switch (activeView) {
      case 'login':
        return <LoginScreen onLogin={handleLogin} />;
      case 'dashboard':
        return <Dashboard navigate={setActiveView} />;
      case 'new-report':
        return <ReportForm onSubmit={addReport} />;
      case 'reports':
        return <ReportsList reports={reports} />;
      case 'schedule':
        return <GarbageSchedule />;
      case 'chatbot':
        return <Chatbot />;
      case 'image-editor':
        return <ImageEditor />;
      default:
        return <Dashboard navigate={setActiveView} />;
    }
  };
  
  const showNav = useMemo(() => activeView !== 'login', [activeView]);

  return (
    <div className="min-h-screen bg-gray-100 font-sans flex flex-col relative overflow-hidden">
      {/* Background Image Layer */}
      <div 
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
            backgroundImage: "url('https://www.delabahia.com.ar/wp-content/uploads/2019/07/servicios-publicos.png')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundAttachment: 'fixed',
            opacity: 0.3 // Adjust opacity to keep content readable
        }}
      />

      {/* Main Content Layer */}
      <div className="relative z-10 flex flex-col min-h-screen">
        <Header />
        <main className={`flex-grow container mx-auto p-4 ${showNav ? 'pb-24' : ''}`}>
            {user ? renderContent() : <LoginScreen onLogin={handleLogin} />}
        </main>
        {showNav && user && (
            <BottomNav activeView={activeView} setActiveView={setActiveView} />
        )}
      </div>
    </div>
  );
};

export default App;
