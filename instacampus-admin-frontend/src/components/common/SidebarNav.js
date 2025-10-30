import React from 'react';
import { Drawer, List, ListItemButton, ListItemText, Divider, Box } from '@mui/material';

export default function SidebarNav({ items = [] }) {
  return (
    <Drawer variant="permanent" open>
      <Box sx={{ width: 240 }}>
        <Box sx={{ p: 2, fontWeight: 'bold' }}>InstaCampus — Admin</Box>
        <Divider />
        <List>
          {items.map((it) => (
            <ListItemButton key={it.label} onClick={it.onClick}>
              <ListItemText primary={it.label} />
            </ListItemButton>
          ))}
        </List>
      </Box>
    </Drawer>
  );
}

