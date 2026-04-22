import { Box, Container, Toolbar } from '@mui/material';
import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { AppHeader } from '../components/AppHeader';
import { AppSidebar, SIDEBAR_WIDTH } from '../components/AppSidebar';

export const AdminLayout = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      <AppHeader drawerWidth={SIDEBAR_WIDTH} onMenuClick={() => setMobileOpen(true)} />
      <AppSidebar mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          minHeight: '100vh',
          ml: { lg: `${SIDEBAR_WIDTH}px` },
          width: { lg: `calc(100% - ${SIDEBAR_WIDTH}px)` },
        }}
      >
        <Toolbar sx={{ minHeight: '76px !important' }} />
        <Container maxWidth="xl" sx={{ pb: 4, pt: 3 }}>
          <Outlet />
        </Container>
      </Box>
    </Box>
  );
};
