import { memo } from 'react';
import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Checkbox,
} from '@mui/material';
import SortIcon from './SortIcon';

const DataTable = memo(({
  columns,
  data,
  sortField,
  sortDirection,
  onSort,
  emptyMessage = 'No data found',
  showCheckbox = true,
  minWidth = '750px',
}) => {
  return (
    <TableContainer sx={{ border: '1px solid #E0E0E0', borderRadius: '0 0 8px 8px', overflowX: 'auto' }}>
      <Table sx={{ tableLayout: 'fixed', minWidth }}>
        <TableHead>
          <TableRow>
            {showCheckbox && (
              <TableCell padding="checkbox" sx={{ borderBottom: '1px solid #E0E0E0', pl: 2, width: '50px' }}>
                <Checkbox size="small" sx={{ color: '#BDBDBD' }} />
              </TableCell>
            )}
            {columns.map((col) => (
              <TableCell
                key={col.field}
                sx={{
                  fontWeight: 500,
                  fontSize: '0.875rem',
                  lineHeight: '1.25rem',
                  letterSpacing: '0%',
                  color: '#737373',
                  borderBottom: '1px solid #E0E0E0',
                  cursor: col.sortable ? 'pointer' : 'default',
                  width: col.width || 'auto',
                }}
                onClick={col.sortable ? () => onSort(col.field) : undefined}
              >
                {col.sortable ? (
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    {col.headerName}
                    <SortIcon active={sortField === col.field} direction={sortDirection} sx={{ fontSize: '1rem' }} />
                  </Box>
                ) : (
                  col.headerName
                )}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {data.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={columns.length + (showCheckbox ? 1 : 0)}
                sx={{ textAlign: 'center', py: 5, borderBottom: 'none' }}
              >
                <Typography sx={{ fontSize: '0.9rem', color: '#737373', fontWeight: 500 }}>
                  {emptyMessage}
                </Typography>
              </TableCell>
            </TableRow>
          ) : (
            data.map((row, rowIndex) => (
              <TableRow key={row.id || rowIndex} hover sx={{ '&:hover': { backgroundColor: '#FAFAFA' } }}>
                {showCheckbox && (
                  <TableCell padding="checkbox" sx={{ borderBottom: '1px solid #F0F0F0', pl: 2 }}>
                    <Checkbox size="small" sx={{ color: '#BDBDBD' }} />
                  </TableCell>
                )}
                {columns.map((col) => (
                  <TableCell
                    key={col.field}
                    sx={{ borderBottom: '1px solid #F0F0F0', ...(col.cellSx || {}) }}
                  >
                    {col.renderCell ? col.renderCell(row) : (
                      <Typography sx={{ fontSize: '0.82rem', color: '#666666' }}>
                        {row[col.field]}
                      </Typography>
                    )}
                  </TableCell>
                ))}
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
});

DataTable.displayName = 'DataTable';

export default DataTable;
