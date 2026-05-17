import { memo } from 'react';
import { Box, Typography } from '@mui/material';
import { useLocation } from 'react-router-dom';

const ComingSoon = memo(() => {
  const location = useLocation();
  const pageName = location.pathname.split('/').pop();
  const title = pageName.charAt(0).toUpperCase() + pageName.slice(1);

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '60vh',
      }}
    >
      <Typography sx={{ fontSize: '2.5rem', fontWeight: 700, color: '#222222', mb: 1 }}>
        Coming Soon
      </Typography>
      <Typography sx={{ fontSize: '1rem', color: '#666666' }}>
        The <strong>{title}</strong> page is under development.
      </Typography>
    </Box>
  );
});

ComingSoon.displayName = 'ComingSoon';

export default ComingSoon;
