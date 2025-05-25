import React, { useState } from 'react';
import Box from '@mui/material/Box';
import {
  FormControl,
  InputLabel,
  Select,
  OutlinedInput,
  MenuItem,
  Chip
} from '@mui/material';

const servicesOptions = [
  'Photographer',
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

const SupplierSelectorContainer = () => {
  const [selectedServices, setSelectedServices] = useState([]);

  const handleServiceChange = (event) => {
    const {
      target: { value },
    } = event;
    setSelectedServices(typeof value === 'string' ? value.split(',') : value);
  };

  return (
            <Box>
            <FormControl fullWidth sx={{ }}>
                <InputLabel id="services-label">Select Services</InputLabel>
            <Select
        sx={{
            maxWidth: 250,
            width: 250,
            height: 60,
        }}
        labelId="services-label"
        single
        value={selectedServices}
        onChange={handleServiceChange}
        input={<OutlinedInput label="Select Services" />}
        renderValue={(selected) => (
            <Box
            sx={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: 0.5,
                overflowY: 'auto',        
                maxHeight: 75,             
                paddingRight: '6px',     
            }}
            >
            {selected.map((value) => (
                <Chip key={value} label={value} />
            ))}
            </Box>
        )}
        >
        {servicesOptions.map((name) => (
            <MenuItem key={name} value={name}>
            {name}
            </MenuItem>
        ))}
        </Select>

            </FormControl>
            </Box>
  );
};

export default SupplierSelectorContainer;