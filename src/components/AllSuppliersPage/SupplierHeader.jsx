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
      if (!currentUser) return; // מונע בקשה מיותרת

      try {
        const idToken = await currentUser.getIdToken();
        const response = await axios.get(
          `http://localhost:3000/supplier/mine`,
          { headers: { Authorization: `Bearer ${idToken}` } }
        );

        setHasSupplier(!!response.data.supplier);
      } catch (err) {
        if (err.response?.status === 404) {
          setHasSupplier(false);
        } else if (err.response?.status === 401) {
          console.warn("Unauthorized - resetting supplier status");
          setHasSupplier(false);
        } else {
          console.error("Failed to check user supplier:", err);
          // אפשר לשים כאן setHasSupplier(true) כדי להסתיר את הכפתור במקרה של שגיאה לא צפויה
          setHasSupplier(true);
        }
      }
    };

    checkSupplier();
  }, [currentUser]);

  const handleClick = () => {
    navigate("/addSupplier");
  };

  if (!currentUser || hasSupplier) return null;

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
