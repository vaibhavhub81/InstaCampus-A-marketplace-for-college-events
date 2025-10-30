import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export const PrivateRoute = ({ allowedRoles = [], children }) => {
  const { user } = useAuth();
//  if (!user) return <Navigate to="/admin/login" replace />;
//  if (allowedRoles.length && !allowedRoles.includes(user.role)) return <Navigate to="/admin/login" replace />;
  return children;
};

