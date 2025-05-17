import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';

const EventContainer = styled(Box)({
   display: 'flex',
          flexWrap: 'wrap',
          gap: 3,
          justifyContent: 'center',
          px: { xs: 2, md: 4 },
});;

export default EventContainer;