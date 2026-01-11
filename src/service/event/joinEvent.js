import axios from 'axios';
import { auth } from '../../firebase/firebase.jsx'; 

export const joinEvent = async (eventId) => {
  const currentUser = auth.currentUser;
  if (!currentUser) throw new Error("No user logged in");

  const token = await currentUser.getIdToken();

  return axios.post(
    `http://localhost:3000/event/${eventId}/participant/add`,
    {}, 
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
};
