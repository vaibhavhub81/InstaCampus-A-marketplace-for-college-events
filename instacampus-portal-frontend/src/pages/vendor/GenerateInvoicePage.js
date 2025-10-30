import React, { useRef } from 'react';
import { Box, Typography, Paper, Table, TableHead, TableRow, TableCell, TableBody, Button } from '@mui/material';
import { useReactToPrint } from 'react-to-print';

// Demo invoice data
const invoiceData = {
  vendor: 'Vendor X',
  client: 'ABC University',
  invoiceNumber: 'INV-2025-001',
  date: '2025-10-14',
  services: [
    { title: 'Catering - Basic', price: 25000 },
    { title: 'Stage & Lights - Premium', price: 40000 },
    { title: 'Decor', price: 15000 }
  ]
};

export default function InvoicePage({ sidebarWidth = 240 }) {
  const componentRef = useRef();

  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
    documentTitle: invoiceData.invoiceNumber
  });

  const totalAmount = invoiceData.services.reduce((sum, s) => sum + s.price, 0);

  return (
    <Box sx={{ p: 3, bgcolor: '#121212', minHeight: '100vh' }}>
      <Box sx={{ ml: `${sidebarWidth}px`, width: `calc(100% - ${sidebarWidth}px)` }}>
        <Typography variant="h4" gutterBottom color="primary">
          Invoice
        </Typography>

        <Paper ref={componentRef} sx={{ p: 3, bgcolor: '#1E1E1E', color: '#fff' }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
            <Box>
              <Typography variant="h6">Vendor:</Typography>
              <Typography>{invoiceData.vendor}</Typography>
            </Box>
            <Box>
              <Typography variant="h6">Client:</Typography>
              <Typography>{invoiceData.client}</Typography>
            </Box>
          </Box>

          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
            <Typography>Invoice #: {invoiceData.invoiceNumber}</Typography>
            <Typography>Date: {invoiceData.date}</Typography>
          </Box>

          <Table sx={{ mt: 2, bgcolor: '#121212' }}>
            <TableHead>
              <TableRow>
                <TableCell>Service</TableCell>
                <TableCell>Price</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {invoiceData.services.map((s, i) => (
                <TableRow key={i}>
                  <TableCell>{s.title}</TableCell>
                  <TableCell>₹{s.price}</TableCell>
                </TableRow>
              ))}
              <TableRow>
                <TableCell><strong>Total</strong></TableCell>
                <TableCell><strong>₹{totalAmount}</strong></TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </Paper>

        <Button
          variant="contained"
          color="primary"
          sx={{ mt: 3 }}
          onClick={handlePrint}
        >
          Download / Print Invoice
        </Button>
      </Box>
    </Box>
  );
}
