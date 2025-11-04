
import { User, Customer, Sparepart, ServiceTransaction, ServiceHistory, Loyalty } from '../types';

export const MOCK_USERS: User[] = [
  { id: 'user-1', name: 'Rahma Aulia', username: 'admin', password: 'password', role: 'Admin' },
  { id: 'user-2', name: 'Edo', username: 'owner', password: 'password', role: 'Owner' },
  { id: 'user-3', name: 'Budi Santoso', phone: '081234567890', role: 'Customer' },
  { id: 'user-4', name: 'Rina Marlina', phone: '087654321098', role: 'Customer' },
];

export const MOCK_CUSTOMERS: Customer[] = [
  { id: 'P1001', name: 'edo', address: 'kobar', phone: '081234567891191' },
  { id: 'P1002', name: 'edi', address: 'kasang', phone: '081233445566778' },
  { id: 'P1003', name: 'adi', address: 'mayang', phone: '08122131134114' },
  { id: 'P1004', name: 'udi', address: 'thehok', phone: '0898765432112' },
  { id: 'P1005', name: 'idi', address: 'andil', phone: '08129988776655' },
  { id: 'P1006', name: 'odo', address: 'paalmerah', phone: '08112131456277' },
  { id: 'P1007', name: 'odi', address: 'kenali', phone: '08997117811821' },
];

export const MOCK_SPAREPARTS: Sparepart[] = [
  { id: 'SP001', name: 'oli mesin castrol', price: 65000, stock: 50, lastUpdate: '2025-06-03' },
  { id: 'SP002', name: 'busi ngk', price: 25000, stock: 15, lastUpdate: '2025-06-05' },
  { id: 'SP003', name: 'kampas rem depan', price: 35000, stock: 1, lastUpdate: '2025-07-11' }, // Low stock
  { id: 'SP004', name: 'filter udara', price: 55000, stock: 10, lastUpdate: '2025-08-16' },
  { id: 'SP005', name: 'aki GS Astra 12V', price: 320000, stock: 12, lastUpdate: '2025-09-15' },
  { id: 'SP006', name: 'lampu depan LED', price: 75000, stock: 2, lastUpdate: '2025-10-01' }, // Low stock
  { id: 'SP007', name: 'rantai DID 428H', price: 120000, stock: 5, lastUpdate: '2025-10-14' },
];

export const MOCK_TRANSACTIONS: ServiceTransaction[] = [
  { id: 'TR001', date: '2025-07-09', customerId: 'P1001', cost: 95000, notes: 'lunas' },
  { id: 'TR002', date: '2025-10-12', customerId: 'P1002', cost: 230000, notes: 'lunas' },
  { id: 'TR003', date: '2025-10-13', customerId: 'P1003', cost: 120000, notes: 'lunas' },
  { id: 'TR004', date: '2025-09-22', customerId: 'P1004', cost: 75000, notes: 'lunas' },
  { id: 'TR005', date: '2025-08-17', customerId: 'P1005', cost: 320000, notes: 'dp' },
  { id: 'TR006', date: '2025-07-20', customerId: 'P1006', cost: 65000, notes: 'lunas' },
  { id: 'TR007', date: '2025-10-10', customerId: 'P1007', cost: 400000, notes: 'dp' },
];

export const MOCK_HISTORY: ServiceHistory[] = [
    { id: 'RS001', customerId: 'P1001', transactionId: 'TR001', details: 'ganti kampas kopling', serviceDate: '2025-07-09' },
    { id: 'RS002', customerId: 'P1002', transactionId: 'TR002', details: 'ganti ban belakang', serviceDate: '2025-10-12' },
    { id: 'RS003', customerId: 'P1003', transactionId: 'TR003', details: 'servis rantai', serviceDate: '2025-10-14' },
    { id: 'RS004', customerId: 'P1004', transactionId: 'TR004', details: 'ganti lampu', serviceDate: '2025-09-22' },
    { id: 'RS005', customerId: 'P1005', transactionId: 'TR005', details: 'ganti aki', serviceDate: '2025-08-18' },
];

export const MOCK_LOYALTY: Loyalty[] = [
    { id: 'LY001', customerId: 'P1001', points: 10, reward: 'belum ada', lastUpdate: '2025-07-09' },
    { id: 'LY002', customerId: 'P1002', points: 20, reward: 'belum ada', lastUpdate: '2025-10-12' },
    { id: 'LY003', customerId: 'P1003', points: 50, reward: 'diskon 5% sparepart', lastUpdate: '2025-10-13' },
    { id: 'LY004', customerId: 'P1004', points: 100, reward: 'gratis ganti oli', lastUpdate: '2025-09-22' },
    { id: 'LY005', customerId: 'P1005', points: 150, reward: 'gratis gantioli', lastUpdate: '2025-08-17' },
];
