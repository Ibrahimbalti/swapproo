import { memo, useMemo } from 'react';
import { Box, Typography } from '@mui/material';
import {
  LocalOffer as OfferIcon,
  Inventory2 as PackageIcon,
  LocalShipping as ShipIcon,
} from '@mui/icons-material';

const TradeInSteps = memo(() => {
  const steps = useMemo(() => [
    { icon: 'offer', title: 'Get an instant offer', description: 'We price your device in real time, no waiting, no haggling.' },
    { icon: 'package', title: 'Pack your device', description: 'Tell us about your device and get an instant quote.' },
    { icon: 'ship', title: 'Ship free, get paid fast', description: 'Post it with our free prepaid label. Payment sent within 24hrs.' },
  ], []);

  return (
    <Box sx={{ py: '60px', mt: '50px', px: { md: '70px' }, borderTop: '1px solid #E0E0E0' }}>
      <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, flexWrap: 'wrap', gap: '44px', alignItems: 'flex-start', justifyContent: 'center' }}>
        <Typography sx={{ fontWeight: 600, textAlign: 'center', mb: 2, fontSize: '2.25rem', lineHeight: '2.5rem', color: '#0A0A0A', letterSpacing: 0, width: '100%' }}>
          Trade-in 3 Easy Steps
        </Typography>
        {steps.map((step, index) => (
          <Box key={index} sx={{ flex: 1, textAlign: 'center', px: 2 }}>
            <Box sx={{ display: 'flex', justifyContent: 'center' }}>
              {step.icon === 'offer' && <OfferIcon sx={{ fontSize: '2rem', color: '#4ADE80' }} />}
              {step.icon === 'package' && <PackageIcon sx={{ fontSize: '2rem', color: '#4ADE80' }} />}
              {step.icon === 'ship' && <ShipIcon sx={{ fontSize: '2rem', color: '#4ADE80' }} />}
            </Box>
            <Typography sx={{ fontWeight: 700, mb: 1, fontSize: '1rem', color: '#0A0A0A' }}>
              {step.title}
            </Typography>
            <Typography sx={{ fontSize: '0.875rem', color: '#737373', maxWidth: '250px', mx: 'auto', lineHeight: 1.5 }}>
              {step.description}
            </Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
});

TradeInSteps.displayName = 'TradeInSteps';

export default TradeInSteps;
