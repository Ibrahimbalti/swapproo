import { memo } from 'react';
import { Box, Grid, Typography, Card, CardMedia } from '@mui/material';

const BlogSection = memo(({ blogPosts }) => {
  return (
    <Box sx={{ py: '80px' }}>
      <Box sx={{ px: { md: '70px' } }}>
        <Typography sx={{ fontWeight: 700, mb: 1, fontSize: '1.875rem', lineHeight: '2.25rem', color: '#0A0A0A' }}>
          Build Better Products with Insights & Inspiration.
        </Typography>
        <Typography sx={{ mb: 5, fontSize: '1rem', color: '#737373', lineHeight: 1.5 }}>
          Practical insights and real stories to guide your product from vision to reality.
        </Typography>

        <Grid container spacing={3}>
          {blogPosts.map((post) => (
            <Grid item xs={12} sm={6} md={4} key={post.id}>
              <Card
                elevation={0}
                sx={{
                  borderRadius: '16px',
                  border: '1px solid #E0E0E0',
                  height: '100%',
                  p: 2,
                  '&:hover': { boxShadow: '0px 4px 12px rgba(0,0,0,0.08)' },
                }}
              >
                <CardMedia
                  component="img"
                  image={post.image}
                  alt={post.title}
                  sx={{ height: 238, objectFit: 'cover', borderRadius: '16px' }}
                />
                <Box sx={{ pt: 2.5 }}>
                  <Typography sx={{ fontSize: '0.8rem', color: '#737373', mb: 1.5 }}>
                    {post.date}
                  </Typography>
                  <Typography sx={{ fontWeight: 500, mb: 1.5, fontSize: '1.25rem', color: '#0A0A0A', lineHeight: '1.75rem', letterSpacing: 0, whiteSpace: 'pre-line' }}>
                    {post.title}
                  </Typography>
                  <Typography sx={{ fontSize: '0.875rem', color: '#737373', lineHeight: 1.6 }}>
                    {post.description}
                  </Typography>
                </Box>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Box>
  );
});

BlogSection.displayName = 'BlogSection';

export default BlogSection;
