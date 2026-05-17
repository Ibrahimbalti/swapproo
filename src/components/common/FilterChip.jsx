import { memo } from 'react';
import { Chip } from '@mui/material';
import { AddCircleOutline as AddIcon } from '@mui/icons-material';

const FilterChip = memo(({ label, onClick }) => {
  return (
    <Chip
      icon={<AddIcon sx={{ fontSize: '1.1rem', fontWeight: 'bold' }} />}
      label={label}
      variant="outlined"
      onClick={onClick}
      sx={{
        border: '1px solid #E5E5E5',
        backgroundColor: '#FFFFFF',
        fontSize: '0.875rem',
        fontWeight: 600,
        lineHeight: '1.25rem',
        letterSpacing: '0%',
        color: '#0A0A0A',
        height: '40px',
        borderRadius: '8px',
        px: '24px',
        py: '10px',
        gap: '8px',
        '& .MuiChip-icon': { color: '#0A0A0A', marginLeft: '0px', marginRight: '8px' },
        '& .MuiChip-label': { px: 0 },
      }}
    />
  );
});

FilterChip.displayName = 'FilterChip';

export default FilterChip;
