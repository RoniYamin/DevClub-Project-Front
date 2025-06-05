import React, { useState, useEffect } from "react";
import {
  Box,
  FormControl,
  MenuItem,
  Chip,
  Select,
  InputLabel,
  OutlinedInput,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import axios from "axios";

const StyledSelect = styled(Select)({
  fontFamily: "Poppins",
  "& .MuiOutlinedInput-root": {
    borderRadius: 12,
    "& fieldset": {
      borderColor: "#5AA3E0",
    },
    "&:hover fieldset": {
      borderColor: "#1565c0 !important",
    },
    "&.Mui-focused fieldset": {
      borderColor: "#1565c0",
    },
    "&.Mui-error fieldset": {
      borderColor: "#d32f2f",
    },
  },
  "& .MuiInputBase-input": {
    fontFamily: "Poppins",
  },
});

const StyledInputLabel = styled(InputLabel)({
  fontFamily: "Poppins",
});

const StyledOutlinedInput = styled(OutlinedInput)({
  fontFamily: "Poppins",
  borderRadius: 12,
  "&:hover .MuiOutlinedInput-notchedOutline": {
    borderColor: "#1565c0 !important",
  },
  "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
    borderColor: "#1565c0",
  },
});

const StyledChip = styled(Chip)({
  fontFamily: "Poppins",
});

const servicesOptions = [
  "photographer",
  "Magnet Photographer",
  "Catering Service",
  "DJ",
  "Security",
  "Lighting Technician / Lighting Setup",
  "Bartender / Bar Services",
  "Florist / Flower Decoration",
  "Furniture Rental",
  "Balloon Artist / Kids Entertainment",
  "Live Musicians",
  "Private Chef / Live Food Stations",
  "Makeup Artist",
  "Transportation Services",
  "Graphic Designer",
];

const SupplierSelectorContainer = ({
  selectedSuppliers,
  setSelectedSuppliers,
}) => {
  const [selectedService, setSelectedService] = useState("");
  const [suppliers, setSuppliers] = useState([]);

  useEffect(() => {
    const fetchSuppliers = async () => {
      try {
        const response = await axios.get("http://localhost:3000/supplier");
        setSuppliers(response.data.suppliers);
      } catch (error) {
        console.error("Failed to fetch suppliers:", error);
      }
    };

    fetchSuppliers();
  }, []);

  const handleServiceChange = (event) => {
    setSelectedService(event.target.value);
  };

  const handleSupplierChange = (event) => {
    const selectedNames = event.target.value;

    const selectedObjects = suppliers.filter((supplier) =>
      selectedNames.includes(supplier.name)
    );

    setSelectedSuppliers((prev) => {
      const existingIds = new Set(prev.map((s) => s._id));
      const newSuppliers = selectedObjects.filter(
        (s) => !existingIds.has(s._id)
      );
      return [...prev, ...newSuppliers];
    });
  };

  const handleDeleteSupplier = (supplierId) => {
    setSelectedSuppliers((prev) => prev.filter((s) => s._id !== supplierId));
  };

  const filteredSuppliers = suppliers.filter(
    (supplier) =>
      supplier.supplierType &&
      supplier.supplierType.toLowerCase() === selectedService.toLowerCase()
  );

  const availableSuppliers = filteredSuppliers.filter(
    (supplier) => !selectedSuppliers.some((s) => s._id === supplier._id)
  );

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: 3,
        fontFamily: "Poppins",
      }}
    >
      <FormControl fullWidth>
        <StyledInputLabel id="service-label">
          Select Service Type
        </StyledInputLabel>
        <StyledSelect
          labelId="service-label"
          value={selectedService}
          onChange={handleServiceChange}
          input={<StyledOutlinedInput label="Select Service Type" />}
          sx={{ maxWidth: 250, width: 250 }}
        >
          {servicesOptions.map((name) => (
            <MenuItem key={name} value={name} sx={{ fontFamily: "Poppins" }}>
              {name}
            </MenuItem>
          ))}
        </StyledSelect>
      </FormControl>

      <FormControl fullWidth disabled={!selectedService}>
        <StyledInputLabel id="supplier-label">
          Select Suppliers
        </StyledInputLabel>
        <StyledSelect
          labelId="supplier-label"
          multiple
          value={[]}
          onChange={handleSupplierChange}
          input={<StyledOutlinedInput label="Select Suppliers" />}
          renderValue={() => null}
          sx={{ maxWidth: 400, width: 250 }}
        >
          {availableSuppliers.map((supplier) => (
            <MenuItem
              key={supplier._id}
              value={supplier.name}
              sx={{ fontFamily: "Poppins" }}
            >
              {supplier.name}
            </MenuItem>
          ))}
        </StyledSelect>
      </FormControl>

      {selectedSuppliers.length > 0 && (
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: 1,
            maxHeight: 150,
            overflowY: "auto",
            padding: 1,
            border: "1px solid #ccc",
            borderRadius: 2,
            backgroundColor: "#f9f9f9",
          }}
        >
          {selectedSuppliers.map((supplier) => (
            <StyledChip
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
