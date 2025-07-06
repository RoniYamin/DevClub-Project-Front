// src/service/supplierService.jsx
import axios from 'axios';
const api = axios.create({ baseURL: 'http://localhost:3000' });

const getSupplier = (supplierId) => api.get(`/supplier/${supplierId}`);


const updateSupplier = (supplierId, supplierData, idToken) => {
  return api.put(
    `/supplier/${supplierId}`,
    supplierData,
    {
      headers: {
        Authorization: `Bearer ${idToken}`,
      },
    }
  );
};

export default getSupplier;
export { updateSupplier };
