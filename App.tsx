
import React, { useState, useCallback, useMemo } from 'react';
import { AuthContext } from './contexts/AuthContext';
import { User, Role } from './types';
import LoginPage from './pages/LoginPage';
import AdminLayout from './layouts/AdminLayout';
import OwnerLayout from './layouts/OwnerLayout';
import CustomerLayout from './layouts/CustomerLayout';
import { MOCK_USERS } from './data/mockData';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  const login = useCallback((role: Role, identifier1: string, identifier2?: string) => {
    let user: User | undefined;
    if (role === 'Customer') {
      user = MOCK_USERS.find(u => u.role === 'Customer' && u.phone === identifier1 && u.name.toLowerCase() === identifier2?.toLowerCase());
    } else {
      user = MOCK_USERS.find(u => u.role === role && u.username === identifier1 && u.password === identifier2);
    }
    
    if (user) {
      setCurrentUser(user);
      return true;
    }
    return false;
  }, []);

  const logout = useCallback(() => {
    setCurrentUser(null);
  }, []);

  const authContextValue = useMemo(() => ({
    user: currentUser,
    login,
    logout,
  }), [currentUser, login, logout]);

  const renderContent = () => {
    if (!currentUser) {
      return <LoginPage />;
    }

    switch (currentUser.role) {
      case 'Admin':
        return <AdminLayout />;
      case 'Owner':
        return <OwnerLayout />;
      case 'Customer':
        return <CustomerLayout />;
      default:
        return <LoginPage />;
    }
  };

  return (
    <AuthContext.Provider value={authContextValue}>
      <div className="min-h-screen bg-gray-50 text-gray-800">
        {renderContent()}
      </div>
    </AuthContext.Provider>
  );
};

export default App;
