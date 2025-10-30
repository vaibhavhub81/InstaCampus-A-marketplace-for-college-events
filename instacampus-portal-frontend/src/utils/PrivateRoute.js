import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export const PrivateRoute = ({ allowedRoles = [], children }) => {
  const { user } = useAuth();
//  if (!user) return <Navigate to="/" replace />;
//  if (allowedRoles.length && !allowedRoles.includes(user.role)) return <Navigate to="/" replace />;
    return children;
};

