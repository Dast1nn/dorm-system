import type { ReactNode } from 'react';
import { Stack, Typography } from '@mui/material';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  actions?: ReactNode;
}

export const PageHeader = ({ title, subtitle, actions }: PageHeaderProps) => (
  <Stack
    alignItems={{ md: 'center', xs: 'flex-start' }}
    direction={{ md: 'row', xs: 'column' }}
    justifyContent="space-between"
    spacing={2}
  >
    <Stack spacing={0.75}>
      <Typography variant="h4">{title}</Typography>
      {subtitle ? (
        <Typography color="text.secondary" maxWidth={780} variant="body1">
          {subtitle}
        </Typography>
      ) : null}
    </Stack>
    {actions}
  </Stack>
);
