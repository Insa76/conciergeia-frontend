// src/context/AuthContext.jsx

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback
} from 'react';

import { useNavigate } from 'react-router-dom';
import authService from '../api/authService';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const navigate = useNavigate();


  /* =========================
     Cargar usuario seguro
  ========================= */

  const loadUser = useCallback(async () => {

    const token = localStorage.getItem('access_token');

    // 🔥 SIN token → no preguntamos nada
    if (!token) {
      setIsLoading(false);
      return;
    }

    try {

      const userData = await authService.getMe();
      setUser(userData);

    } catch (error) {

      /*
        🔥 MUY IMPORTANTE:
        NO borrar token acá
        Puede ser:
        - timing
        - server no listo
        - red lenta
        - refresh temprano

        El interceptor 401 ya se encarga del logout real
      */

      console.warn("No se pudo validar usuario (loadUser)", error.message);

      setUser(null);

    } finally {

      setIsLoading(false);

    }

  }, []);


  useEffect(() => {
    loadUser();
  }, [loadUser]);


  /* =========================
     Login
  ========================= */

  const login = async (credentials) => {

    const data = await authService.login(credentials);

    localStorage.setItem('access_token', data.token);

    setUser(data.user);

    navigate("/dashboard");
  };


  /* =========================
     Logout
  ========================= */

  const logout = () => {

    localStorage.removeItem('access_token');

    setUser(null);

    navigate('/login');
  };


  const value = {
    user,
    isLoading,
    isAuthenticated: !!user,
    login,
    logout
  };


  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};


export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context)
    throw new Error('useAuth debe usarse dentro de AuthProvider');

  return context;
};
