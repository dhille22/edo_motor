import React, { useState, useContext } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import { HomeIcon, DocumentChartBarIcon, ArrowLeftOnRectangleIcon, UserCircleIcon } from '../components/icons';
import AdminDashboard from '../pages/AdminDashboard'; // Owners can see the same dashboard

const Reports = () => <div className="text-3xl font-bold">Laporan</div>;

type Page = 'dashboard' | 'reports';

const OwnerLayout: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');
  const { user, logout } = useContext(AuthContext);

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <AdminDashboard />;
      case 'reports':
        return <Reports />;
      default:
        return <AdminDashboard />;
    }
  };
  
  const navItems = [
    { id: 'dashboard', label: 'Beranda', icon: HomeIcon },
    { id: 'reports', label: 'Laporan', icon: DocumentChartBarIcon },
  ];

  return (
    <div className="flex h-screen bg-gray-100">
       <aside className="w-64 bg-gray-800 text-white flex flex-col">
          <div className="h-20 flex items-center justify-center bg-gray-900 border-b border-gray-700">
            <h1 className="text-xl font-bold">EDO MOTOR</h1>
          </div>
          <nav className="flex-1 px-4 py-6 space-y-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setCurrentPage(item.id as Page)}
                className={`w-full flex items-center px-4 py-2.5 rounded-lg transition-colors duration-200 ${
                  currentPage === item.id
                    ? 'bg-amber-500 text-white'
                    : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                }`}
              >
                <item.icon className="w-5 h-5 mr-3" />
                <span className="text-sm font-medium">{item.label}</span>
              </button>
            ))}
          </nav>
          <div className="p-4 border-t border-gray-700">
              <div className="flex items-center mb-4">
                  <UserCircleIcon className="w-10 h-10 text-gray-400" />
                  <div className="ml-3">
                      <p className="text-sm font-semibold">{user?.name}</p>
                      <p className="text-xs text-gray-400">{user?.role}</p>
                  </div>
              </div>
              <button
                onClick={logout}
                className="w-full flex items-center px-4 py-2.5 rounded-lg text-gray-300 hover:bg-red-600 hover:text-white transition-colors duration-200"
              >
                <ArrowLeftOnRectangleIcon className="w-5 h-5 mr-3" />
                <span className="text-sm font-medium">Keluar</span>
              </button>
          </div>
      </aside>
      <main className="flex-1 p-6 md:p-10 overflow-y-auto">
        {renderPage()}
      </main>
    </div>
  );
};

export default OwnerLayout;