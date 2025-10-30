import React, { useState } from 'react';
import { Paper, List, ListItem, ListItemText, TextField, IconButton } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';

export default function ChatBox({ initial = [] }) {
  const [messages, setMessages] = useState(initial);
  const [text, setText] = useState('');

  const send = () => {
    if (!text.trim()) return;
    setMessages(prev => [...prev, { from: 'you', text }]);
    setText('');
    setTimeout(() => setMessages(prev => [...prev, { from: 'them', text: 'Thanks — will check!' }]), 800);
  };

  return (
    <Paper sx={{ p: 1, height: 340, display: 'flex', flexDirection: 'column' }}>
      <List sx={{ overflow: 'auto', flex: 1 }}>
        {messages.map((m, i) => (
          <ListItem key={i}><ListItemText primary={m.text} secondary={m.from} /></ListItem>
        ))}
      </List>
      <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
        <TextField fullWidth value={text} onChange={(e) => setText(e.target.value)} placeholder="Type a message" />
        <IconButton onClick={send}><SendIcon /></IconButton>
      </div>
    </Paper>
  );
}

