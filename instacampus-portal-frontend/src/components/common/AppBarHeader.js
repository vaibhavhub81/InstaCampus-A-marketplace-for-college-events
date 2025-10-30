import React from 'react';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Avatar from '@mui/material/Avatar';
import { useAuth } from '../../context/AuthContext';
import { Button } from '@mui/material';

export default function AppBarHeader({ title = 'InstaCampus', user }) {
  const { logout } = useAuth();
  return (
    <AppBar position="static" color="transparent" elevation={0} sx={{ borderBottom: '1px solid rgba(0,0,0,0.06)' }}>
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          {title}
        </Typography>
        <IconButton onClick={() => window.dispatchEvent(new CustomEvent('toggleTheme'))} aria-label="toggle-theme">
          <Brightness4Icon />
        </IconButton>
        <Avatar sx={{ ml: 2 }}>{user ? user.name[0] : 'I'}</Avatar>
        <Button
                  onClick={logout}
                  variant="contained"
                  color="primary"
                  sx={{
                    ml: 2, // margin-left
                    textTransform: 'none', // keep normal text casing
                    bgcolor: 'primary.main', // primary color from theme
                    '&:hover': {
                      bgcolor: 'primary.dark', // darker shade on hover
                    },
                    borderRadius: 1.5, // rounded corners
                    boxShadow: 2, // subtle shadow
                  }}
                >
                  Logout
                </Button>
      </Toolbar>
    </AppBar>
  );
}

