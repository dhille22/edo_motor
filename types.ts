
export type Role = 'Admin' | 'Owner' | 'Customer';

export interface User {
  id: string;
  name: string;
  username?: string;
  password?: string;
  phone?: string;
  role: Role;
}

export interface Customer {
  id: string; // P1001
  name: string;
  address: string;
  phone: string;
}

export interface Sparepart {
  id: string; // SP001
  name: string;
  price: number;
  stock: number;
  lastUpdate: string; // YYYY-MM-DD
}

export interface ServiceTransaction {
  id: string; // TR001
  date: string; // YYYY-MM-DD
  customerId: string;
  cost: number;
  notes: 'lunas' | 'dp';
}

export interface ServiceHistory {
  id: string; // RS001
  customerId: string;
  transactionId: string;
  details: string;
  serviceDate: string; // YYYY-MM-DD
}

export interface Loyalty {
  id: string; // LY001
  customerId: string;
  points: number;
  reward: string;
  lastUpdate: string; // YYYY-MM-DD
}
