import { createContext, useContext } from 'react';

export const AuthContext = createContext(null);

export const DEMO_USERS = [
  { name: 'Aziz Karimov', email: 'aziz@mail.uz', role: 'Talaba', color: 'linear-gradient(135deg,#d4af37,#7c3aed)' },
  { name: 'Malika Rahimova', email: 'malika@mail.uz', role: "O'qituvchi", color: 'linear-gradient(135deg,#f472b6,#7c3aed)' },
  { name: 'Jasur Toshpulatov', email: 'jasur@mail.uz', role: 'Dasturchi', color: 'linear-gradient(135deg,#38bdf8,#7c3aed)' },
];

export function useAuth() {
  return useContext(AuthContext);
}
