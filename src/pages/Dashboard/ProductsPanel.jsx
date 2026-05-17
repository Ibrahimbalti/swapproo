import { memo } from 'react';
import { Box, Typography, IconButton } from '@mui/material';
import { AddCircleOutline as AddIcon, ViewColumnOutlined as ColumnsIcon } from '@mui/icons-material';
import { FilterChip, Pagination, SearchInput, DataTable } from '../../components/common';
import { productColumns } from '../../utilities/tableColumns';
import { ITEMS_PER_PAGE } from '../../utilities/constants';
import { useTableData } from '../../hooks';
import { phoneImage } from '../../assets';

const productData = Array.from({ length: 25 }, (_, i) => {
  const brands = ['Apple', 'Samsung', 'Google', 'OnePlus', 'Xiaomi'];
  const names = ['iPhone 16 Pro Max', 'Galaxy S24 Ultra', 'Pixel 9 Pro', 'OnePlus 12', 'Xiaomi 14 Pro'];
  const categories = ['Mobile Phones', 'Tablets', 'Mobile Phones', 'Mobile Phones', 'Tablets'];
  const variants = [12, 8, 6, 10, 4];
  const dates = ['5/4/2026', '3/12/2026', '1/20/2026', '4/8/2026', '2/15/2026'];
  return {
    id: i + 1,
    name: names[i % names.length],
    image: phoneImage,
    category: categories[i % categories.length],
    brand: brands[i % brands.length],
    variants: variants[i % variants.length],
    lastModified: dates[i % dates.length],
    status: i === 2 ? 'In-active' : 'Active',
  };
});

const ProductsPanel = memo(() => {
  const {
    page,
    setPage,
    searchQuery,
    handleSearch,
    sortField,
    sortDirection,
    handleSort,
    filteredData,
    paginatedData,
    totalPages,
  } = useTableData(productData, ITEMS_PER_PAGE);

  return (
    <Box>
      <Typography
        sx={{
          fontWeight: 600,
          fontSize: '1.5rem',
          lineHeight: '2rem',
          letterSpacing: '0%',
          color: '#0A0A0A',
          mb: 3,
          verticalAlign: 'middle',
        }}
      >
        Products
      </Typography>

      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          mb: 0,
          border: '1px solid #E0E0E0',
          borderBottom: 'none',
          borderRadius: '8px 8px 0 0',
          px: 2,
          py: 1.2,
          overflowX: 'auto',
          gap: 2,
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, flexShrink: 0 }}>
          <FilterChip label="Status" />
          <FilterChip label="Category" />
          <FilterChip label="Brand" />
          <IconButton
            size="small"
            sx={{
              border: '1px solid #E5E5E5',
              borderRadius: '50%',
              width: 40,
              height: 40,
            }}
          >
            <AddIcon sx={{ fontSize: '1.3rem', color: '#0A0A0A', strokeWidth: 2 }} />
          </IconButton>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexShrink: 0 }}>
          <ColumnsIcon sx={{ fontSize: '1.4rem', color: '#555555', cursor: 'pointer', fontWeight: 'bold' }} />
          <SearchInput
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
          />
        </Box>
      </Box>

      <DataTable
        columns={productColumns}
        data={paginatedData}
        sortField={sortField}
        sortDirection={sortDirection}
        onSort={handleSort}
        emptyMessage="Product not found"
      />

      <Pagination
        page={page}
        totalPages={totalPages}
        maxVisible={4}
        totalItems={filteredData.length}
        itemsPerPage={ITEMS_PER_PAGE}
        onPageChange={setPage}
      />
    </Box>
  );
});

ProductsPanel.displayName = 'ProductsPanel';

export default ProductsPanel;
