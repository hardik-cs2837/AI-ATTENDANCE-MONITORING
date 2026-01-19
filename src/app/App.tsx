import { useState } from 'react';
import { ThemeProvider } from 'next-themes';
import LoginPage from '@/app/pages/LoginPage';
import DashboardLayout from '@/app/components/DashboardLayout';
import Dashboard from '@/app/pages/Dashboard';
import LiveAttendance from '@/app/pages/LiveAttendance';
import Students from '@/app/pages/Students';
import Classes from '@/app/pages/Classes';
import Reports from '@/app/pages/Reports';
import Settings from '@/app/pages/Settings';
import { Toaster } from '@/app/components/ui/sonner';

export type PageType = 'login' | 'dashboard' | 'live' | 'students' | 'classes' | 'reports' | 'settings';

function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('login');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = () => {
    setIsLoggedIn(true);
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentPage('login');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />;
      case 'live':
        return <LiveAttendance />;
      case 'students':
        return <Students />;
      case 'classes':
        return <Classes />;
      case 'reports':
        return <Reports />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  if (!isLoggedIn) {
    return (
      <ThemeProvider attribute="class" defaultTheme="light">
        <LoginPage onLogin={handleLogin} />
        <Toaster />
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider attribute="class" defaultTheme="light">
      <DashboardLayout 
        currentPage={currentPage} 
        onNavigate={setCurrentPage}
        onLogout={handleLogout}
      >
        {renderPage()}
      </DashboardLayout>
      <Toaster />
    </ThemeProvider>
  );
}

export default App;
