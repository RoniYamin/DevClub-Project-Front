import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';

const EventContainer = styled(Box)({
  display: 'flex',
  gap: 25,
  justifyContent: 'center',
  alignItems: 'flex-start', 
  px: { xs: 4, md: 8 },
});


export default EventContainer;