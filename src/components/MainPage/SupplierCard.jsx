import * as React from "react";
import {
  Card, CardContent, CardMedia, Typography, Box, Rating
} from '@mui/material';

const SupplierCard = ({
  id,
  name,
  image,
  supplierType,
  rank,
  description,
  history = [],
}) => {
  return (
    <Card
      sx={{

        width: {
          xs: '90vw',
          sm: '40vw',
          md: '30vw',
          lg: '22vw',
          xl: '18vw',
        },
        maxWidth: 550,
        minWidth: 250,
        flexShrink: 1,
        display: 'flex',
        flexDirection: 'column',
        transition: 'all 0.3s ease',
        borderRadius: 5,
        boxShadow: "0.5px 0.5px 25px #ddd",
        maxHeight: 450,
        '&:hover': {
          backgroundColor: '#f5f5f5',
          cursor: 'pointer',
          boxShadow: "0.2px 0.2px 20px #bcc",
        },
      }}
    >
      <CardMedia
        component="img"
        alt={name}
        height="300"
        image={image}
      />
      <CardContent>
        <Box display="flex" justifyContent="center">
          <Rating sx={{ color: '#78ebeb' }} value={parseFloat(rank)} precision={0.1} readOnly />
        </Box>
        <Typography
          variant="body2"
          sx={{
            fontFamily: 'sans-serif',
            fontWeight: 900,
            fontSize: '1.5rem',
            color: '#5AA3E0',
            textAlign: 'center',
          }}
        >
          {supplierType} {name}

        </Typography>
      </CardContent>
    </Card>
  );
};

export default SupplierCard;
