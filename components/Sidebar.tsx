import React, { useContext } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import { UserCircleIcon, UsersIcon, WrenchScrewdriverIcon, DocumentChartBarIcon, StarIcon, CogIcon, HomeIcon, ArrowLeftOnRectangleIcon, PencilIcon, TrashIcon } from './icons';

type Page = 'dashboard' | 'customers' | 'spareparts' | 'transactions' | 'history' | 'loyalty' | 'reports';

interface SidebarProps {
  activePage: Page;
  setPage: (page: Page) => void;
}

const navItems = [
  { id: 'dashboard', label: 'Beranda', icon: HomeIcon },
  { id: 'customers', label: 'Data Pelanggan', icon: UsersIcon },
  { id: 'spareparts', label: 'Data Sparepart', icon: CogIcon },
  { id: 'transactions', label: 'Transaksi Servis', icon: DocumentChartBarIcon },
  { id: 'history', label: 'Riwayat Servis', icon: WrenchScrewdriverIcon },
  { id: 'loyalty', label: 'Loyalty Customer', icon: StarIcon },
  { id: 'reports', label: 'Laporan', icon: DocumentChartBarIcon },
];

const Sidebar: React.FC<SidebarProps> = ({ activePage, setPage }) => {
  const { user, logout } = useContext(AuthContext);

  return (
    <aside className="w-64 bg-gray-800 text-white flex flex-col">
      <div className="h-20 flex items-center justify-center bg-gray-900 border-b border-gray-700">
        <h1 className="text-xl font-bold">EDO MOTOR</h1>
      </div>
      <nav className="flex-1 px-4 py-6 space-y-2">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setPage(item.id as Page)}
            className={`w-full flex items-center px-4 py-2.5 rounded-lg transition-colors duration-200 ${
              activePage === item.id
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
  );
};

export default Sidebar;