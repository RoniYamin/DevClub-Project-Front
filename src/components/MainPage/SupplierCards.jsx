import React, { useState, useEffect } from "react";
import SupplierCard from "./SupplierCard.jsx";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import axios from "axios";
import { ThemeProvider, CssBaseline, createTheme } from "@mui/material";

const CARDS_PER_PAGE = 4;

// Define the theme with Poppins font
const poppinsTheme = createTheme({
  typography: {
    fontFamily: "Poppins, sans-serif",
  },
});

const SupplierCards = () => {
  const [page, setPage] = useState(0);
  const [suppliers, setSuppliers] = useState([]);

  useEffect(() => {
    async function fetchSuppliers() {
      try {
        const response = await axios.get("http://localhost:3000/supplier");
        setSuppliers(response.data?.suppliers || []);
      } catch (error) {
        console.error("Failed to fetch suppliers:", error);
        setSuppliers([]);
      }
    }

    fetchSuppliers();
  }, []);

  const totalPages = Math.ceil((suppliers?.length || 0) / CARDS_PER_PAGE);
  const paginatedSuppliers = suppliers.slice(
    page * CARDS_PER_PAGE,
    page * CARDS_PER_PAGE + CARDS_PER_PAGE
  );

  const handlePrev = () => {
    setPage((prev) => Math.max(prev - 1, 0));
  };

  const handleNext = () => {
    setPage((prev) => Math.min(prev + 1, totalPages - 1));
  };

  return (
    <ThemeProvider theme={poppinsTheme}>
      <Box sx={{ textAlign: "center", py: 3 }}>
        <Box
          sx={{
            display: "flex",
            gap: 3,
            justifyContent: "center",
            px: { xs: 2, md: 4 },
          }}
        >
          {paginatedSuppliers.map((supplier, index) => (
            <SupplierCard
              key={supplier._id || index}
              id={supplier._id}
              name={supplier.name}
              image={supplier.image}
              supplierType={supplier.supplierType}
              rank={supplier.rank}
              description={supplier.description}
              history={supplier.history}
            />
          ))}
        </Box>

        <Box sx={{ mt: 4, display: "flex", justifyContent: "center", gap: 2 }}>
          <Button variant="outlined" onClick={handlePrev} disabled={page === 0}>
            Previous
          </Button>
          <Button
            variant="outlined"
            onClick={handleNext}
            disabled={page >= totalPages - 1}
          >
            Next
          </Button>
        </Box>
      </Box>
    </ThemeProvider>
  );
};

export default SupplierCards;
