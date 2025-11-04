import React, { useState, useContext } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import { Role } from '../types';

const LoginPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'admin' | 'owner' | 'customer'>('admin');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [error, setError] = useState('');
  const { login } = useContext(AuthContext);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    let success = false;
    if (activeTab === 'admin' || activeTab === 'owner') {
      const role: Role = activeTab === 'admin' ? 'Admin' : 'Owner';
      success = login(role, username, password);
    } else {
      success = login('Customer', customerPhone, customerName);
    }

    if (!success) {
      setError('Login gagal. Silakan periksa kembali kredensial Anda.');
    }
  };

  const renderForm = () => {
    if (activeTab === 'customer') {
      return (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-gray-700">No HP</label>
            <input
              id="phone"
              name="phone"
              type="tel"
              required
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-amber-500 focus:border-amber-500 sm:text-sm"
              value={customerPhone}
              onChange={(e) => setCustomerPhone(e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700">Nama</label>
            <input
              id="name"
              name="name"
              type="text"
              required
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-amber-500 focus:border-amber-500 sm:text-sm"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
            />
          </div>
          <button type="submit" className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-gray-800 hover:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-700">
            MASUK PELANGGAN
          </button>
        </form>
      );
    }

    return (
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="username" className="block text-sm font-medium text-gray-700">Nama Pengguna</label>
          <input
            id="username"
            name="username"
            type="text"
            required
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-amber-500 focus:border-amber-500 sm:text-sm"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="password" className="block text-sm font-medium text-gray-700">Kata Sandi</label>
          <input
            id="password"
            name="password"
            type="password"
            required
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-amber-500 focus:border-amber-500 sm:text-sm"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <button type="submit" className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-gray-800 hover:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-700">
          MASUK
        </button>
      </form>
    );
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-cover bg-center" style={{ backgroundImage: "url('https://picsum.photos/1920/1080?grayscale&blur=2')" }}>
      <div className="absolute inset-0 bg-black opacity-50"></div>
      <div className="relative max-w-md w-full mx-auto p-8 bg-white/10 backdrop-blur-sm rounded-xl shadow-2xl text-white">
        <div className="text-center mb-8">
          <h2 className="text-sm font-semibold tracking-widest uppercase">DENGAN BANGGA MEMPERSEMBAHKAN</h2>
          <h1 className="text-5xl font-bold mt-2">EDO MOTOR</h1>
          <h2 className="text-5xl font-bold">JAMBI</h2>
          <p className="mt-4 text-lg text-gray-300">PERBAIKAN JUJUR & TERPERCAYA</p>
        </div>
        
        <div className="bg-white/20 p-8 rounded-lg">
          <div className="flex border-b border-gray-400 mb-6">
            <button onClick={() => setActiveTab('admin')} className={`flex-1 py-2 text-sm font-medium ${activeTab === 'admin' ? 'border-b-2 border-amber-400 text-amber-400' : 'text-gray-300'}`}>Admin</button>
            <button onClick={() => setActiveTab('owner')} className={`flex-1 py-2 text-sm font-medium ${activeTab === 'owner' ? 'border-b-2 border-amber-400 text-amber-400' : 'text-gray-300'}`}>Owner</button>
            <button onClick={() => setActiveTab('customer')} className={`flex-1 py-2 text-sm font-medium ${activeTab === 'customer' ? 'border-b-2 border-amber-400 text-amber-400' : 'text-gray-300'}`}>Customer</button>
          </div>
          {error && <p className="text-red-400 text-center mb-4 text-sm">{error}</p>}
          {renderForm()}
        </div>
      </div>
    </div>
  );
};


export default LoginPage;