import SupplierCard from './SupplierCard.jsx';
import DummyDataSupplier from './DummyDataSupplier.jsx';
import React, { useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import axios from 'axios';
const CARDS_PER_PAGE = 4;


const SupplierCards = () => {
  const [page, setPage] = useState(0);
  const [suppliers, setSuppliers] = useState([]);

   async function fetchSuppliers() {
        try {
          const response = await axios.get('http://localhost:3000/api/supplier');
          setSuppliers(response.data.suppliers); 
        } catch (error) {
          console.error('Failed to fetch suppliers:', error);
        }
      }

    fetchSuppliers();


  const totalPages = Math.ceil(suppliers.length / CARDS_PER_PAGE);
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
    <Box sx={{ textAlign: 'center', py: 3 }}>
      {/* Cards Container */}
      <Box
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 3,
          justifyContent: 'center',
          px: { xs: 2, md: 4 },
        }}
      >
        {paginatedSuppliers.map((supplier, index) => (
          <SupplierCard key={index} {...supplier} />
        ))}
      </Box>

      {/* Pagination Buttons */}
      <Box sx={{ mt: 4, display: 'flex', justifyContent: 'center', gap: 2 }}>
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
  );
};

export default SupplierCards;