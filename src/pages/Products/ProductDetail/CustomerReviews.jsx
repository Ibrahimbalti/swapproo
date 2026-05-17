import { memo, useMemo } from 'react';
import { Box, Grid, Typography, Paper, Button, Rating, LinearProgress, Avatar } from '@mui/material';
import { PlayArrow as PlayIcon } from '@mui/icons-material';

const CustomerReviews = memo(({ reviews }) => {
  const ratingBreakdown = useMemo(() => [
    { stars: 5, value: 80 },
    { stars: 4, value: 60 },
    { stars: 3, value: 30 },
    { stars: 2, value: 15 },
    { stars: 1, value: 5 },
  ], []);

  return (
    <Box sx={{ py: { xs: 6, md: 8 } }}>
      <Box sx={{ px: { md: '70px' } }}>
        <Grid container spacing={4}>
          <Grid item xs={12} md={7}>
            <Typography sx={{ fontWeight: 600, mb: 3, fontSize: '1.875rem', lineHeight: '2.25rem', color: '#0A0A0A', letterSpacing: 0 }}>
              Customer Videos & Reviews
            </Typography>

            <Box sx={{ display: 'flex', gap: 1.5, mb: 4, overflowX: 'auto', pb: 1 }}>
              {Array.from({ length: 10 }).map((_, index) => (
                <Box
                  key={index}
                  sx={{
                    minWidth: 72,
                    height: 72,
                    borderRadius: '8px',
                    backgroundColor: '#E0E0E0',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                >
                  <PlayIcon sx={{ color: '#FFFFFF', fontSize: '3rem', zIndex: 1 }} />
                  <Box sx={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(0,0,0,0.3)' }} />
                </Box>
              ))}
            </Box>

            {reviews.map((review) => (
              <Box key={review.id} sx={{ mb: 3, pb: 3, borderBottom: '1px solid #E0E0E0' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1.5 }}>
                  <Avatar src={review.avatar} sx={{ width: 36, height: 36, mr: 1.5 }}>
                    {review.name.charAt(0)}
                  </Avatar>
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                      {review.name}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {review.date}
                    </Typography>
                  </Box>
                  <Rating value={review.rating} readOnly size="small" sx={{ color: '#FFC107' }} />
                </Box>
                <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                  {review.comment}
                </Typography>
                {review.hasVideo && (
                  <Box
                    sx={{
                      mt: 2,
                      width: 80,
                      height: 80,
                      borderRadius: '8px',
                      backgroundColor: '#E0E0E0',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                    }}
                  >
                    <PlayIcon sx={{ color: '#666666', fontSize: '3rem' }} />
                  </Box>
                )}
              </Box>
            ))}
            <Box sx={{ textAlign: 'center', mt: 2 }}>
              <Button
                variant="outlined"
                sx={{
                  borderColor: '#E0E0E0',
                  color: '#222222',
                  textTransform: 'none',
                  borderRadius: '20px',
                  px: 4,
                  fontSize: '0.85rem',
                }}
              >
                Show all
              </Button>
            </Box>
          </Grid>

          <Grid item xs={12} md={5}>
            <Typography sx={{ fontWeight: 700, mb: 2, fontSize: '1.5rem', color: '#0A0A0A' }}>
              Average Rating
            </Typography>

            <Paper
              elevation={0}
              sx={{ border: '1px solid #E0E0E0', borderRadius: '12px', p: 3 }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 0.5 }}>
                <Typography sx={{ fontWeight: 700, mr: 1, fontSize: '2rem', color: '#0A0A0A' }}>
                  4.5
                </Typography>
                <Rating value={4.5} readOnly precision={0.5} sx={{ color: '#FFC107' }} />
              </Box>
              <Typography sx={{ mb: 3, fontSize: '0.85rem', color: '#737373' }}>
                Based on 65 verified reviews
              </Typography>

              {ratingBreakdown.map((item) => (
                <Box key={item.stars} sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <Typography sx={{ minWidth: 16, fontWeight: 600, color: '#0A0A0A', fontSize: '0.85rem' }}>
                    {item.stars}
                  </Typography>
                  <LinearProgress
                    variant="determinate"
                    value={item.value}
                    sx={{
                      flex: 1,
                      mx: 1.5,
                      height: 8,
                      borderRadius: 4,
                      backgroundColor: '#E0E0E0',
                      '& .MuiLinearProgress-bar': { backgroundColor: '#FFC107', borderRadius: 4 },
                    }}
                  />
                </Box>
              ))}

              <Box sx={{ mt: 3 }}>
                <Typography sx={{ fontWeight: 700, mb: 1, fontSize: '1rem', color: '#0A0A0A' }}>
                  Write your Review
                </Typography>
                <Typography sx={{ mb: 2, fontSize: '0.875rem', color: '#737373', lineHeight: 1.5 }}>
                  Share your feedback and help create a better Trade-in experience for everyone.
                </Typography>
                <Button
                  variant="contained"
                  fullWidth
                  sx={{
                    backgroundColor: '#222222',
                    color: '#FAFAFA',
                    textTransform: 'none',
                    borderRadius: '12px',
                    height: '48px',
                    fontWeight: 600,
                    fontSize: '0.875rem',
                    '&:hover': { backgroundColor: '#333333' },
                  }}
                >
                  Write a review
                </Button>
              </Box>
            </Paper>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
});

CustomerReviews.displayName = 'CustomerReviews';

export default CustomerReviews;
