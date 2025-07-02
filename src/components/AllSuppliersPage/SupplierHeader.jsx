import * as React from "react";
import { useNavigate } from "react-router-dom";
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";

const SupplierHeader = ({ targetUrl }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate('/addSupplier');
  };

  return (
    <Stack
      direction={{ xs: "column", sm: "row" }}
      justifyContent="space-between"
      alignItems={{ xs: "flex-start", sm: "center" }}
      spacing={{ xs: 2, sm: 0 }}
      sx={{
        padding: { xs: "16px", md: "24px" },
        borderRadius: "8px",
      }}
    >
      <Typography
        variant="h6"
        noWrap
        component="a"
        href="#"
        sx={{
          fontFamily: "monospace",
          fontWeight: 700,
          letterSpacing: ".3rem",
          color: "black",
          textDecoration: "none",
          fontSize: { xs: "1.2rem", sm: "1.5rem" },
        }}
      >
        Suppliers
      </Typography>

      <Button
        variant="contained"
        onClick={handleClick}

        sx={{
          width: { xs: "100%", sm: "auto" },
          fontSize: { xs: "0.9rem", sm: "1rem" },
          textTransform: "none",
        }}

      >
        Register as a Supplier
      </Button>
    </Stack>
  );
};

export default SupplierHeader;
