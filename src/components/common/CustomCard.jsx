import { memo } from 'react';
import { Card, CardContent, CardMedia, Typography, Box } from '@mui/material';

const CustomCard = memo(({ image, title, subtitle, description, children, sx = {}, ...props }) => {
  return (
    <Card
      sx={{
        borderRadius: '12px',
        border: '1px solid #E0E0E0',
        boxShadow: 'none',
        transition: 'box-shadow 0.3s ease',
        '&:hover': {
          boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.1)',
        },
        ...sx,
      }}
      {...props}
    >
      {image && (
        <CardMedia
          component="img"
          image={image}
          alt={title || 'Card image'}
          sx={{ height: 200, objectFit: 'cover' }}
        />
      )}
      <CardContent>
        {subtitle && (
          <Typography variant="caption" color="text.secondary" gutterBottom>
            {subtitle}
          </Typography>
        )}
        {title && (
          <Typography variant="h6" component="h3" sx={{ fontWeight: 600, mb: 1 }}>
            {title}
          </Typography>
        )}
        {description && (
          <Typography variant="body2" color="text.secondary">
            {description}
          </Typography>
        )}
        {children && <Box sx={{ mt: 1 }}>{children}</Box>}
      </CardContent>
    </Card>
  );
});

CustomCard.displayName = 'CustomCard';

export default CustomCard;
