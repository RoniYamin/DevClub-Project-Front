import axios from 'axios';

const eventApi = axios.create({
  baseURL: 'http://localhost:3000',
});

const updateEvent = (eventId, eventData) => {
  return eventApi.put(`/event/${eventId}`, eventData);
};

export default updateEvent;