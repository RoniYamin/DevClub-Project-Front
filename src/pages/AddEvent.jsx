import React, { useState } from 'react';
import axios from 'axios';
import {
  Box,
  Button,
  Card,
  CardContent,
  Typography,
} from '@mui/material';
import { StyledCard, FormBox, Column, Title, StyledButton } from '../Style/AddEvent'
import EventDetailsLeft from '../components/AddEvent/EventDetailsLeft';
import EventDetailsRight from '../components/AddEvent/EventDetailsRight';



const AddEvent = () => {
  const [title, setTitle] = useState('');
  const [picture, setPicture] = useState(null);
  const [date, setDate] = useState(null);
  const [location, setLocation] = useState('');
  const [isPublic, setIsPublic] = useState(true);
  const [participants, setParticipants] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [errors, setErrors] = useState({
    title: '',
    date: '',
    location: '',
  });

  const validate = () => {
    const newErrors = {};

    if (!title.trim()) {
      newErrors.title = 'Title is required';
    }

    if (!date) {
      newErrors.date = 'Date is required';
    } else if (date < new Date()) {
      newErrors.date = 'Date cannot be in the past';
    }

    if (!location.trim()) {
      newErrors.location = 'Location is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;
    console.log(suppliers);
    try {
      const newEvent = {
        host: '6817b942bdec031463f32bcd',
        title,  
        eventType: 'birthday',
        invitationPicture: picture,
        date,
        location,
        description: '',
        participants,
        suppliers,
        budget: 0,
        visibility: isPublic ? 'public' : 'private'
      };

      const response = await axios.post('http://localhost:3000/event', newEvent);

      console.log('Event created successfully:', response.data);
    } catch (error) {
      console.error('Error creating event:', error.response?.data || error.message);
    }
  };

  return (
    <Box sx={{ marginTop: 14.5 }}>
      <StyledCard>
        <CardContent>
          <Title fontSize={35}>New Event</Title>

          <FormBox component="form" noValidate autoComplete="off">
            <Column>
              <EventDetailsLeft
                title={title}
                setTitle={setTitle}
                picture={picture}
                setPicture={setPicture}
                date={date}
                setDate={setDate}
                errors={errors}
              />
            </Column>

            <Column right>
              <EventDetailsRight
                location={location}
                setLocation={setLocation}
                suppliers={suppliers}
                setSuppliers={setSuppliers}
                isPublic={isPublic}
                setIsPublic={setIsPublic}
                errors={errors}
              />
            </Column>
          </FormBox>

          <Box mt={4}>
            <StyledButton onClick={handleSubmit}>
              Create Event
            </StyledButton>
          </Box>
        </CardContent>
      </StyledCard>
    </Box>
  );
};

export default AddEvent;
