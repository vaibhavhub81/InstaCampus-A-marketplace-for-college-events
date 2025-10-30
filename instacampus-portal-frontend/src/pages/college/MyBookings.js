import React from 'react';
import { Box, Paper, Typography, Table, TableHead, TableRow, TableCell, TableBody } from '@mui/material';

const demo = [
  { id:'b1', vendor:'Campus Caterers', date:'2025-10-20', status:'confirmed', amount:25000 },
  { id:'b2', vendor:'Stage & Light Co.', date:'2025-11-05', status:'pending', amount:40000 }
];

export default function MyBookings({ sidebarWidth = 240 }) {
  return (
    <Box sx={{ p:3, bgcolor: '#121212', minHeight: '100vh' }}>
      <Box sx={{ ml: `${sidebarWidth}px`, width: `calc(100% - ${sidebarWidth}px)` }}>
        <Typography variant="h5" sx={{ mb:2 }} color="primary">My Bookings</Typography>
        <Paper sx={{ p:2, bgcolor: '#1E1E1E', color:'#fff' }}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Vendor</TableCell>
                <TableCell>Date</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Amount</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {demo.map(d => (
                <TableRow key={d.id}>
                  <TableCell>{d.vendor}</TableCell>
                  <TableCell>{d.date}</TableCell>
                  <TableCell>{d.status}</TableCell>
                  <TableCell>₹{d.amount}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Paper>
      </Box>
    </Box>
  );
}
