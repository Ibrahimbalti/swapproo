import { memo } from 'react';
import { Typography, Box } from '@mui/material';

const SectionTitle = memo(({ title, subtitle, align = 'center', sx = {} }) => {
  return (
    <Box sx={{ textAlign: align, mb: 4, ...sx }}>
      <Typography variant="h2" component="h2" sx={{ fontWeight: 700, mb: subtitle ? 1.5 : 0 }}>
        {title}
      </Typography>
      {subtitle && (
        <Typography variant="body1" color="text.secondary">
          {subtitle}
        </Typography>
      )}
    </Box>
  );
});

SectionTitle.displayName = 'SectionTitle';

export default SectionTitle;
