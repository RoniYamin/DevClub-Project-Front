import axios from 'axios';

const eventApi = axios.create({
  baseURL: 'http://localhost:3000',
});



const getEvent = (eventId) => {
  return eventApi.get(`/event/${eventId}`);
};

export default getEvent;