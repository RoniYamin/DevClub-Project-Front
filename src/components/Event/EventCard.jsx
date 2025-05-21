import * as React from 'react';
import { styled } from '@mui/material/styles';
import {
  Card, CardHeader, CardMedia, CardContent,
  CardActions, Collapse, Avatar, IconButton,
  Typography, Chip, Stack
} from '@mui/material';


const EventCard = ({
  title,
  date,
  invitationPicture,
}) => {
  const [expanded, setExpanded] = React.useState(false);
  const handleExpandClick = () => setExpanded(!expanded);

  return (
    <Card sx={{  maxWidth: 450,
      width: 450, 
      display: 'flex',
      flexDirection: 'column',
    transition: 'background-color 0.3s ease, width 0.3s ease, max-width 0.3s ease, box-shadow 0.3s ease.',
      borderRadius: 5,
      boxShadow:'none',
    '&:hover': {
      backgroundColor: '#f5f5f5', 
      cursor: 'pointer', 
boxShadow:' 0.1px 0.1px 20px #bbb',

      // maxWidth: 465,
      // width: 465, 
    }
      }}>
      
      <CardMedia
        component="img"
        height="300"
        image={invitationPicture}
        alt="Event image"
      />

      <CardHeader
  title={title}
  subheader={new Date(date).toLocaleDateString('en-GB')}
  titleTypographyProps={{
    sx: {
      fontFamily: 'sans-serif',
      fontWeight: 900,
      fontSize: '1.5rem',
      color: '#5AA3E0 ',
    }
  }}
  subheaderTypographyProps={{
    sx: {
      fontFamily: 'Poppins',
      fontWeight: 400,
      fontSize: '1.2rem',
      paddingBottom: '1rem'
    }
  }}
/>
    </Card>
  );
};

export default EventCard;
