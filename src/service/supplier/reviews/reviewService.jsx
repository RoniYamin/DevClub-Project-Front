import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3000', 
});

const addReview = async (supplierId, reviewData, idToken) => {
  return await api.post(
    `/supplier/${supplierId}/review`,
    reviewData,
    {
      headers: {
        Authorization: `Bearer ${idToken}`, 
      },
    }
  );
};

const deleteReview = async (reviewId, idToken) => {
  return api.delete(`/review/${reviewId}`, {
    headers: {
      Authorization: `Bearer ${idToken}`,
    },
  });
};


export { addReview, deleteReview };
