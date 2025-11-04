import React, { useState, useContext } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import { StarIcon, ArrowLeftOnRectangleIcon, UserCircleIcon, HomeIcon } from '../components/icons';
import { MOCK_LOYALTY } from '../data/mockData';
import { Loyalty } from '../types';

const ViewLoyalty: React.FC = () => {
  // In a real app, you'd filter this by the logged-in user's ID
  const [loyaltyData] = useState<Loyalty[]>(MOCK_LOYALTY);
  
  return (
    <div>
        <h1 className="text-3xl font-bold mb-6">Poin Loyalitas</h1>
        <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4">Status Hadiah Anda</h2>
            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tanggal</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Poin</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status Hadiah</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {loyaltyData.map((item) => (
                            <tr key={item.id}>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.lastUpdate}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{item.points}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.reward}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    </div>
  );
};

type Page = 'dashboard' | 'loyalty';

const CustomerLayout: React.FC = () => {
  const { user, logout } = useContext(AuthContext);
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');

  const renderPage = () => {
    switch (currentPage) {
        case 'dashboard':
            return <div className="text-center p-10 bg-white rounded-lg shadow-md">
              <h1 className="text-4xl font-bold">Selamat Datang, {user?.name}!</h1>
              <p className="mt-4 text-lg text-gray-600">Periksa poin loyalitas Anda dari menu di samping.</p>
            </div>;
        case 'loyalty':
            return <ViewLoyalty />;
        default:
            return <div className="text-3xl font-bold">Selamat Datang</div>
    }
  }

  const navItems = [
    { id: 'dashboard', label: 'Beranda', icon: HomeIcon },
    { id: 'loyalty', label: 'Loyalty Customer', icon: StarIcon },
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
                    className={`w-full flex items-center px-4 py-2.5 rounded-lg transition-colors duration-200 ${currentPage === item.id ? 'bg-amber-500 text-white' : 'text-gray-300 hover:bg-gray-700 hover:text-white'}`}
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

export default CustomerLayout;