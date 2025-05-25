import * as React from 'react';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import MainPageHeader from '../MainPageHeader.jsx'


const EventHeader = () => {
  return (
    <MainPageHeader title="UPCOMING EVENTS" link="/all-events" />
  );
};

export default EventHeader;
