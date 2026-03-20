import { useState, useEffect } from 'react';
import { Dashboard } from './components/Dashboard';
import { AuthScreen } from './components/AuthScreen';
import { authService } from './lib/auth';
import { Toaster } from 'sonner';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check if user is already authenticated
    const session = authService.getSession();
    setIsAuthenticated(session !== null);
    setIsLoading(false);

    // Create demo account if it doesn't exist
    const users = localStorage.getItem('mindfulspace_users');
    if (!users || JSON.parse(users)['demo@mindfulspace.com'] === undefined) {
      authService.signUp('demo@mindfulspace.com', 'demo123', 'Demo User');
    }
  }, []);

  const handleAuthSuccess = () => {
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
  };

  if (isLoading) {
    return (
      <div className="size-full flex items-center justify-center bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
            <span className="text-white text-2xl">✨</span>
          </div>
          <p className="text-gray-600">Loading MindfulSpace...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="size-full">
      <Toaster position="top-center" richColors />
      {isAuthenticated ? (
        <Dashboard onLogout={handleLogout} />
      ) : (
        <AuthScreen onAuthSuccess={handleAuthSuccess} />
      )}
    </div>
  );
}
