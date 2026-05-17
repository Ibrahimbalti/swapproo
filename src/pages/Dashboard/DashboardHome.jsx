import { memo } from 'react';
import { Box, Typography } from '@mui/material';

const DashboardHome = memo(() => {
  return (
    <Box>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>
        Dashboard
      </Typography>
      <Typography variant="body1" color="text.secondary">
        Welcome to your Swapproo dashboard. Select a section from the sidebar to get started.
      </Typography>
    </Box>
  );
});

DashboardHome.displayName = 'DashboardHome';

export default DashboardHome;
