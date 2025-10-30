import React, { useState } from 'react';
import { Box, Paper, Typography, Table, TableHead, TableRow, TableCell, TableBody, Button } from '@mui/material';

const demo = [
  { id: 's1', title: 'Catering - Basic', price: 20000 },
  { id: 's2', title: 'Stage & Light - Premium', price: 45000 },
];

export default function ManageServices({ sidebarWidth = 240 }) {
  const [rows, setRows] = useState(demo);

  const add = () => setRows([...rows, { id: `s${rows.length + 1}`, title: 'New Service', price: 10000 }]);

  return (
    <Box sx={{ p: 3, bgcolor: '#121212', minHeight: '100vh' }}>
      <Box sx={{ ml: `${sidebarWidth}px`, width: `calc(100% - ${sidebarWidth}px)` }}>
        <Paper sx={{ p: 2, bgcolor: '#1E1E1E', color: '#fff' }}>
          <Typography variant="h6" color="primary">
            Manage Services
          </Typography>
          <Button variant="contained" sx={{ mt: 1 }} onClick={add}>
            Add Service (demo)
          </Button>
          <Table sx={{ mt: 2 }}>
            <TableHead>
              <TableRow>
                <TableCell>Title</TableCell>
                <TableCell>Price</TableCell>
                <TableCell>Action</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {rows.map((r) => (
                <TableRow key={r.id}>
                  <TableCell>{r.title}</TableCell>
                  <TableCell>₹{r.price}</TableCell>
                  <TableCell>
                    <Button onClick={() => alert('Edit (demo)')}>Edit</Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Paper>
      </Box>
    </Box>
  );
}
