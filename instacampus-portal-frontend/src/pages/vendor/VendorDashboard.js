import React from 'react';
import { Box, Typography, Paper, Grid, Button, Table, TableHead, TableRow, TableCell, TableBody } from '@mui/material';
import StatCard from '../../components/common/StatCard';
import ChartCard from '../../components/common/ChartCard';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import EventNoteIcon from '@mui/icons-material/EventNote';
import PeopleIcon from '@mui/icons-material/People';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import { useNavigate } from 'react-router-dom';

const revenueData = {
  labels: ['W1','W2','W3','W4'],
  datasets: [{ label: 'Revenue', data: [1200, 1900, 800, 2400], borderColor:'#1976D2', backgroundColor:'rgba(25,118,210,0.1)' }]
};

const bookingsData = {
  labels: ['W1','W2','W3','W4'],
  datasets: [{ label: 'Bookings', data: [5, 8, 4, 10], borderColor:'#00C853', backgroundColor:'rgba(0,200,83,0.1)' }]
};

const topClients = [
  { name: 'ABC University', bookings: 5 },
  { name: 'XYZ College', bookings: 3 },
  { name: 'DEF School', bookings: 2 }
];

const recentOrders = [
  { id: 'b1', client: 'ABC University', service: 'Catering', date: '2025-10-10', amount: 25000, status: 'completed' },
  { id: 'b2', client: 'XYZ College', service: 'Stage & Lights', date: '2025-10-12', amount: 40000, status: 'pending' },
  { id: 'b3', client: 'DEF School', service: 'Decor', date: '2025-10-15', amount: 15000, status: 'completed' }
];

export default function VendorDashboard({ sidebarWidth = 240 }) {
  const nav = useNavigate(); // <-- DECLARE HERE
  return (
    <Box sx={{ p: 3, bgcolor: '#121212', minHeight: '100vh' }}>
      <Box sx={{ ml: `${sidebarWidth}px`, width: `calc(100% - ${sidebarWidth}px)` }}>
        <Typography variant="h4" gutterBottom color="primary">
          Vendor Dashboard
        </Typography>

        {/* Revenue / KPI Cards */}
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3, mb: 3 }}>
          <StatCard label="Total Revenue" value="₹1,20,000" icon={<AttachMoneyIcon fontSize="large" color="primary" />} sx={{ flex: '1 1 22%' }} />
          <StatCard label="Pending Payments" value="₹30,000" icon={<EventNoteIcon fontSize="large" color="warning" />} sx={{ flex: '1 1 22%' }} />
          <StatCard label="Completed Orders" value={12} icon={<VerifiedUserIcon fontSize="large" color="success" />} sx={{ flex: '1 1 22%' }} />
          <StatCard label="Avg Booking Value" value="₹10,000" icon={<EmojiEventsIcon fontSize="large" color="secondary" />} sx={{ flex: '1 1 22%' }} />
        </Box>

        {/* Charts */}
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3, mb: 3 }}>
          <ChartCard title="This Month Revenue" data={revenueData} sx={{ flex: '1 1 48%' }} />
          <ChartCard title="Weekly Bookings Trend" data={bookingsData} sx={{ flex: '1 1 48%' }} />
        </Box>

        {/* Top Clients */}
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3, mb: 3 }}>
          {topClients.map((c, i) => (
            <StatCard key={i} label={c.name} value={`${c.bookings} bookings`} icon={<PeopleIcon fontSize="large" color="primary" />} sx={{ flex: '1 1 30%' }} />
          ))}
        </Box>

        {/* Recent Orders Table */}
        <Paper sx={{ p: 2, mb: 3, bgcolor: '#1E1E1E', color: '#fff' }}>
          <Typography variant="h6" gutterBottom color="primary">Recent Orders</Typography>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Client</TableCell>
                <TableCell>Service</TableCell>
                <TableCell>Date</TableCell>
                <TableCell>Amount</TableCell>
                <TableCell>Status</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {recentOrders.map(r => (
                <TableRow key={r.id}>
                  <TableCell>{r.client}</TableCell>
                  <TableCell>{r.service}</TableCell>
                  <TableCell>{r.date}</TableCell>
                  <TableCell>₹{r.amount}</TableCell>
                  <TableCell>{r.status}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Paper>

        {/* Quick Actions */}
        <Paper sx={{ p: 2, bgcolor: '#1E1E1E', color: '#fff' }}>
          <Typography variant="h6" gutterBottom color="primary">Quick Actions</Typography>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <Button variant="contained" color="primary" onClick={() => nav('/vendor/services')}>Add Service</Button>
            <Button variant="contained" color="secondary" onClick={() => nav('/vendor/marketplace')}>View Marketplace</Button>
            <Button variant="outlined" color="primary" onClick={() => nav('/vendor/invoice')}>Generate Invoice</Button>
            <Button variant="outlined" color="secondary" onClick={() => nav('/vendor/reports')}>Reports</Button>
          </Box>
        </Paper>
      </Box>
    </Box>
  );
}
