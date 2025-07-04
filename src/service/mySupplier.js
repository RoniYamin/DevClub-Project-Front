const response = await axios.get(
  `http://localhost:3000/supplier/mine`,
  { headers: { Authorization: `Bearer ${idToken}` } }
);
setHasSupplier(!!response.data.supplier);