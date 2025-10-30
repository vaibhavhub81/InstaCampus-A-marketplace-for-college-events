import React, { useState } from 'react';
import { Box, Paper, TextField, Button, Typography, FormControlLabel, Checkbox, Dialog, DialogTitle, DialogContent, DialogActions } from '@mui/material';
import { useNavigate } from 'react-router-dom';

export default function CollegeRegister() {
  const nav = useNavigate();

  const [form, setForm] = useState({
    name: '',
    email: '',
    confirmEmail: '',
    contact: '',
    address: '',
    website: '',
    agree: false
  });

  const [verified, setVerified] = useState({ email: false, contact: false });
  const [errors, setErrors] = useState({});
  const [otpDialog, setOtpDialog] = useState({ open: false, field: '', otp: '', input: '' });

  // Simulated OTP generator
  const generateOTP = () => Math.floor(100000 + Math.random() * 900000).toString();

  const handleVerifyClick = (field) => {
    const otp = generateOTP();
    setOtpDialog({ open: true, field, otp, input: '' });
    alert(`Simulated OTP sent to ${field === 'email' ? form.email : form.contact}: ${otp}`);
  };

  const handleOtpConfirm = () => {
    if (otpDialog.input === otpDialog.otp) {
      setVerified(prev => ({ ...prev, [otpDialog.field]: true }));
      alert(`${otpDialog.field === 'email' ? 'Email' : 'Phone'} verified successfully`);
      setOtpDialog({ ...otpDialog, open: false });
    } else {
      alert('Incorrect OTP. Try again.');
    }
  };

  const validate = () => {
    const errs = {};
    if (!form.name) errs.name = 'College name is required';
    if (!form.email || !/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Valid email required';
    if (form.email !== form.confirmEmail) errs.confirmEmail = 'Emails must match';
    if (!verified.email) errs.emailVerify = 'Email must be verified';
    if (!form.contact || !/^\d{10}$/.test(form.contact)) errs.contact = 'Valid 10-digit number required';
    if (!verified.contact) errs.contactVerify = 'Phone must be verified';
    if (!form.address) errs.address = 'Address required';
    if (!form.agree) errs.agree = 'You must accept terms';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    alert('Registered (demo). Admin will verify your details.');
    nav('/college/login');
  };

  return (
    <Box sx={{ display: 'flex', height: '100vh', alignItems: 'center', justifyContent: 'center' }}>
      <Paper sx={{ p: 4, width: 600 }}>
        <Typography variant="h5" gutterBottom>College Registration</Typography>
        <form onSubmit={handleSubmit}>
          <TextField
            label="College Name"
            fullWidth sx={{ mt: 2 }}
            value={form.name} onChange={e => setForm({...form, name: e.target.value})}
            error={!!errors.name} helperText={errors.name}
          />

          <TextField
            label="Official Email"
            fullWidth sx={{ mt: 2 }}
            value={form.email} onChange={e => setForm({...form, email: e.target.value})}
            error={!!errors.email} helperText={errors.email}
          />
          <Button variant="outlined" sx={{ mt:1 }} onClick={() => handleVerifyClick('email')} disabled={verified.email}>
            {verified.email ? 'Verified' : 'Verify Email'}
          </Button>
          {errors.emailVerify && <Typography color="error">{errors.emailVerify}</Typography>}

          <TextField
            label="Confirm Email"
            fullWidth sx={{ mt: 2 }}
            value={form.confirmEmail} onChange={e => setForm({...form, confirmEmail: e.target.value})}
            error={!!errors.confirmEmail} helperText={errors.confirmEmail}
          />

          <TextField
            label="Contact Number"
            fullWidth sx={{ mt: 2 }}
            value={form.contact} onChange={e => setForm({...form, contact: e.target.value})}
            error={!!errors.contact} helperText={errors.contact}
          />
          <Button variant="outlined" sx={{ mt:1 }} onClick={() => handleVerifyClick('contact')} disabled={verified.contact}>
            {verified.contact ? 'Verified' : 'Verify Phone'}
          </Button>
          {errors.contactVerify && <Typography color="error">{errors.contactVerify}</Typography>}

          <TextField
            label="College Address"
            fullWidth sx={{ mt: 2 }}
            value={form.address} onChange={e => setForm({...form, address: e.target.value})}
            error={!!errors.address} helperText={errors.address}
          />
          <TextField
            label="Website (optional)"
            fullWidth sx={{ mt: 2 }}
            value={form.website} onChange={e => setForm({...form, website: e.target.value})}
          />

          <FormControlLabel
            control={<Checkbox checked={form.agree} onChange={e => setForm({...form, agree: e.target.checked})} />}
            label="I accept the terms & conditions"
          />
          {errors.agree && <Typography color="error">{errors.agree}</Typography>}

          <Button type="submit" variant="contained" fullWidth sx={{ mt: 3 }}>Register</Button>
        </form>

        {/* OTP Dialog */}
        <Dialog open={otpDialog.open} onClose={() => setOtpDialog({...otpDialog, open:false})}>
          <DialogTitle>Enter OTP</DialogTitle>
          <DialogContent>
            <TextField
              label="OTP"
              fullWidth
              value={otpDialog.input}
              onChange={e => setOtpDialog({...otpDialog, input: e.target.value})}
            />
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setOtpDialog({...otpDialog, open:false})}>Cancel</Button>
            <Button onClick={handleOtpConfirm}>Verify</Button>
          </DialogActions>
        </Dialog>

      </Paper>
    </Box>
  );
}
