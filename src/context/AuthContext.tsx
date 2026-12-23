import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import { http, unwrapData } from '../api/http';
import { loginApi, registerApi } from '../api/admin.api';
import type { User } from '../types/models';

interface AuthContextValue {
  user: User | null;
  token: string | null;
  loading: boolean;
  isAdminOrStaff: boolean;
  login: (email: string, password: string) => Promise<User>;
  register: (payload: {
    nombre: string;
    email: string;
    telefono: string;
    password: string;
  }) => Promise<User>;
  logout: () => void;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(() =>
    localStorage.getItem('jm_token'),
  );
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(Boolean(token));

  useEffect(() => {
    const handleUnauthorized = () => {
      localStorage.removeItem('jm_token');
      setToken(null);
      setUser(null);
    };
    const handleStorage = (event: StorageEvent) => {
      if (event.key === 'jm_token') {
        setToken(event.newValue);
        if (!event.newValue) setUser(null);
      }
    };
    window.addEventListener('jm:unauthorized', handleUnauthorized);
    window.addEventListener('storage', handleStorage);
    return () => {
      window.removeEventListener('jm:unauthorized', handleUnauthorized);
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  useEffect(() => {
    if (!token) {
      setUser(null);
      setLoading(false);
      return;
    }
    let active = true;
    http
      .get('/auth/profile')
      .then((res) => {
        if (active) setUser(unwrapData<User>(res.data));
      })
      .catch(() => {
        if (active) {
          localStorage.removeItem('jm_token');
          setToken(null);
          setUser(null);
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [token]);

  async function login(email: string, password: string): Promise<User> {
    const res = await loginApi(email, password);
    localStorage.setItem('jm_token', res.access_token);
    setToken(res.access_token);
    setUser(res.user);
    return res.user;
  }

  async function register(payload: {
    nombre: string;
    email: string;
    telefono: string;
    password: string;
  }): Promise<User> {
    const res = await registerApi(payload);
    localStorage.setItem('jm_token', res.access_token);
    setToken(res.access_token);
    setUser(res.user);
    return res.user;
  }

  function logout() {
    // Tras cambiar la contraseña, el token vigente es el guardado, no el del estado.
    const activeToken = localStorage.getItem('jm_token') || token;
    localStorage.removeItem('jm_token');
    setToken(null);
    setUser(null);
    if (activeToken) {
      void http
        .post(
          '/auth/logout',
          {},
          { headers: { Authorization: `Bearer ${activeToken}` } },
        )
        .catch(() => {});
    }
  }

  async function refreshUser() {
    if (!token) return;
    const res = await http.get('/auth/profile');
    setUser(unwrapData<User>(res.data));
  }

  const isAdminOrStaff = Boolean(
    user && (user.rol === 'admin' || user.rol === 'empleado'),
  );

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        isAdminOrStaff,
        login,
        register,
        logout,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
