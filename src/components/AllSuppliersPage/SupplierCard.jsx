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

  const handleAboutToggle = () => setExpandedAbout(!expandedAbout);
  const handleHistoryToggle = () => setExpandedHistory(!expandedHistory);

  return (
    <Card sx={{ maxWidth: 260 , width: 260}}>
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
      <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
          {description}
        </Typography>
        <Box display="flex" justifyContent="center">
          <Rating value={parseFloat(rank)} precision={0.1} readOnly />
        </Box>
      </CardContent>
    </Card>
  );
};

export default SupplierCard;