import axios from 'axios';
const api = axios.create({ baseURL: 'http://localhost:3000' });

const getSupplier = (supplierId) => api.get(`/supplier/${supplierId}`);

export default getSupplier;