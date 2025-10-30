import React from 'react';
import { Box, Typography, Divider, Paper } from '@mui/material';
import StatCard from '../../components/common/StatCard';
import ChartCard from '../../components/common/ChartCard';
import QuickActions from '../../components/common/QuickActions';
import PeopleIcon from '@mui/icons-material/People';
import StorefrontIcon from '@mui/icons-material/Storefront';
import EventNoteIcon from '@mui/icons-material/EventNote';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import { Timeline, TimelineItem, TimelineSeparator, TimelineConnector, TimelineContent, TimelineDot } from '@mui/lab';
import NotificationsIcon from '@mui/icons-material/Notifications';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import WarningIcon from '@mui/icons-material/Warning';

const lineDataBookings = {
  labels: ['Jan','Feb','Mar','Apr','May','Jun'],
  datasets: [{ label: 'Bookings', data: [12,19,8,24,18,30], borderColor: '#1976D2', backgroundColor: 'rgba(25,118,210,0.1)', tension: 0.4 }]
};

const lineDataVerifications = {
  labels: ['Jan','Feb','Mar','Apr','May','Jun'],
  datasets: [{ label: 'Verifications', data: [5,12,9,15,7,18], borderColor: '#00C853', backgroundColor: 'rgba(0,200,83,0.1)', tension: 0.4 }]
};

export default function AdminDashboard({ sidebarWidth = 240 }) {
  return (
    <Box sx={{ p: 3, bgcolor: '#121212', minHeight: '100vh' }}>
      <Box sx={{ ml: `${sidebarWidth}px`, width: `calc(100% - ${sidebarWidth}px)` }}>
        <Typography variant="h4" gutterBottom color="primary">
          Admin Dashboard
        </Typography>

        {/* Stats Cards */}
        <Box sx={{ display: 'flex', gap: 3, mb: 3 }}>
          <StatCard label="Colleges" value={12} icon={<PeopleIcon fontSize="large" color="primary" />} trend="up" trendValue={10} sx={{ flex: 1 }} />
          <StatCard label="Vendors" value={25} icon={<StorefrontIcon fontSize="large" color="primary" />} trend="down" trendValue={5} sx={{ flex: 1 }} />
          <StatCard label="Bookings" value={90} icon={<EventNoteIcon fontSize="large" color="primary" />} trend="up" trendValue={15} sx={{ flex: 1 }} />
          <StatCard label="Verified Vendors" value={15} icon={<VerifiedUserIcon fontSize="large" color="success" />} trend="up" trendValue={20} sx={{ flex: 1 }} />
        </Box>

        {/* Charts Section */}
        <Box sx={{ display: 'flex', gap: 3, mb: 3 }}>
          <ChartCard title="Bookings / Month" data={lineDataBookings} sx={{ flex: 1 }} />
          <ChartCard title="Vendor Verifications / Month" data={lineDataVerifications} sx={{ flex: 1 }} />
        </Box>

        {/* Quick Actions */}
        <Paper sx={{ p: 3, mb: 3, bgcolor: '#1E1E1E' }} elevation={4}>
          <Typography variant="h6" color="primary" gutterBottom>
            Quick Actions
          </Typography>
          <Divider sx={{ mb: 2 }} />
          <QuickActions />
        </Paper>

        {/* Recent Activities Timeline */}
        <Paper sx={{ p: 3, mb: 3, bgcolor: '#1E1E1E' }} elevation={4}>
          <Typography variant="h6" color="primary" gutterBottom>
            Recent Activities
          </Typography>
          <Divider sx={{ mb: 2 }} />
          <Timeline>
            <TimelineItem>
              <TimelineSeparator>
                <TimelineDot color="primary"><NotificationsIcon /></TimelineDot>
                <TimelineConnector />
              </TimelineSeparator>
              <TimelineContent>College <strong>ABC University</strong> booked <strong>Vendor X</strong></TimelineContent>
            </TimelineItem>
            <TimelineItem>
              <TimelineSeparator>
                <TimelineDot color="success"><CheckCircleIcon /></TimelineDot>
                <TimelineConnector />
              </TimelineSeparator>
              <TimelineContent>Vendor <strong>XYZ Catering</strong> verified by admin</TimelineContent>
            </TimelineItem>
            <TimelineItem>
              <TimelineSeparator>
                <TimelineDot color="error"><WarningIcon /></TimelineDot>
              </TimelineSeparator>
              <TimelineContent>Dispute flagged by <strong>DEF College</strong></TimelineContent>
            </TimelineItem>
          </Timeline>
        </Paper>

        {/* Analytics / KPI Cards */}
        <Box sx={{ display: 'flex', gap: 3 }}>
          <StatCard label="Top Booking Vendor" value="Vendor X" icon={<EmojiEventsIcon fontSize="large" color="warning"/>} sx={{ flex: 1 }} />
          <StatCard label="Top College" value="ABC University" icon={<PeopleIcon fontSize="large" color="primary"/>} sx={{ flex: 1 }} />
          <StatCard label="Pending Verifications" value={8} icon={<VerifiedUserIcon fontSize="large" color="success"/>} sx={{ flex: 1 }} />
        </Box>
      </Box>
    </Box>
  );
}
