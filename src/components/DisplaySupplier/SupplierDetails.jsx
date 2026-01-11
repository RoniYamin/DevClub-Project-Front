import {
  Box,
  Grid,
  Stack,
  Typography,
  Tooltip,
  Rating,
  TextField,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
} from "@mui/material";
import PersonIcon from "@mui/icons-material/Person";
import CelebrationIcon from "@mui/icons-material/Celebration";
import male from "../../assets/male.jpg";
import { supplierDetailsStyles as styles } from "../../Style/displaySupplier/supplierDetails.js";

const supplierTypes = [
  "Photographer",
  "Magnet Photographer",
  "Catering Service",
  "DJ",
  "Security",
  "Lighting Setup",
  "Bar Services",
  "Florist",
  "Furniture Rental",
  "Balloon Artist",
  "Live Musicians",
  "Private Chef",
  "Makeup Artist",
  "Transportation Services",
  "Graphic Designer",
];

const SupplierDetails = ({ supplier, isEditMode, handleChange }) => {
  return (
    <Box sx={styles.container}>
      <Box sx={styles.leftColumn}>
        <Grid item xs={12}>
          <Stack direction="row" alignItems="center" gap={1}>
            <PersonIcon sx={styles.icon} />
            {isEditMode ? (
              <TextField
                label="Name"
                value={supplier.name || ""}
                onChange={(e) => handleChange("name", e.target.value)}
                fullWidth
                size="small"
                variant="outlined"
              />
            ) : (
              <Typography sx={styles.text}>{supplier.name}</Typography>
            )}
          </Stack>
        </Grid>

        <Grid item xs={12}>
          <Stack direction="row" alignItems="center" gap={1}>
            <CelebrationIcon sx={styles.icon} />
            {isEditMode ? (
              <FormControl fullWidth size="small">
                <InputLabel>Supplier Type</InputLabel>
                <Select
                  value={supplier.supplierType || ""}
                  onChange={(e) => handleChange("supplierType", e.target.value)}
                  label="Supplier Type"
                >
                  {supplierTypes.map((type) => (
                    <MenuItem key={type} value={type}>
                      {type}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            ) : (
              <Typography sx={styles.text}>{supplier.supplierType}</Typography>
            )}
          </Stack>
        </Grid>

        <Grid item xs={12}>
          <Stack direction="row" alignItems="center" gap={1}>
            <Tooltip title={`Rating: ${parseFloat(supplier.rank).toFixed(1)}`}>
              <Box display="inline-block">
                <Rating
                  sx={styles.rating}
                  value={parseFloat(supplier.rank)}
                  precision={0.1}
                  readOnly
                />
              </Box>
            </Tooltip>
          </Stack>
        </Grid>

        <Grid item xs={12}>
          <Typography variant="h4" sx={styles.aboutTitle}>
            About Me
          </Typography>
          <Stack direction="row" alignItems="center" gap={1}>
            {isEditMode ? (
              <TextField
                label="Description"
                value={supplier.description || ""}
                onChange={(e) => handleChange("description", e.target.value)}
                fullWidth
                multiline
                minRows={3}
                size="small"
                variant="outlined"
              />
            ) : (
              <Typography sx={styles.descriptionText}>
                {supplier.description}
              </Typography>
            )}
          </Stack>
        </Grid>
      </Box>

      <Box sx={styles.spacer}></Box>

      <Box flexShrink={0}>
        <img
          src={supplier.image || male}
          alt={supplier.name}
          style={styles.image}
          onError={(e) => (e.target.style.display = "none")}
        />
      </Box>
    </Box>
  );
};

export default SupplierDetails;
