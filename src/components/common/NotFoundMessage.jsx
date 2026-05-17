import { memo } from 'react';
import { Box, Typography, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const NotFoundMessage = memo(({ title = 'Not found', buttonText = 'Go back', navigateTo = '/' }) => {
  const navigate = useNavigate();

  return (
    <Box sx={{ py: 8, textAlign: 'center', px: { md: '70px' } }}>
      <Typography variant="h4">{title}</Typography>
      <Button onClick={() => navigate(navigateTo)} sx={{ mt: 2 }}>
        {buttonText}
      </Button>
    </Box>
  );
});

NotFoundMessage.displayName = 'NotFoundMessage';

export default NotFoundMessage;
