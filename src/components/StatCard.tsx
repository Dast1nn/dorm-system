import TrendingUpRoundedIcon from '@mui/icons-material/TrendingUpRounded';
import { Box, Card, CardContent, Stack, Typography } from '@mui/material';

interface StatCardProps {
  title: string;
  value: string;
  caption: string;
}

export const StatCard = ({ title, value, caption }: StatCardProps) => (
  <Card sx={{ height: '100%' }}>
    <CardContent sx={{ p: 3 }}>
      <Stack direction="row" justifyContent="space-between" spacing={2}>
        <Box>
          <Typography color="text.secondary" mb={1} variant="body2">
            {title}
          </Typography>
          <Typography mb={1} variant="h4">
            {value}
          </Typography>
          <Typography color="text.secondary" variant="body2">
            {caption}
          </Typography>
        </Box>
        <Box
          sx={{
            alignItems: 'center',
            backgroundColor: 'rgba(15, 118, 110, 0.12)',
            borderRadius: 4,
            color: 'primary.main',
            display: 'grid',
            height: 52,
            placeItems: 'center',
            width: 52,
          }}
        >
          <TrendingUpRoundedIcon />
        </Box>
      </Stack>
    </CardContent>
  </Card>
);
