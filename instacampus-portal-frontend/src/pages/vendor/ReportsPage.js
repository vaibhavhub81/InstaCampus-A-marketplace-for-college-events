import React from 'react';
import { Box, Typography, Paper } from '@mui/material';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const demoData = [
  { name: 'Week1', revenue: 12000, bookings: 5 },
  { name: 'Week2', revenue: 15000, bookings: 8 },
  { name: 'Week3', revenue: 9000, bookings: 4 },
  { name: 'Week4', revenue: 20000, bookings: 10 }
];

export default function ReportsPage({ sidebarWidth = 240 }) {
  return (
    <Box sx={{ p:3, bgcolor: '#121212', minHeight: '100vh' }}>
      <Box sx={{ ml: `${sidebarWidth}px`, width: `calc(100% - ${sidebarWidth}px)` }}>
        <Typography variant="h4" gutterBottom color="primary">Reports</Typography>
        <Paper sx={{ p:2, bgcolor: '#1E1E1E', height: 300 }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={demoData} margin={{ top: 20, right: 20, left: 0, bottom: 5 }}>
              <CartesianGrid stroke="#333" strokeDasharray="5 5" />
              <XAxis dataKey="name" stroke="#fff" />
              <YAxis stroke="#fff" />
              <Tooltip contentStyle={{ backgroundColor: '#121212', color: '#fff', border: 'none' }} />
              <Line type="monotone" dataKey="revenue" stroke="#1976D2" strokeWidth={2} />
              <Line type="monotone" dataKey="bookings" stroke="#00C853" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </Paper>
      </Box>
    </Box>
  );
}
