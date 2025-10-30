import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Stepper,
  Step,
  StepLabel,
  TextField,
} from '@mui/material';

export default function BookingModal({ open, onClose, vendor, onConfirm }) {
  const [active, setActive] = useState(0);
  const steps = ['Select Date', 'Payment', 'Confirm'];

  const next = () => setActive((a) => Math.min(a + 1, steps.length - 1));
  const back = () => setActive((a) => Math.max(a - 1, 0));

  return (
    <Dialog open={open} fullWidth maxWidth="sm">
      <DialogTitle>Book {vendor?.name}</DialogTitle>
      <DialogContent>
        <Stepper activeStep={active} alternativeLabel>
          {steps.map((s) => (
            <Step key={s}><StepLabel>{s}</StepLabel></Step>
          ))}
        </Stepper>
        {active === 0 && (
          <div style={{ padding: 12 }}>
            <TextField label="Event Date" type="date" fullWidth InputLabelProps={{ shrink: true }} />
            <TextField label="Notes" fullWidth multiline rows={3} sx={{ mt: 2 }} />
          </div>
        )}
        {active === 1 && (
          <div style={{ padding: 12 }}>
            <TextField label="Advance Amount" fullWidth />
            <p style={{ marginTop: 8 }}>Escrow: money will be held until service completion (demo).</p>
          </div>
        )}
        {active === 2 && (
          <div style={{ padding: 12 }}>
            <p>Confirm your booking for <strong>{vendor?.name}</strong>.</p>
          </div>
        )}
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        {active > 0 && <Button onClick={back}>Back</Button>}
        {active < steps.length - 1 ? (
          <Button onClick={next} variant="contained">Next</Button>
        ) : (
          <Button onClick={() => { onConfirm && onConfirm(); onClose(); }} variant="contained">Confirm</Button>
        )}
      </DialogActions>
    </Dialog>
  );
}

