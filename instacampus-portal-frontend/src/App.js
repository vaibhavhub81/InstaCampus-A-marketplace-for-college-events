import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import RoleSelection from './pages/landing/RoleSelection';
import CollegeLogin from './pages/auth/CollegeLogin';
import VendorLogin from './pages/auth/VendorLogin';
import CollegeRegister from './pages/auth/CollegeRegister';
import VendorRegister from './pages/auth/VendorRegister';
import Marketplace from './pages/college/Marketplace';
import VendorDetails from './pages/college/VendorDetails';
import MyBookings from './pages/college/MyBookings';
import CollegeDashboard from './pages/college/CollegeDashboard';
import VendorDashboard from './pages/vendor/VendorDashboard';
import ManageServices from './pages/vendor/ManageServices';
import ViewBookings from './pages/vendor/ViewBookings';
import { PrivateRoute } from './utils/PrivateRoute';
import { useAuth } from './context/AuthContext';
import AppBarHeader from './components/common/AppBarHeader';
import SidebarNav from './components/common/SidebarNav';
import AddServicePage from './pages/vendor/AddServicePage';
import MarketplacePage from './pages/vendor/MarketplacePage';
import GenerateInvoicePage from './pages/vendor/GenerateInvoicePage';
import ReportsPage from './pages/vendor/ReportsPage';


function PortalShell({ children }) {
  const { user } = useAuth();
  const items = [
    { label: 'Marketplace', onClick: () => (window.location.href = '/marketplace') },
    { label: 'My Bookings', onClick: () => (window.location.href = '/college/bookings') }
  ];
  const vendorItems = [
    { label: 'Dashboard', onClick: () => (window.location.href = '/vendor/dashboard') },
    { label: 'Manage Services', onClick: () => (window.location.href = '/vendor/services') },
  ];

  return (
    <div style={{ display: 'flex' }}>
      <SidebarNav items={user?.role === 'vendor' ? vendorItems : items} />
      <div style={{ flex: 1 }}>
        <AppBarHeader title={`InstaCampus — ${user?.role || 'Portal'}`} user={user} />
        {children}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RoleSelection />} />
        <Route path="/college/login" element={<CollegeLogin />} />
        <Route path="/vendor/login" element={<VendorLogin />} />
        <Route path="/college/register" element={<CollegeRegister />} />
        <Route path="/vendor/register" element={<VendorRegister />} />

        <Route path="/marketplace" element={
          <PrivateRoute allowedRoles={['college']}>
            <PortalShell><Marketplace /></PortalShell>
          </PrivateRoute>
        } />

        <Route path="/vendor/:id" element={
          <PrivateRoute allowedRoles={['college']}>
            <PortalShell><VendorDetails /></PortalShell>
          </PrivateRoute>
        } />

        <Route path="/college/dashboard" element={
          <PrivateRoute allowedRoles={['college']}>
            <PortalShell><CollegeDashboard /></PortalShell>
          </PrivateRoute>
        } />

        <Route path="/college/bookings" element={
          <PrivateRoute allowedRoles={['college']}>
            <PortalShell><MyBookings /></PortalShell>
          </PrivateRoute>
        } />

        <Route path="/vendor/dashboard" element={
          <PrivateRoute allowedRoles={['vendor']}>
            <PortalShell><VendorDashboard /></PortalShell>
          </PrivateRoute>
        } />

        <Route path="/vendor/services" element={
          <PrivateRoute allowedRoles={['vendor']}>
            <PortalShell><ManageServices /></PortalShell>
          </PrivateRoute>
        } />

        <Route path="/vendor/bookings" element={
          <PrivateRoute allowedRoles={['vendor']}>
            <PortalShell><ViewBookings /></PortalShell>
          </PrivateRoute>
        } />

        <Route path="/vendor/add-service" element={
          <PrivateRoute allowedRoles={['vendor']}>
            <PortalShell><AddServicePage /></PortalShell>
          </PrivateRoute>
        } />

        <Route path="/vendor/marketplace" element={
          <PrivateRoute allowedRoles={['vendor']}>
            <PortalShell><MarketplacePage /></PortalShell>
          </PrivateRoute>
        } />

        <Route path="/vendor/invoices" element={
          <PrivateRoute allowedRoles={['vendor']}>
            <PortalShell><GenerateInvoicePage /></PortalShell>
          </PrivateRoute>
        } />

        <Route path="/vendor/reports" element={
          <PrivateRoute allowedRoles={['vendor']}>
            <PortalShell><ReportsPage /></PortalShell>
          </PrivateRoute>
        } />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
