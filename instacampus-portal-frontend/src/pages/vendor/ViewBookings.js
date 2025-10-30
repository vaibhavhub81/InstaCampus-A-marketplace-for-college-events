import React from 'react';
import { Box, Paper, Typography, Table, TableHead, TableRow, TableCell, TableBody, Button } from '@mui/material';

const demo = [
  { id:'b1', college:'ABC College', date:'2025-10-20', status:'accepted', amount:25000 },
  { id:'b2', college:'XYZ Institute', date:'2025-11-05', status:'pending', amount:40000 }
];

export default function ViewBookings() {
  return (
    <Box sx={{ p:3 }}>
      <Paper sx={{ p:2 }}>
        <Typography variant="h6">Bookings Received</Typography>
        <Table>
          <TableHead><TableRow><TableCell>College</TableCell><TableCell>Date</TableCell><TableCell>Status</TableCell><TableCell>Amount</TableCell><TableCell>Action</TableCell></TableRow></TableHead>
          <TableBody>
            {demo.map(d => (
              <TableRow key={d.id}>
                <TableCell>{d.college}</TableCell>
                <TableCell>{d.date}</TableCell>
                <TableCell>{d.status}</TableCell>
                <TableCell>₹{d.amount}</TableCell>
                <TableCell>
                  <Button onClick={() => alert('Mark complete (demo)')}>Mark Complete</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>
    </Box>
  );
}

