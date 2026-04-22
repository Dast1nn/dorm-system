import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import TaskAltRoundedIcon from '@mui/icons-material/TaskAltRounded';
import { Box, Button, Chip, Grid, List, ListItem, ListItemIcon, ListItemText, Stack, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { PageHeader } from '../components/PageHeader';
import { SectionCard } from '../components/SectionCard';
import { StatCard } from '../components/StatCard';
import { sidebarRoutes } from '../router/appRoutes';
import { useAuthStore } from '../store/authStore';
import { getFullName } from '../utils/format';
import { canAccessRole, getRoleLabel } from '../utils/roles';

export const DashboardPage = () => {
  const user = useAuthStore((state) => state.user);

  const stats =
    user?.role === 'LEAD_ADMIN'
      ? [
          { title: 'Managed blocks', value: '4', caption: 'Floors, registration, staff, and communications in one place' },
          { title: 'Admin oversight', value: '2', caption: 'Gender admin accounts can be reviewed and updated' },
          { title: 'Meal operations', value: '3', caption: 'Breakfast, lunch, and dinner rules are ready for scheduling' },
          { title: 'Communication flow', value: 'Live', caption: 'Posts and nested comments keep residents informed' },
        ]
      : [
          { title: 'Assigned wing', value: user?.role === 'BOYS_ADMIN' ? 'Male dorm' : 'Female dorm', caption: 'Your scope controls student and meal data' },
          { title: 'Student intake', value: 'Ready', caption: 'Create residents individually or import in bulk' },
          { title: 'Meal slots', value: 'Managed', caption: 'Batch create and adjust meal timing capacity' },
          { title: 'Announcements', value: 'Open', caption: 'Publish targeted posts with nested discussions' },
        ];

  const quickLinks = sidebarRoutes.filter((route) => canAccessRole(user?.role, route.roles));

  return (
    <Stack spacing={3}>
      <PageHeader
        title={`Welcome back, ${user ? getFullName(user) : 'Administrator'}`}
        subtitle="This dashboard highlights what your role can manage today and gives quick access to the most important operational areas."
        actions={<Chip color="primary" label={getRoleLabel(user?.role)} variant="outlined" />}
      />

      <Grid container spacing={3}>
        {stats.map((stat) => (
          <Grid item key={stat.title} lg={3} md={6} xs={12}>
            <StatCard caption={stat.caption} title={stat.title} value={stat.value} />
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={3}>
        <Grid item lg={7} xs={12}>
          <SectionCard
            subtitle="These links are filtered from the central route metadata, so the sidebar and route guards stay in sync."
            title="Quick actions"
          >
            <Grid container spacing={2}>
              {quickLinks.map((route) => (
                <Grid item key={route.path} md={6} xs={12}>
                  <Box
                    sx={{
                      backgroundColor: 'rgba(255,255,255,0.72)',
                      border: '1px solid rgba(148, 163, 184, 0.16)',
                      borderRadius: 4,
                      p: 2.5,
                    }}
                  >
                    <Stack spacing={1.5}>
                      <Stack alignItems="center" direction="row" spacing={1.5}>
                        <Box sx={{ color: 'primary.main', display: 'grid', placeItems: 'center' }}>{route.icon}</Box>
                        <Typography fontWeight={800}>{route.label}</Typography>
                      </Stack>
                      <Button
                        component={RouterLink}
                        endIcon={<ArrowForwardRoundedIcon />}
                        to={route.path}
                        variant="text"
                      >
                        Open {route.label}
                      </Button>
                    </Stack>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </SectionCard>
        </Grid>

        <Grid item lg={5} xs={12}>
          <SectionCard
            subtitle="A focused checklist keeps the admin panel useful even before real dashboard analytics are connected."
            title="Today’s focus"
          >
            <List disablePadding>
              {[
                'Verify new student records and batch imports for consistency.',
                'Review active floors or registration windows before publishing announcements.',
                'Adjust meal slot capacity and registration rules for the selected date.',
                'Use post comments to respond to operational questions without leaving the panel.',
              ].map((item) => (
                <ListItem disableGutters key={item} sx={{ alignItems: 'flex-start' }}>
                  <ListItemIcon sx={{ color: 'success.main', minWidth: 34, mt: 0.25 }}>
                    <TaskAltRoundedIcon fontSize="small" />
                  </ListItemIcon>
                  <ListItemText primary={item} />
                </ListItem>
              ))}
            </List>
          </SectionCard>
        </Grid>
      </Grid>
    </Stack>
  );
};
