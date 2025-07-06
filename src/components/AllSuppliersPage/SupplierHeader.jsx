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
