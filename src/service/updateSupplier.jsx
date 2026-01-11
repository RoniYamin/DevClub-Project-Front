// src/service/supplierService.jsx
import axios from 'axios';
const api = axios.create({ baseURL: 'http://localhost:3000' });

const updateSupplier = (supplierId, supplierData, idToken) => {
  console.log("dskkk");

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

export default updateSupplier;
