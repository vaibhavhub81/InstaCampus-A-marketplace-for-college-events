import React from 'react';
import { Box, Typography } from '@mui/material';
import StatCard from '../../components/common/StatCard';
import ChartCard from '../../components/common/ChartCard';
import PeopleIcon from '@mui/icons-material/People';
import EventNoteIcon from '@mui/icons-material/EventNote';


const lineData = {
  labels: ['Week1','Week2','Week3','Week4'],
  datasets: [{ label: 'Spend', data: [12000, 7000, 9000, 15000], borderColor: '#1976D2', backgroundColor: 'rgba(25,118,210,0.1)' }]
};

export default function CollegeDashboard({ sidebarWidth = 240 }) {
  return (
    <Box sx={{ p: 3, bgcolor: '#121212', minHeight: '100vh' }}>
      <Box sx={{ ml: `${sidebarWidth}px`, width: `calc(100% - ${sidebarWidth}px)` }}>
        <Typography variant="h4" gutterBottom color="primary">
          College Dashboard
        </Typography>

        {/* Stats Cards */}
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3, mb: 3 }}>
          <StatCard
            label="Upcoming Bookings"
            value={3}
            icon={<EventNoteIcon fontSize="large" color="primary" />}
            sx={{ flex: '1 1 48%' }}
          />
          <StatCard
            label="Spent (this month)"
            value={'₹34,000'}
            icon={<PeopleIcon fontSize="large" color="primary" />}
            sx={{ flex: '1 1 48%' }}
          />
        </Box>

        {/* Chart Card */}
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3 }}>
          <ChartCard title="Spending Trend" data={lineData} sx={{ flex: '1 1 100%' }} />
        </Box>
      </Box>
    </Box>
  );
}
