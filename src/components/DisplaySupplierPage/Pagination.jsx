import React from 'react';
import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';

const BasicPagination = ({ page, totalPages, onPageChange }) => {
    
console.log(totalPages);
console.log(page);
  return (
    <Stack spacing={2} sx={{ mt: 4, alignItems: 'center' }}>
      <Pagination
        count={totalPages}
        page={page}
        onChange={onPageChange}
      />
    </Stack>
  );
};

export default BasicPagination;
