import React, { useEffect } from 'react';
import {
  Box,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormHelperText,
  Typography,
  Checkbox,
  ListItemText,
  OutlinedInput
} from '@mui/material';
import axios from 'axios';

const SupplierDetailsRight = ({
  supplierType,
  setSupplierType,
  description,
  setDescription,
  history,
  setHistory,
  eventsList,
  setEventsList,
  errors
}) => {
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await axios.get('http://localhost:3000/event');
        setEventsList(response.data);
      } catch (error) {
        console.error('Failed to fetch events:', error);
      }
    };
    fetchEvents();
  }, [setEventsList]);

  const handleHistoryChange = (event) => {
    const { value } = event.target;
    setHistory(typeof value === 'string' ? value.split(',') : value);
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      <TextField
        label="Supplier Type"
        value={supplierType}
        onChange={(e) => setSupplierType(e.target.value)}
        fullWidth
        error={Boolean(errors?.supplierType)}
        helperText={errors?.supplierType}
      />
      <TextField
        label="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        multiline
        rows={3}
        fullWidth
      />
      <FormControl fullWidth>
        <InputLabel>Event History</InputLabel>
        <Select
          multiple
          value={history}
          onChange={handleHistoryChange}
          input={<OutlinedInput label="Event History" />}
          renderValue={(selected) => selected.join(', ')}
        >
          {eventsList.map((event) => (
            <MenuItem key={event._id} value={event._id}>
              <Checkbox checked={history.indexOf(event._id) > -1} />
              <ListItemText primary={event.title} />
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </Box>
  );
};

export default SupplierDetailsRight;