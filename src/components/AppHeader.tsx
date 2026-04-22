import LogoutRoundedIcon from '@mui/icons-material/LogoutRounded';
import MenuRoundedIcon from '@mui/icons-material/MenuRounded';
import { AppBar, Avatar, Box, IconButton, Menu, MenuItem, Stack, Toolbar, Typography } from '@mui/material';
import { useState } from 'react';
import { useAuthStore } from '../store/authStore';
import { getFullName } from '../utils/format';
import { getRoleLabel } from '../utils/roles';

interface AppHeaderProps {
  drawerWidth: number;
  onMenuClick: () => void;
}

export const AppHeader = ({ drawerWidth, onMenuClick }: AppHeaderProps) => {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const initials = `${user?.name?.[0] ?? ''}${user?.surname?.[0] ?? ''}`.toUpperCase() || 'AD';

  return (
    <AppBar
      position="fixed"
      sx={{
        ml: { lg: `${drawerWidth}px` },
        width: { lg: `calc(100% - ${drawerWidth}px)` },
      }}
    >
      <Toolbar sx={{ minHeight: 76 }}>
        <IconButton color="inherit" onClick={onMenuClick} sx={{ display: { lg: 'none' }, mr: 1 }}>
          <MenuRoundedIcon />
        </IconButton>

        <Box sx={{ flexGrow: 1 }}>
          <Typography fontWeight={800} variant="h6">
            Dormitory Management
          </Typography>
          <Typography color="rgba(255,255,255,0.78)" variant="body2">
            Centralized operations for residents, staff, meals, and notices
          </Typography>
        </Box>

        <Stack
          alignItems="center"
          direction="row"
          onClick={(event) => setAnchorEl(event.currentTarget)}
          spacing={1.5}
          sx={{
            borderRadius: 99,
            cursor: 'pointer',
            px: 1,
            py: 0.5,
            transition: 'background-color 150ms ease',
            '&:hover': {
              backgroundColor: 'rgba(255,255,255,0.08)',
            },
          }}
        >
          <Avatar sx={{ bgcolor: 'secondary.main', color: 'secondary.contrastText' }}>{initials}</Avatar>
          <Box sx={{ display: { md: 'block', xs: 'none' } }}>
            <Typography fontWeight={700} variant="body2">
              {user ? getFullName(user) : 'Admin User'}
            </Typography>
            <Typography color="rgba(255,255,255,0.78)" variant="caption">
              {getRoleLabel(user?.role)}
            </Typography>
          </Box>
        </Stack>

        <Menu anchorEl={anchorEl} onClose={() => setAnchorEl(null)} open={Boolean(anchorEl)}>
          <MenuItem
            onClick={() => {
              setAnchorEl(null);
              logout();
            }}
          >
            <Stack alignItems="center" direction="row" spacing={1}>
              <LogoutRoundedIcon fontSize="small" />
              <Typography variant="body2">Logout</Typography>
            </Stack>
          </MenuItem>
        </Menu>
      </Toolbar>
    </AppBar>
  );
};
