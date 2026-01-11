import axios from 'axios';
import eventApi from './eventApi';

const updateEvent = (eventId, eventData) => {
  return eventApi.put(`/event/${eventId}`, eventData);
};

export default updateEvent;