import { memo } from 'react';
import { Box, Typography, TextField, Button, IconButton } from '@mui/material';
import { Instagram, Facebook, LinkedIn } from '@mui/icons-material';

const Footer = memo(() => {
  const footerLinks = {
    Company: ['About Swapproo', 'Contact us', 'Knowledge Base', 'Blogs'],
    Information: ['Tracking', 'Device Grading', 'Sustainability', 'Insurance'],
    Legal: ['Terms & conditions', 'Privacy policy', 'Return & Shipping', 'Order Processing'],
  };

  return (
    <Box component="footer" sx={{ borderTop: '1px solid #E0E0E0' }}>
      <Box sx={{ px: { md: '70px' }, py: '48px' }}>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: { xs: 4, md: 0 }, justifyContent: 'space-between' }}>
          <Box sx={{ minWidth: '200px' }}>
            <Typography sx={{ fontWeight: 600, mb: 2, fontSize: '1.25rem', lineHeight: '1.75rem', letterSpacing: 0, color: '#0A0A0A' }}>
              Contact
            </Typography>
            <Typography sx={{ fontSize: '1rem', fontWeight: 400, color: '#0A0A0A', mb: 0.5, lineHeight: 1.5, letterSpacing: 0 }}>
              Shop OO9A, Level 4, Block A
            </Typography>
            <Typography sx={{ fontSize: '1rem', fontWeight: 400, color: '#0A0A0A', mb: 1.5, lineHeight: 1.5, letterSpacing: 0 }}>
              Demo Park, Ottawa
            </Typography>
            <Typography sx={{ fontSize: '1rem', fontWeight: 400, color: '#0A0A0A', mb: 0.5, lineHeight: 1.5, letterSpacing: 0 }}>
              +1-613-598-6981
            </Typography>
            <Typography sx={{ fontSize: '1rem', fontWeight: 400, color: '#0A0A0A', lineHeight: 1.5, letterSpacing: 0 }}>
              support@swapproo.com
            </Typography>
          </Box>

          {Object.entries(footerLinks).map(([title, links]) => (
            <Box key={title} sx={{ minWidth: '120px' }}>
              <Typography sx={{ fontWeight: 600, mb: 2, fontSize: '1.25rem', lineHeight: '1.75rem', letterSpacing: 0, color: '#0A0A0A' }}>
                {title}
              </Typography>
              {links.map((link) => (
                <Typography
                  key={link}
                  sx={{
                    fontSize: '1rem',
                    fontWeight: 400,
                    color: '#737373',
                    mb: 1,
                    cursor: 'pointer',
                    lineHeight: 1.5,
                    letterSpacing: 0,
                    '&:hover': { color: '#0A0A0A' },
                  }}
                >
                  {link}
                </Typography>
              ))}
            </Box>
          ))}

          <Box sx={{ minWidth: '220px', maxWidth: '260px' }}>
            <Typography sx={{ fontWeight: 600, mb: 2, fontSize: '1.125rem', lineHeight: '1.75rem', letterSpacing: 0, color: '#0A0A0A' }}>
              Trade-in, Built For Your Store
            </Typography>
            <TextField
              placeholder="Business email address"
              size="small"
              fullWidth
              sx={{
                mb: 1.5,
                '& .MuiOutlinedInput-root': {
                  borderRadius: '8px',
                  fontSize: '0.8rem',
                  height: '36px',
                },
              }}
            />
            <Button
              variant="outlined"
              fullWidth
              sx={{
                borderColor: '#E0E0E0',
                color: '#171717',
                textTransform: 'none',
                borderRadius: '8px',
                fontSize: '0.875rem',
                height: '36px',
                fontWeight: 500,
                lineHeight: 1.43,
                letterSpacing: 0,
                '&:hover': {
                  borderColor: '#171717',
                },
              }}
            >
              Get started free
            </Button>
            <Box sx={{ display: 'flex', gap: 1.5, mt: 2 }}>
              <IconButton size="small" sx={{ color: '#0A0A0A', p: 0 }}>
                <Instagram sx={{ fontSize: '24px' }} />
              </IconButton>
              <IconButton size="small" sx={{ color: '#0A0A0A', p: 0 }}>
                <Facebook sx={{ fontSize: '24px' }} />
              </IconButton>
              <IconButton size="small" sx={{ color: '#0A0A0A', p: 0 }}>
                <LinkedIn sx={{ fontSize: '24px' }} />
              </IconButton>
            </Box>
          </Box>
        </Box>
      </Box>

      <Box sx={{ borderTop: '1px solid #E0E0E0', textAlign: 'center', py: 3, px: { md: '70px' } }}>
        <Typography sx={{ fontSize: '1rem', fontWeight: 400, lineHeight: 1.5, letterSpacing: 0, color: '#0A0A0A' }}>
          © 2026 SWAPPROO. All rights reserved.
        </Typography>
      </Box>
    </Box>
  );
});

Footer.displayName = 'Footer';

export default Footer;
