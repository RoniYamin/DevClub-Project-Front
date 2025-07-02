import axios from 'axios';

const supplierApi = axios.create({
  baseURL: 'http://localhost:3000',
});

const updateSupplier = (supplierId, supplierData) => {
  return supplierApi.put(`/supplier/${supplierId}`, supplierData);
};

export default updateSupplier;
