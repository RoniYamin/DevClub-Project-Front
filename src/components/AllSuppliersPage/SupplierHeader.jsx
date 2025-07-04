import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import axios from "axios";
import { useAuth } from "../../context/AuthContext"; 

const SupplierHeader = () => {
  const navigate = useNavigate();
  const { currentUser } = useAuth(); 
  const [hasSupplier, setHasSupplier] = useState(false);

  useEffect(() => {
    const checkSupplier = async () => {
      if (!currentUser) return;

      try {
        const idToken = await currentUser.getIdToken();
        const response = await axios.get(
          `http://localhost:3000/supplier`,
          { headers: { Authorization: `Bearer ${idToken}` } }
        );

        const suppliers = response.data.suppliers || [];
        const userSupplier = suppliers.find(s => s.host === currentUser.uid);

        setHasSupplier(!!userSupplier);
      } catch (error) {
        console.error("Failed to check user supplier:", error);
      }
    };

    checkSupplier();
  }, [currentUser]);

  const handleClick = () => {
    navigate("/addSupplier");
  };

  if (hasSupplier) return null;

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
