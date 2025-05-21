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
    errors
}) => {
    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <FormControl fullWidth error={Boolean(errors?.supplierType)}>
                <InputLabel>Supplier Type</InputLabel>
                <Select
                    value={supplierType}
                    onChange={(e) => setSupplierType(e.target.value)}
                    label="Supplier Type"
                >
                    <MenuItem value="DJ">DJ</MenuItem>
                    <MenuItem value="Lecturer">Lecturer</MenuItem>
                    <MenuItem value="Alcohol products">Alcohol products</MenuItem>
                    <MenuItem value="Catering">Catering</MenuItem>
                    <MenuItem value="Photographer">Photographer</MenuItem>
                    <MenuItem value="Live Band">Live Band</MenuItem>
                    <MenuItem value="Stand-up Comedian">Stand-up Comedian</MenuItem>
                    <MenuItem value="Dancers">Dancers</MenuItem>
                    <MenuItem value="Private Chef">Private Chef</MenuItem>
                    <MenuItem value="Cocktail Bar">Cocktail Bar</MenuItem>
                    <MenuItem value="Coffee Barista">Coffee Barista</MenuItem>
                    <MenuItem value="Magnet Photos">Magnet Photos</MenuItem>
                    <MenuItem value="Balloon Artist">Balloon Artist</MenuItem>
                    <MenuItem value="Table Styling">Table Styling</MenuItem>
                    <MenuItem value="Security Guard">Alcohol products</MenuItem>
                    <MenuItem value="Cleaning Service">Cleaning Service</MenuItem>
                </Select>
                {errors?.supplierType && (
                    <FormHelperText>{errors.supplierType}</FormHelperText>
                )}
            </FormControl>

            <TextField
                label="Description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                multiline
                rows={3}
                fullWidth
            />
        </Box>
    );
};

export default SupplierDetailsRight;