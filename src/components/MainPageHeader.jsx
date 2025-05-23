import * as React from 'react';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';


const MainPageHeader = ({title}) => {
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
            href="all-events"
            sx={{
              fontFamily: 'inherit',
              fontWeight: '900',
              letterSpacing: '.0.001px',
              color: '#1565c0	',
              textDecoration: 'none',
              fontSize: { xs: '2rem', sm: '2.5rem' },
              "&:hover":{
                color:'#B3D8F5',
              },
            }}
          >
            {title} <ArrowForwardIosIcon sx={{ fontSize: '1.7rem' }} />
          </Typography>
        </Stack>
      );
};

export default MainPageHeader;