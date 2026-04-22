import HomeRoundedIcon from '@mui/icons-material/HomeRounded';
import { Button, Stack, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

export const NotFoundPage = () => {
  const token = useAuthStore((state) => state.token);

  return (
    <Stack alignItems="center" justifyContent="center" minHeight="100vh" spacing={2} textAlign="center">
      <Typography variant="h2">404</Typography>
      <Typography maxWidth={420} variant="body1">
        The page you’re looking for does not exist or is outside your current admin route scope.
      </Typography>
      <Button
        component={RouterLink}
        startIcon={<HomeRoundedIcon />}
        to={token ? '/dashboard' : '/login'}
        variant="contained"
      >
        Go back
      </Button>
    </Stack>
  );
};
