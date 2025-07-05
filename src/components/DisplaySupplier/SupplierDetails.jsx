import React from "react";
import {
  Box,
  Grid,
  Stack,
  Typography,
  TextField,
  Tooltip,
  Rating,
} from "@mui/material";
import PersonIcon from "@mui/icons-material/Person";
import CelebrationIcon from "@mui/icons-material/Celebration";
import male from "../../assets/male.jpg";

const SupplierDetails = ({ supplier, isEditMode, setSupplier, handleChange }) => {
  return (
    <Box mb={4} sx={{ display: "flex", gap: 8 }}>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 3.5,
          textAlign: "left",
          flex: 1,
        }}
      >
        <Grid item xs={12}>
          <Stack direction="row" alignItems="center" gap={1}>
            <PersonIcon sx={{ color: "#5AA3E0" }} />
            {isEditMode ? (
              <TextField
                label="Name"
                value={supplier.name}
                onChange={(e) =>
                  handleChange({
                    field: "name",
                    value: e.target.value,
                    isEditMode,
                    setSupplier,
                  })
                }
                fullWidth
              />
            ) : (
              <Typography sx={{ fontSize: "1.2rem", color: "#4A4A4A" }}>
                {supplier.name}
              </Typography>
            )}
          </Stack>
        </Grid>

        <Grid item xs={12}>
          <Stack direction="row" alignItems="center" gap={1}>
            <CelebrationIcon sx={{ color: "#5AA3E0" }} />
            <Typography sx={{ fontSize: "1.2rem" }}>{supplier.supplierType}</Typography>
          </Stack>
        </Grid>

        <Grid item xs={12}>
          <Stack direction="row" alignItems="center" gap={1}>
            <Tooltip title={`Rating: ${parseFloat(supplier.rank).toFixed(1)}`}>
              <Box display="inline-block">
                <Rating
                  sx={{ color: "#1561C0" }}
                  value={parseFloat(supplier.rank)}
                  precision={0.1}
                  readOnly
                />
              </Box>
            </Tooltip>
          </Stack>
        </Grid>

        <Grid item xs={12}>
          <Typography
            variant="h4"
            fontWeight="bold"
            color="#5AA3E0"
            fontSize={30}
            paddingBottom={2}
            paddingTop={3}
          >
            About Me
          </Typography>
          <Stack direction="row" alignItems="center" gap={1}>
            {isEditMode ? (
              <TextField
                label="Description"
                value={supplier.description}
                onChange={(e) =>
                  handleChange({
                    field: "description",
                    value: e.target.value,
                    isEditMode,
                    setSupplier,
                  })
                }
                fullWidth
                multiline
              />
            ) : (
              <Typography sx={{ fontSize: "1.2rem" }}>{supplier.description}</Typography>
            )}
          </Stack>
        </Grid>
      </Box>

      <Box sx={{ padding: 15 }}></Box>

      <Box flexShrink={0}>
        <img
          src={supplier.image || male}
          alt={supplier.name}
          style={{ width: 400, borderRadius: "12px" }}
          onError={(e) => (e.target.style.display = "none")}
        />
      </Box>
    </Box>
  );
};

export default SupplierDetails;
