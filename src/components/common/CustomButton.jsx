import { memo } from 'react';
import { Button } from '@mui/material';

const CustomButton = memo(({ children, variant = 'contained', color = 'primary', fullWidth = false, size = 'medium', sx = {}, ...props }) => {
  return (
    <Button
      variant={variant}
      color={color}
      fullWidth={fullWidth}
      size={size}
      sx={{
        borderRadius: '8px',
        fontWeight: 600,
        ...sx,
      }}
      {...props}
    >
      {children}
    </Button>
  );
});

CustomButton.displayName = 'CustomButton';

export default CustomButton;
