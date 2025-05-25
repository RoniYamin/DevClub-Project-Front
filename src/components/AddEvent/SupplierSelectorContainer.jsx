import React, { useState, useEffect } from 'react';
import {
  Box,
  FormControl,
  InputLabel,
  Select,
  OutlinedInput,
  MenuItem,
  Chip
} from '@mui/material';
import axios from 'axios';

const servicesOptions = [
  'photographer',
  'Magnet Photographer',
  'Catering Service',
  'DJ',
  'Security',
  'Lighting Technician / Lighting Setup',
  'Bartender / Bar Services',
  'Florist / Flower Decoration',
  'Furniture Rental',
  'Balloon Artist / Kids Entertainment',
  'Live Musicians',
  'Private Chef / Live Food Stations',
  'Makeup Artist',
  'Transportation Services',
  'Graphic Designer',
];

const SupplierSelectorContainer = ({ selectedSuppliers, setSelectedSuppliers }) => {
  const [selectedService, setSelectedService] = useState('');
  const [suppliers, setSuppliers] = useState([]);

  useEffect(() => {
    const fetchSuppliers = async () => {
      try {
        const response = await axios.get('http://localhost:3000/supplier');
        setSuppliers(response.data.suppliers);
      } catch (error) {
        console.error('Failed to fetch suppliers:', error);
      }
    };

    fetchSuppliers();
  }, []);

  const handleServiceChange = (event) => {
    setSelectedService(event.target.value);
  };

  const handleSupplierChange = (event) => {
    const selectedNames = event.target.value;

    const selectedObjects = filteredSuppliers.filter(supplier =>
      selectedNames.includes(supplier.name)
    );

    setSelectedSuppliers(selectedObjects);
  };

  const handleDeleteSupplier = (supplierId) => {
    setSelectedSuppliers((prev) => prev.filter((s) => s._id !== supplierId));
  };

  const filteredSuppliers = suppliers.filter(
    (supplier) =>
      supplier.supplierType &&
      supplier.supplierType.toLowerCase() === selectedService.toLowerCase()
  );

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      <FormControl fullWidth>
        <InputLabel id="service-label">Select Service Type</InputLabel>
        <Select
          labelId="service-label"
          value={selectedService}
          onChange={handleServiceChange}
          input={<OutlinedInput label="Select Service Type" />}
          sx={{ maxWidth: 250 }}
        >
          {servicesOptions.map((name) => (
            <MenuItem key={name} value={name}>
              {name}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      <FormControl fullWidth disabled={!selectedService}>
        <InputLabel id="supplier-label">Select Suppliers</InputLabel>
        <Select
          labelId="supplier-label"
          multiple
          value={selectedSuppliers.map((s) => s.name)}
          onChange={handleSupplierChange}
          input={<OutlinedInput label="Select Suppliers" />}
          renderValue={(selected) => (
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
              {selected.map((name) => (
                <Chip key={name} label={name} />
              ))}
            </Box>
          )}
          sx={{ maxWidth: 400 }}
        >
          {filteredSuppliers.map((supplier) => (
            <MenuItem key={supplier._id} value={supplier.name}>
              {supplier.name}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      {selectedSuppliers.length > 0 && (
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
          {selectedSuppliers.map((supplier) => (
            <Chip
              key={supplier._id}
              label={supplier.name}
              onDelete={() => handleDeleteSupplier(supplier._id)}
            />
          ))}
        </Box>
      )}
    </Box>
  );
};

export default SupplierSelectorContainer;
