import { Box, Typography } from '@mui/material';

export const productColumns = [
  {
    field: 'name',
    headerName: 'Name',
    width: '200px',
    sortable: false,
    cellSx: { py: 1.5 },
    renderCell: (row) => (
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
        <Box
          sx={{
            width: 40,
            height: 40,
            borderRadius: '6px',
            backgroundColor: '#F5F5F5',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
          }}
        >
          <img
            src={row.image}
            alt={row.name}
            style={{ width: '80%', height: '80%', objectFit: 'contain' }}
          />
        </Box>
        <Typography sx={{ fontSize: '0.875rem', fontWeight: 400, lineHeight: '1.25rem', letterSpacing: '0%', color: '#0A0A0A' }}>
          {row.name}
        </Typography>
      </Box>
    ),
  },
  { field: 'category', headerName: 'Category', width: '140px', sortable: true },
  { field: 'brand', headerName: 'Brand', width: '100px', sortable: true },
  { field: 'variants', headerName: 'Variants', width: '100px', sortable: true },
  { field: 'lastModified', headerName: 'Last Modified', width: '140px', sortable: true },
  {
    field: 'status',
    headerName: 'Status',
    width: '100px',
    sortable: true,
    renderCell: (row) => (
      <Typography
        sx={{
          fontSize: '0.8rem',
          fontWeight: 500,
          color: row.status === 'Active' ? '#0C9733' : '#D32F2F',
        }}
      >
        {row.status}
      </Typography>
    ),
  },
];
