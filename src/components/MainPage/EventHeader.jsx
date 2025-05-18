import * as React from 'react';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

const EventHeader = () => {
  return (
    <Stack
      spacing={100}
      direction="row"
      justifyContent="space-between" 
      sx={{ padding: { xs: '16px', md: '24px' } }} 
    >
      <Typography
        variant="h6"
        noWrap
        component="a"
        href="#"
        sx={{
          fontFamily: 'monospace',
          fontWeight: 700,
          letterSpacing: '.3rem',
          color: 'black',
          textDecoration: 'none',
        }}
      >
        Events
      </Typography>
      <Button variant="text" sx={{ width: { xs: '100%', md: 'auto' } }}>
        View More
      </Button>
    </Stack>
  );
};

export default EventHeader;
