import { memo } from 'react';
import { Box, Typography, Button } from '@mui/material';
import { NavigateBefore as PrevIcon, NavigateNext as NextIcon } from '@mui/icons-material';

const Pagination = memo(({ page, totalPages, maxVisible = 4, totalItems, itemsPerPage, onPageChange }) => {
  const visiblePages = Math.min(totalPages, maxVisible);
  const startEntry = (page - 1) * itemsPerPage + 1;
  const endEntry = Math.min(page * itemsPerPage, totalItems);

  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: { xs: 'flex-start', sm: 'center' },
        flexDirection: { xs: 'column', sm: 'row' },
        justifyContent: 'space-between',
        mt: 2.5,
        px: 0.5,
        gap: { xs: 1.5, sm: 0 },
      }}
    >
      <Typography sx={{ fontSize: '0.8rem', color: '#666666' }}>
        Showing {startEntry} to {endEntry} of {totalItems} entries
      </Typography>

      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
        <Button
          size="small"
          startIcon={<PrevIcon sx={{ fontSize: '1rem' }} />}
          disabled={page === 1}
          onClick={() => onPageChange(page - 1)}
          sx={{
            textTransform: 'none',
            fontSize: '0.8rem',
            color: '#333333',
            minWidth: 'auto',
            px: 1,
            '&.Mui-disabled': { color: '#BDBDBD' },
          }}
        >
          Previous
        </Button>

        {Array.from({ length: visiblePages }, (_, i) => i + 1).map((num) => (
          <Box
            key={num}
            onClick={() => onPageChange(num)}
            sx={{
              width: 30,
              height: 30,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: '6px',
              fontSize: '0.8rem',
              fontWeight: page === num ? 600 : 400,
              cursor: 'pointer',
              backgroundColor: page === num ? '#333333' : '#F5F5F5',
              color: page === num ? '#FFFFFF' : '#333333',
              border: page === num ? 'none' : '1px solid #E0E0E0',
              '&:hover': {
                backgroundColor: page === num ? '#333333' : '#EEEEEE',
              },
            }}
          >
            {num}
          </Box>
        ))}

        <Button
          size="small"
          endIcon={<NextIcon sx={{ fontSize: '1rem' }} />}
          disabled={page === visiblePages}
          onClick={() => onPageChange(page + 1)}
          sx={{
            textTransform: 'none',
            fontSize: '0.8rem',
            color: '#333333',
            minWidth: 'auto',
            px: 1,
            '&.Mui-disabled': { color: '#BDBDBD' },
          }}
        >
          Next
        </Button>
      </Box>
    </Box>
  );
});

Pagination.displayName = 'Pagination';

export default Pagination;
