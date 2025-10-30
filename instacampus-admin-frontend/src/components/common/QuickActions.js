import React, { useState } from 'react';
import ActionModal from './ActionModal';
import { Button, Stack } from '@mui/material';
import { useNotify } from './NotificationProvider';

const QuickActions = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalContent, setModalContent] = useState({});
  const notify = useNotify();

  const handleAction = (title, content) => {
    setModalContent({ title, content });
    setModalOpen(true);
  };

  const handleConfirm = () => {
    setModalOpen(false);
    notify(`${modalContent.title} executed successfully!`, { variant: 'success' });
  };

  return (
    <>
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
        <Button variant="contained" color="primary" onClick={() => handleAction('Approve Vendors', 'Confirm vendor approvals')}>Approve Vendors</Button>
        <Button variant="contained" color="success" onClick={() => handleAction('Approve Colleges', 'Confirm college approvals')}>Approve Colleges</Button>
        <Button variant="contained" color="secondary" onClick={() => handleAction('Generate Reports', 'Generate analytics reports')}>Generate Reports</Button>
        <Button variant="outlined" color="error" onClick={() => handleAction('Flag Disputes', 'Review flagged disputes')}>Flag Disputes</Button>
      </Stack>

      <ActionModal open={modalOpen} handleClose={() => setModalOpen(false)} title={modalContent.title} content={modalContent.content} />
    </>
  );
};

export default QuickActions;
