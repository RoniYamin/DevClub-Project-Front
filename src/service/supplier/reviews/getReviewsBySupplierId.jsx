import axios from 'axios';

const reviewApi = axios.create({
  baseURL: 'http://localhost:3000',
});

const getReviewsBySupplierId = (supplierId) => {
  return reviewApi.get(`/review/supplier/${supplierId}`);
};

export default getReviewsBySupplierId;