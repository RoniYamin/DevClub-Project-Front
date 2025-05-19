import * as React from 'react';
import { styled } from '@mui/material/styles';
import {
  Card, CardHeader, CardMedia, CardContent,
  CardActions, Collapse, Avatar, IconButton,
  Typography, Chip, Stack
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import PersonAddAlt1Icon from '@mui/icons-material/PersonAddAlt1';
import BookmarkAddIcon from '@mui/icons-material/BookmarkAdd';
import { red } from '@mui/material/colors';

// Expand button styled
const ExpandMore = styled((props) => {
  const { expand, ...other } = props;
  return <IconButton {...other} />;
})(({ theme, expand }) => ({
  marginLeft: 'auto',
  transform: !expand ? 'rotate(0deg)' : 'rotate(180deg)',
  transition: theme.transitions.create('transform', {
    duration: theme.transitions.duration.shortest,
  }),
}));

const EventCard = ({
  title,
  date,
  description,
  location,
  time,
  image,
  host,
  participants = [],  
  visibility,     
  budget,
  eventPictures = [],
}) => {
  const [expanded, setExpanded] = React.useState(false);
  const handleExpandClick = () => setExpanded(!expanded);

  return (
    <Card sx={{  maxWidth: 345,
      width: 345, 
      display: 'flex',
      flexDirection: 'column' }}>
      <CardHeader
        avatar={
        <Avatar sx={{ bgcolor: red[500] }} aria-label="host">
        {host?.charAt(0)?.toUpperCase() || 'E'}
        </Avatar>

        }
        action={
          <IconButton aria-label="settings">
            <MoreVertIcon />
          </IconButton>
        }
        title={title}
        subheader={date}
      />
      <CardMedia
        component="img"
        height="194"
        image={image}
        alt="Event image"
      />
      <CardContent  sx={{height: 80}}>
        <Typography variant="body2" sx={{ color: 'text.secondary', mb: 1 }}>
          {description}
        </Typography>
        <Stack direction="row" spacing={1}>
       
          {visibility && <Chip label={visibility} color={visibility === 'Public' ? 'success' : 'default'} size="small" />}
          <Chip label={`${participants.length} joined`} size="small" />
        </Stack>
      </CardContent>
      <CardActions disableSpacing>
        <IconButton aria-label="Join Event">
          <PersonAddAlt1Icon />
        </IconButton>
        <IconButton aria-label="Add to Interested">
          <BookmarkAddIcon />
        </IconButton>
        <ExpandMore
          expand={expanded}
          onClick={handleExpandClick}
          aria-expanded={expanded}
          aria-label="Show more"
        >
          <ExpandMoreIcon />
        </ExpandMore>
      </CardActions>
      <Collapse in={expanded} timeout="auto" unmountOnExit>
        <CardContent>
          <Typography variant="subtitle1" sx={{ mb: 1 }}>Event Details:</Typography>
          {location && (
            <Typography sx={{ mb: 1 }}>
              <strong>Location:</strong> {location}
            </Typography>
          )}
          {time && (
            <Typography sx={{ mb: 1 }}>
              <strong>Time:</strong> {time}
            </Typography>
          )}
          {budget && (
            <Typography sx={{ mb: 1 }}>
              <strong>Budget:</strong> ${budget}
            </Typography>
          )}
        </CardContent>
      </Collapse>
    </Card>
  );
};

export default EventCard;
