import * as React from 'react';
import {
  Card, CardActions, CardContent, CardMedia, CardHeader,
  IconButton, Typography, Collapse, Avatar, Button, Box, Rating
} from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';

const SupplierCard = ({
  id,
  name,
  image,
  supplierType,
  rank,
  description,
  history = [],
}) => {
  const [expandedAbout, setExpandedAbout] = React.useState(false);
  const [expandedHistory, setExpandedHistory] = React.useState(false);

  const handleAboutToggle = () => setExpandedAbout(!expandedAbout);
  const handleHistoryToggle = () => setExpandedHistory(!expandedHistory);

  return (
    <Card sx={{ maxWidth: 345 }}>
      <CardHeader
        avatar={
          <Avatar sx={{ bgcolor: '#1976d2' }}>
            {name?.charAt(0).toUpperCase()}
          </Avatar>
        }
        action={
          <IconButton aria-label="settings">
            <MoreVertIcon />
          </IconButton>
        }
        title={name}
        subheader={supplierType}
      />
      <CardMedia
        component="img"
        alt={name}
        height="140"
        image={image}
      />
      <CardContent>
        <Box display="flex" justifyContent="center">
          <Rating value={parseFloat(rank)} precision={0.1} readOnly />
        </Box>
      </CardContent>

      <CardActions>
        <Button size="small" onClick={handleHistoryToggle}>
          {expandedHistory ? 'Hide History' : 'History'}
        </Button>
        <Button size="small" onClick={handleAboutToggle}>
          {expandedAbout ? 'Hide About Me' : 'About Me'}
        </Button>
      </CardActions>

      <Collapse in={expandedHistory} timeout="auto" unmountOnExit>
        <CardContent>
          <Typography variant="subtitle2">History</Typography>
          {history.length > 0 ? (
            history.map((item, index) => (
              <Typography key={index} variant="body2" sx={{ ml: 1 }}>
                - {item}
              </Typography>
            ))
          ) : (
            <Typography variant="body2" sx={{ ml: 1 }}>
              No history available.
            </Typography>
          )}
        </CardContent>
      </Collapse>

      <Collapse in={expandedAbout} timeout="auto" unmountOnExit>
        <CardContent>
          <Typography variant="body2">{description}</Typography>
        </CardContent>
      </Collapse>
    </Card>
  );
};

export default SupplierCard;