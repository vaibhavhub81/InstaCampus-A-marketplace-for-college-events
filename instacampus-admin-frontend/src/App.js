import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import AdminLogin from './pages/admin/Login';
import AdminDashboard from './pages/admin/Dashboard';
import ManageVendors from './pages/admin/ManageVendors';
import ManageColleges from './pages/admin/ManageColleges';
import Reports from './pages/admin/Reports';
import Disputes from './pages/admin/Disputes';
import MarketplaceControl from './pages/admin/MarketplaceControl';
import { PrivateRoute } from './utils/PrivateRoute';
import { useAuth } from './context/AuthContext';
import AppBarHeader from './components/common/AppBarHeader';
import SidebarNav from './components/common/SidebarNav';

function AppShell({ children }) {
  const { user, logout } = useAuth();
  const items = [
    { label: 'Dashboard', onClick: () => (window.location.href = '/admin/dashboard'), icon: null },
    { label: 'Manage Colleges', onClick: () => (window.location.href = '/admin/colleges'), icon: null },
    { label: 'Manage Vendors', onClick: () => (window.location.href = '/admin/vendors'), icon: null },
    { label: 'Reports', onClick: () => (window.location.href = '/admin/reports'), icon: null },
    { label: 'Disputes', onClick: () => (window.location.href = '/admin/disputes'), icon: null },
    { label: 'Marketplace Control', onClick: () => (window.location.href = '/admin/marketplace'), icon: null }
  ];
  return (
    <div style={{ display: 'flex' }}>
      <SidebarNav items={items} />
      <div style={{ flex: 1 }}>
        <AppBarHeader title="InstaCampus — Admin" toggleTheme={() => window.dispatchEvent(new CustomEvent('toggleTheme'))} user={user} />
        {children}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/*" element={
          <PrivateRoute allowedRoles={['admin']}>
            <AppShell>
              <Routes>
                <Route path="dashboard" element={<AdminDashboard />} />
                <Route path="vendors" element={<ManageVendors />} />
                <Route path="colleges" element={<ManageColleges />} />
                <Route path="reports" element={<Reports />} />
                <Route path="disputes" element={<Disputes />} />
                <Route path="marketplace" element={<MarketplaceControl />} />
                <Route index element={<AdminDashboard />} />
              </Routes>
            </AppShell>
          </PrivateRoute>
        } />
        <Route path="/" element={<Navigate to="/admin/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
