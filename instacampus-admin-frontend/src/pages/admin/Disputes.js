import React from 'react';
import { Box, Paper, Typography, Table, TableHead, TableRow, TableCell, TableBody, Button } from '@mui/material';

const demo = [
  { id:'d1', college:'ABC College', vendor:'Campus Caterers', status:'pending', issue:'No-show' },
  { id:'d2', college:'XYZ Institute', vendor:'Stage Co', status:'resolved', issue:'Late setup' }
];

export default function Disputes() {
  return (
    <Box sx={{ p:3, ml:30 }}>
      <Paper sx={{ p:2 }}>
        <Typography variant="h6">Dispute Resolution Center</Typography>
        <Table>
          <TableHead>
            <TableRow><TableCell>College</TableCell><TableCell>Vendor</TableCell><TableCell>Issue</TableCell><TableCell>Status</TableCell><TableCell>Action</TableCell></TableRow>
          </TableHead>
          <TableBody>
            {demo.map(d => (
              <TableRow key={d.id}>
                <TableCell>{d.college}</TableCell>
                <TableCell>{d.vendor}</TableCell>
                <TableCell>{d.issue}</TableCell>
                <TableCell>{d.status}</TableCell>
                <TableCell><Button onClick={() => alert('Open dispute (demo)')}>Open</Button></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>
    </Box>
  );
}

