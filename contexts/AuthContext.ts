
import React from 'react';
import { User, Role } from '../types';

interface AuthContextType {
  user: User | null;
  login: (role: Role, identifier1: string, identifier2?: string) => boolean;
  logout: () => void;
}

export const AuthContext = React.createContext<AuthContextType>({
  user: null,
  login: () => false,
  logout: () => {},
});
