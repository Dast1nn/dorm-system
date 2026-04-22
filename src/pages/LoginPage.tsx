import ShieldRoundedIcon from '@mui/icons-material/ShieldRounded';
import { LoadingButton } from '@mui/lab';
import { Alert, Box, Card, CardContent, Grid, Stack, TextField, Typography } from '@mui/material';
import { type FormEvent, useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { PageLoader } from '../components/PageLoader';
import { useAuthStore } from '../store/authStore';
import { useUiStore } from '../store/uiStore';
import { getErrorMessage } from '../utils/http';

export const LoginPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const initialized = useAuthStore((state) => state.initialized);
  const token = useAuthStore((state) => state.token);
  const user = useAuthStore((state) => state.user);
  const login = useAuthStore((state) => state.login);
  const isLoading = useAuthStore((state) => state.isLoading);
  const showSnackbar = useUiStore((state) => state.showSnackbar);
  const [credentials, setCredentials] = useState({
    email: '',
    password: '',
  });

  if (!initialized && token) {
    return <PageLoader message="Validating your session..." />;
  }

  if (token && user) {
    return <Navigate replace to="/dashboard" />;
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    try {
      await login(credentials);
      showSnackbar('Login successful. Welcome back.', 'success');
      const destination = (location.state as { from?: { pathname?: string } } | null)?.from?.pathname ?? '/dashboard';
      navigate(destination, { replace: true });
    } catch (error) {
      showSnackbar(getErrorMessage(error, 'Unable to sign in with those credentials.'), 'error');
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'grid',
        placeItems: 'stretch',
      }}
    >
      <Grid container sx={{ minHeight: '100vh' }}>
        <Grid
          item
          lg={7}
          md={6}
          sx={{
            background:
              'radial-gradient(circle at 20% 20%, rgba(94,234,212,0.18), transparent 32%), linear-gradient(145deg, #0f766e 0%, #164e63 42%, #0f172a 100%)',
            color: 'common.white',
            display: { md: 'flex', xs: 'none' },
            p: { lg: 8, md: 5 },
          }}
        >
          <Stack justifyContent="space-between" sx={{ width: '100%' }}>
            <Box>
              <Stack alignItems="center" direction="row" spacing={2}>
                <Box
                  sx={{
                    alignItems: 'center',
                    bgcolor: 'rgba(255,255,255,0.12)',
                    border: '1px solid rgba(255,255,255,0.14)',
                    borderRadius: 4,
                    display: 'grid',
                    height: 60,
                    placeItems: 'center',
                    width: 60,
                  }}
                >
                  <ShieldRoundedIcon fontSize="large" />
                </Box>
                <Box>
                  <Typography variant="h4">Dormitory Admin Panel</Typography>
                  <Typography color="rgba(255,255,255,0.76)" variant="body1">
                    Secure operations for admissions, floors, posts, and meal planning
                  </Typography>
                </Box>
              </Stack>
            </Box>

            <Stack maxWidth={560} spacing={3}>
              <Typography lineHeight={1.1} variant="h2">
                Manage your dorm ecosystem from a role-aware control center.
              </Typography>
              <Typography color="rgba(255,255,255,0.8)" variant="body1">
                The frontend restores staff sessions, applies route-level access control, and keeps API communication
                centralized for maintainable growth.
              </Typography>
            </Stack>

            <Alert
              sx={{
                backgroundColor: 'rgba(255,255,255,0.12)',
                border: '1px solid rgba(255,255,255,0.14)',
                color: 'common.white',
                '& .MuiAlert-icon': { color: 'common.white' },
              }}
              variant="outlined"
            >
              Authentication is configured for a JWT login flow with a follow-up request to <strong>/api/auth/me</strong>.
            </Alert>
          </Stack>
        </Grid>

        <Grid item lg={5} md={6} xs={12}>
          <Box
            sx={{
              alignItems: 'center',
              display: 'flex',
              justifyContent: 'center',
              minHeight: '100%',
              px: { sm: 4, xs: 2 },
              py: 6,
            }}
          >
            <Card sx={{ maxWidth: 520, width: '100%' }}>
              <CardContent sx={{ p: { sm: 4, xs: 3 } }}>
                <Stack component="form" onSubmit={handleSubmit} spacing={3}>
                  <Box>
                    <Typography mb={1} variant="h4">
                      Sign in
                    </Typography>
                    <Typography color="text.secondary" variant="body2">
                      Use your administrator account to access the dashboard.
                    </Typography>
                  </Box>

                  <TextField
                    autoComplete="email"
                    label="Email"
                    onChange={(event) => setCredentials((prev) => ({ ...prev, email: event.target.value }))}
                    required
                    type="email"
                    value={credentials.email}
                  />
                  <TextField
                    autoComplete="current-password"
                    label="Password"
                    onChange={(event) => setCredentials((prev) => ({ ...prev, password: event.target.value }))}
                    required
                    type="password"
                    value={credentials.password}
                  />

                  <LoadingButton fullWidth loading={isLoading} size="large" type="submit" variant="contained">
                    Continue to dashboard
                  </LoadingButton>
                </Stack>
              </CardContent>
            </Card>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};
