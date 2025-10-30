import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const login = ({ role, name }) => {
    const payload = { name: name || 'Admin', role };
    localStorage.setItem('instacampus_user', JSON.stringify(payload));
    setUser(payload);
  };

  const logout = () => {
    localStorage.removeItem('instacampus_user');
    setUser(null);
    window.location.href = '/admin/login';
  };

  useEffect(() => {
    const s = localStorage.getItem('instacampus_user');
    if (s) setUser(JSON.parse(s));
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

