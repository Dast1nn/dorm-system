import { Box, CircularProgress, Stack, Typography } from '@mui/material';

interface PageLoaderProps {
  message?: string;
}

export const PageLoader = ({ message = 'Loading...' }: PageLoaderProps) => (
  <Box
    sx={{
      minHeight: '60vh',
      display: 'grid',
      placeItems: 'center',
    }}
  >
    <Stack alignItems="center" spacing={2}>
      <CircularProgress color="primary" />
      <Typography color="text.secondary" variant="body2">
        {message}
      </Typography>
    </Stack>
  </Box>
);
