import { useEffect, useState } from 'react';
import { AuthContext, DEMO_USERS } from '../auth';

const STORAGE_KEY = 'tarjimon-user-v1';
const LOGGED_OUT_KEY = 'tarjimon-logged-out-v1';

function loadUser() {
  try {
    if (localStorage.getItem(LOGGED_OUT_KEY) === '1') return null;
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    /* ignore */
  }
  return null; // app starts at the Google login screen
}

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(loadUser);

  useEffect(() => {
    try {
      if (user) localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
      else localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
  }, [user]);

  const login = (profile) => {
    try {
      localStorage.removeItem(LOGGED_OUT_KEY);
    } catch {
      /* ignore */
    }
    setUser({ provider: 'google', ...profile, color: profile.color || DEMO_USERS[0].color });
  };
  const logout = () => {
    try {
      localStorage.setItem(LOGGED_OUT_KEY, '1');
    } catch {
      /* ignore */
    }
    setUser(null);
  };

  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>;
}
