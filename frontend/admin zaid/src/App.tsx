import React from 'react';
import { Dashboard } from './components/Dashboard';
import { TeacherProvider } from './context/TeacherContext';
import { PlatformProvider } from './context/PlatformContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Login } from './components/Login';

function AppContent() {
  const { isLoggedIn } = useAuth();

  return (
    <PlatformProvider>
      <TeacherProvider>
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800">
          {isLoggedIn ? <Dashboard /> : <Login />}
        </div>
      </TeacherProvider>
    </PlatformProvider>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
