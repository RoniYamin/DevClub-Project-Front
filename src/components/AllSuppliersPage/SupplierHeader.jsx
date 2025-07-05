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
      justifyContent="center"
      sx={{
        paddingTop: { xs: "12px", md: "20px" },
        borderRadius: "8px",
      }}
    >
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
