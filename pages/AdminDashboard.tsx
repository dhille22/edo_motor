import React from 'react';
import { MOCK_CUSTOMERS, MOCK_SPAREPARTS, MOCK_TRANSACTIONS, MOCK_HISTORY, MOCK_LOYALTY } from '../data/mockData';
import { Customer, ServiceHistory, Loyalty } from '../types';

const DashboardCard: React.FC<{ title: string; value: string; subValue?: string, children?: React.ReactNode }> = ({ title, value, subValue, children }) => (
    <div className="bg-white p-6 rounded-lg shadow-md flex flex-col justify-between">
        <div>
            <h3 className="text-sm font-medium text-gray-500">{title}</h3>
            <p className="text-3xl font-bold text-gray-800 mt-1">{value}</p>
            {subValue && <p className="text-xs text-gray-400 mt-1">{subValue}</p>}
        </div>
        {children && <div className="mt-4">{children}</div>}
    </div>
);

const AdminDashboard: React.FC = () => {
    const today = new Date().toISOString().slice(0, 10);
    const transactionsToday = MOCK_TRANSACTIONS.filter(t => t.date >= today);
    const revenueToday = transactionsToday.reduce((acc, t) => acc + t.cost, 0);
    const servicesToday = MOCK_HISTORY.filter(h => h.serviceDate >= today);
    const lowStockItems = MOCK_SPAREPARTS.filter(s => s.stock < 5);
    const recentCustomers = MOCK_CUSTOMERS.slice(-2).reverse();
    const recentServices = MOCK_HISTORY.slice(-5).reverse();
    const topLoyalty = [...MOCK_LOYALTY].sort((a, b) => b.points - a.points).slice(0, 4);

    return (
        <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-6">Beranda</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
                <DashboardCard title="Transaksi Hari Ini" value={transactionsToday.length.toString()} />
                <DashboardCard title="Pendapatan Hari Ini" value={`Rp ${revenueToday.toLocaleString('id-ID')}`} />
                <DashboardCard title="Servis Hari Ini" value={servicesToday.length.toString()} />
                <DashboardCard title="Peringatan Stok Kritis" value={lowStockItems.length.toString() + " Item"}>
                    <button className="w-full text-sm bg-red-500 text-white py-1 rounded-md hover:bg-red-600">
                        Cek Sparepart
                    </button>
                </DashboardCard>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-1 space-y-6">
                    <div className="bg-white p-6 rounded-lg shadow-md">
                        <h3 className="font-semibold mb-4">Data Pelanggan</h3>
                        <p className="text-5xl font-bold">{MOCK_CUSTOMERS.length}</p>
                        <p className="text-gray-500">Total Pelanggan Aktif</p>
                        <hr className="my-4"/>
                        <h4 className="font-semibold text-sm mb-2">Pelanggan Terakhir Ditambahkan</h4>
                        <ul className="space-y-2">
                           {recentCustomers.map(c => (
                             <li key={c.id} className="text-sm flex justify-between p-2 bg-gray-50 rounded">
                                 <span>{c.name} ({c.address})</span>
                                 <span className="font-mono text-gray-500">{c.phone}</span>
                             </li>
                           ))}
                        </ul>
                    </div>
                </div>

                <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-white p-6 rounded-lg shadow-md">
                        <h3 className="font-semibold mb-4">Riwayat Servis Terbaru</h3>
                        <ul className="space-y-2">
                          {recentServices.map(s => {
                              const customer = MOCK_CUSTOMERS.find(c => c.id === s.customerId);
                              const transaction = MOCK_TRANSACTIONS.find(t => t.id === s.transactionId);
                              return (
                                <li key={s.id} className="text-sm p-2 bg-gray-50 rounded">
                                    <div className="flex justify-between font-medium">
                                        <span>{customer?.name}</span>
                                        <span className="text-red-600">Rp {transaction?.cost.toLocaleString('id-ID')}</span>
                                    </div>
                                    <p className="text-gray-500">{s.details} - {s.serviceDate}</p>
                                </li>
                              )
                          })}
                        </ul>
                    </div>
                     <div className="bg-white p-6 rounded-lg shadow-md">
                        <h3 className="font-semibold mb-4">Pelanggan Loyalitas Teratas</h3>
                        <ul className="space-y-2">
                            {topLoyalty.map(l => (
                                <li key={l.id} className="text-sm flex justify-between items-center p-2 bg-gray-50 rounded">
                                    <span>{MOCK_CUSTOMERS.find(c=>c.id === l.customerId)?.name}</span>
                                    <span className="font-bold text-amber-600">{l.points} Poin</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;