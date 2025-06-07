import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3000', 
});

const addReview = async (supplierId, reviewData) => {
  return api.post(`/supplier/${supplierId}/review`, reviewData);
};

const deleteReview = async (reviewId) => {
  return api.delete(`/review/${reviewId}`);
};

export { addReview, deleteReview };
