import React, { useState } from 'react';
import AdminDashboard from '../pages/AdminDashboard';
// Placeholder pages - you would create these as full components
const ManageCustomers = () => <div className="text-3xl font-bold">Kelola Pelanggan</div>;
const ManageSpareparts = () => <div className="text-3xl font-bold">Kelola Sparepart</div>;
const ManageTransactions = () => <div className="text-3xl font-bold">Kelola Transaksi</div>;
const ManageServiceHistory = () => <div className="text-3xl font-bold">Kelola Riwayat Servis</div>;
const ManageLoyalty = () => <div className="text-3xl font-bold">Kelola Loyalitas</div>;
const Reports = () => <div className="text-3xl font-bold">Laporan</div>;


import Sidebar from '../components/Sidebar';

type Page = 'dashboard' | 'customers' | 'spareparts' | 'transactions' | 'history' | 'loyalty' | 'reports';

const AdminLayout: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <AdminDashboard />;
      case 'customers':
        return <ManageCustomers />;
       case 'spareparts':
        return <ManageSpareparts />;
      case 'transactions':
        return <ManageTransactions />;
      case 'history':
        return <ManageServiceHistory />;
      case 'loyalty':
        return <ManageLoyalty />;
      case 'reports':
        return <Reports />;
      default:
        return <AdminDashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar activePage={currentPage} setPage={setCurrentPage} />
      <main className="flex-1 p-6 md:p-10 overflow-y-auto">
        {renderPage()}
      </main>
    </div>
  );
};

export default AdminLayout;