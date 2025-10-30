import React, { useState } from 'react';
import { Box, Paper, Typography, Button, Table, TableHead, TableRow, TableCell, TableBody } from '@mui/material';

const demo = [
  { id:'c1', name:'ABC College', status:'active' },
  { id:'c2', name:'XYZ Institute', status:'pending' }
];

export default function ManageColleges() {
  const [rows, setRows] = useState(demo);
  const update = (id, s) => setRows(rows.map(r => r.id === id ? {...r, status: s} : r));
  return (
    <Box sx={{ p:3, ml:30 }}>
      <Paper sx={{ p:2 }}>
        <Typography variant="h6">Manage Colleges</Typography>
        <Table>
          <TableHead>
            <TableRow><TableCell>Name</TableCell><TableCell>Status</TableCell><TableCell>Actions</TableCell></TableRow>
          </TableHead>
          <TableBody>
            {rows.map(r => (
              <TableRow key={r.id}>
                <TableCell>{r.name}</TableCell>
                <TableCell>{r.status}</TableCell>
                <TableCell>
                  <Button onClick={() => update(r.id, 'active')} variant="contained" size="small" sx={{ mr:1 }}>Approve</Button>
                  <Button onClick={() => update(r.id, 'rejected')} variant="outlined" size="small">Reject</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>
    </Box>
  );
}

