import * as React from "react";
import { useNavigate } from "react-router-dom";
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";

const SupplierHeader = ({ targetUrl }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/addSupplier");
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
        sx={{
          fontFamily: "inherit",
          fontWeight: "900",
          letterSpacing: ".0.001px",
          color: "#1565c0",
          textDecoration: "none",
          textAlign: "left",
          fontSize: { xs: "2rem", sm: "2.5rem" },

          "&:hover": {
            color:  "#1565c0",
          },
        }}
      >
        Suppliers
      </Typography>
<Button
  variant="contained"
  onClick={handleClick}
  sx={{
    position: "relative",
    width: { xs: "100%", sm: "auto" },
    fontSize: { xs: "1rem", sm: "1.3rem" },
    textTransform: "none",
    fontFamily: "Poppins",
    color: "#1565c0",
    background: "none",
    paddingTop: 2,
    boxShadow: "none",

    "&:hover": {
      boxShadow: "none",
      color: "#1e7ce2",
    },

    "&:focus": {
      boxShadow: "none",
    },

    "&::after": {
      content: '""',
      position: "absolute",
      left: 0,
      bottom: 4,
      width: "0%",
      height: "2px",
      backgroundColor: "#1e7ce2",
      transition: "width 0.3s ease-in-out",
    },

    "&:hover::after": {
      width: "100%",
    },
  }}
>
  Register as a Supplier
</Button>

    </Stack>
  );
};

export default SupplierHeader;
