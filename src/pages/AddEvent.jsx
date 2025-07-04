import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  CardContent,
} from '@mui/material';
import { StyledCard, FormBox, Column, Title, StyledButton } from '../Style/AddEvent';
import EventDetailsLeft from '../components/AddEvent/EventDetailsLeft';
import EventDetailsRight from '../components/AddEvent/EventDetailsRight';
import { useAuth } from '../context/AuthContext'; // ← הוסף את זה

const AddEvent = () => {
  const navigate = useNavigate();
  const { currentUser } = useAuth(); // ← השתמש ב-user המחובר

  const [title, setTitle] = useState('');
  const [picture, setPicture] = useState(null);
  const [date, setDate] = useState(null);
  const [location, setLocation] = useState('');
  const [isPublic, setIsPublic] = useState(true);
  const [participants, setParticipants] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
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
    
    setIsSubmitting(true);

    try {
      if (!currentUser) {
        alert("You must be logged in to create an event");
        setIsSubmitting(false);
        return;
      }

      const token = await currentUser.getIdToken(); // ← קבל את ה-ID Token של המשתמש

      const newEvent = {
        host: currentUser.uid, // ← עדכן את ה-host ל-UID של המשתמש
        title,
        eventType: 'birthday',
        invitationPicture: picture,
        date,
        location,
        description: '',
        participants,
        suppliers,
        budget: 0,
        visibility: isPublic ? 'public' : 'private',
      };

      const response = await axios.post('http://localhost:3000/event', newEvent, {
        headers: {
          Authorization: `Bearer ${token}`, // ← שלח את הטוקן בהדר
        },
      });

      console.log('Event created successfully:', response.data);

      const newEventId = response.data.event?._id || response.data._id;

      if (newEventId) {
        navigate(`/event/${newEventId}`);
      } else {
        console.error('No event ID returned from server');
        alert('Event created but could not navigate to details page');
      }

    } catch (error) {
      console.error('Error creating event:', error.response?.data || error.message);
      alert('Failed to create event. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Box sx={{ marginTop: 14.5 }}>
      <StyledCard>
        <CardContent>
          <Title fontSize={35} sx={{ textAlign: 'left' }}>New Event</Title>

          <FormBox component="form" noValidate autoComplete="off">
            <Column>
              <EventDetailsLeft
                title={title}
                setTitle={setTitle}
                picture={picture}
                setPicture={setPicture}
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
                date={date}
                setDate={setDate}
                errors={errors}
                handleSubmit={handleSubmit}
              />
            </Column>
          </FormBox>

          <Box mt={4} textAlign="right">
            <StyledButton 
              onClick={handleSubmit}
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Creating Event...' : 'Create Event'}
            </StyledButton>
          </Box>

        </CardContent>
      </StyledCard>
    </Box>
  );
};

export default AddEvent;
