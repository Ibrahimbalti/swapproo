import { memo } from 'react';
import { Box, InputBase } from '@mui/material';

const SearchInput = memo(({ placeholder = 'Search product', value, onChange, width = '288px' }) => {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        border: '1px solid #E5E5E5',
        borderRadius: '6px',
        px: 1.5,
        width,
        height: '32px',
        justifyContent: 'center',
      }}
    >
      <InputBase
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        sx={{ flex: 1, fontSize: '0.875rem' }}
      />
    </Box>
  );
});

SearchInput.displayName = 'SearchInput';

export default SearchInput;
