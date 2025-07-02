import axios from 'axios';

const supplierApi = axios.create({
  baseURL: 'http://localhost:3000',
});

const getSupplier = (supplierId) => {
  return supplierApi.get(`/supplier/${supplierId}`);
};

export default getSupplier;
