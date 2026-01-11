import {
  Box,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormHelperText,
} from "@mui/material";

const SupplierDetailsRight = ({
  supplierType,
  setSupplierType,
  description,
  setDescription,
  errors,
}) => {
  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
      <FormControl
        fullWidth
        error={Boolean(errors?.supplierType)}
        sx={{
          "& .MuiOutlinedInput-root": {
            borderRadius: 2, 
          },
          "& .MuiInputLabel-root": {
            borderRadius: 2,
          },
        }}
      >
        <InputLabel>Supplier Type</InputLabel>
        <Select
          value={supplierType}
          onChange={(e) => setSupplierType(e.target.value)}
          label="Supplier Type"
        >
    <MenuItem value="Photographer">Photographer</MenuItem>
<MenuItem value="Magnet Photographer">Magnet Photographer</MenuItem>
<MenuItem value="Catering Service">Catering Service</MenuItem>
<MenuItem value="DJ">DJ</MenuItem>
<MenuItem value="Security">Security</MenuItem>
<MenuItem value="Lighting Setup">Lighting Setup</MenuItem>
<MenuItem value="Bar Services">Bar Services</MenuItem>
<MenuItem value="Florist">Florist</MenuItem>
<MenuItem value="Furniture Rental">Furniture Rental</MenuItem>
<MenuItem value="Balloon Artist">Balloon Artist</MenuItem>
<MenuItem value="Live Musicians">Live Musicians</MenuItem>
<MenuItem value="Private Chef">Private Chef</MenuItem>
<MenuItem value="Makeup Artist">Makeup Artist</MenuItem>
<MenuItem value="Transportation Services">Transportation Services</MenuItem>
<MenuItem value="Graphic Designer">Graphic Designer</MenuItem>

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
        sx={{
          "& .MuiOutlinedInput-root": {
            borderRadius: 2, 
          },
        }}
      />
    </Box>
  );
};

export default SupplierDetailsRight;
