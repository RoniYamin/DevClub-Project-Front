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
  description,
  location,
  time,
  invitationPicture,
  host,
  participants = [],  
  visibility,     
  budget,
  eventPictures = [],
}) => {
  const [expanded, setExpanded] = React.useState(false);
  const handleExpandClick = () => setExpanded(!expanded);

  return (
    <Card sx={{  maxWidth: 450,
      width: 450, 
      display: 'flex',
      flexDirection: 'column',
      transition: 'background-color 0.3s ease',
    '&:hover': {
      backgroundColor: '#f5f5f5', 
      cursor: 'pointer', 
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
      fontFamily: 'inherit',
      fontWeight: 500,
      fontSize: '1.5rem'
    }
  }}
  subheaderTypographyProps={{
    sx: {
      fontFamily: 'inherit',
      fontWeight: 400,
      fontSize: '1rem',
      color: 'black'
    }
  }}
/>
      <CardContent  sx={{height: 15}}>
        <Stack direction="row" spacing={1}>
       
          {visibility && <Chip label={visibility} color={visibility === 'Public' ? 'success' : 'default'} size="small" />}
          <Chip label={`${participants.length} joined`} size="small" />
        </Stack>
      </CardContent>
    </Card>
  );
};

export default EventCard;
