import { memo } from 'react';
import { Box, Typography } from '@mui/material';

const ProductHeader = memo(({ name, image, selectedStorage, selectedNetwork, selectedCondition, currency, price }) => {
  return (
    <Box sx={{ py: 3, px: { xs: 2, md: '49px' } }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
        <Box
          component="img"
          src={image}
          alt={name}
          sx={{ width: '80px', height: '80px', objectFit: 'contain' }}
        />
        <Box>
          <Typography
            variant="h5"
            sx={{
              color: '#0A0A0A',
              fontFamily: '"Inter", sans-serif',
              letterSpacing: '0',
              lineHeight: 1.5,
              fontSize: '1.5rem',
            }}
          >
            <Box component="span" sx={{ fontWeight: 600 }}>{name}</Box>
            <Box component="span" sx={{ fontWeight: 400 }}> | {selectedStorage} | {selectedNetwork} | {selectedCondition}</Box>
          </Typography>
          <Typography
            variant="h4"
            sx={{
              color: '#0C9733',
              fontWeight: 700,
              fontSize: '2.25rem',
              lineHeight: 1.2,
              letterSpacing: '0',
              fontFamily: '"Inter", sans-serif',
            }}
          >
            {currency}{price}
          </Typography>
        </Box>
      </Box>
      <Box sx={{ borderBottom: '1px solid #E0E0E0', mt: 3 }} />
    </Box>
  );
});

ProductHeader.displayName = 'ProductHeader';

export default ProductHeader;
