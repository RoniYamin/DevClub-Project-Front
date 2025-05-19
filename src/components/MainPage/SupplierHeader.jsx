import * as React from 'react';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

const SupplierHeader = () => {
  return (
    <Stack
          direction={{ xs: 'column', sm: 'row' }}
          justifyContent="space-between"
          alignItems={{ xs: 'flex-start', sm: 'center' }}
          spacing={{ xs: 2, sm: 0 }}
          sx={{
            padding: { xs: '16px', md: '24px' },
            borderRadius: '8px',
          }}
        >
          <Typography
            variant="h6"
            noWrap
            component="a"
            href="#"
            sx={{
              fontFamily: 'inherit',
              fontWeight: '600',
              letterSpacing: '.0.001px',
              color: 'black',
              textDecoration: 'none',
              fontSize: { xs: '2rem', sm: '2.5rem' },
            }}
          >
            Suppliers
          </Typography>
    
          <Button
            variant="text"
            sx={{
              width: { xs: '100%', sm: 'auto' },
              fontSize: { xs: '1.2rem', sm: '1.5rem' },
              textTransform: 'none',
            }}
          >
            View More
          </Button>
        </Stack>
      );
};

export default SupplierHeader;