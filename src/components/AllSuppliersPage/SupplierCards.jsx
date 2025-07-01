import React, { useState, useEffect } from 'react';
import Box from '@mui/material/Box';
import axios from 'axios';
import SupplierCard from './SupplierCard.jsx';
import BasicPagination from './Pagination.jsx';

const CARDS_PER_PAGE = 4;

const SupplierCards = () => {
  const [page, setPage] = useState(1);
  const [suppliers, setSuppliers] = useState([]);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    fetchSuppliers();
  }, [page]);

  const fetchSuppliers = async () => {
    try {
      const response = await axios.get('http://localhost:3000/supplier', {
        params: {
          page,
          limit: CARDS_PER_PAGE,
        },
      });

      setSuppliers(response.data.suppliers);
      setTotalPages(response.data.pages);
    } catch (error) {
      console.error('Failed to fetch suppliers:', error);
    }
  };

  return (
    <Box sx={{ textAlign: 'center', py: 3 }}>
      <Box
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 3,
          justifyContent: 'center',
          px: { xs: 2, md: 4 },
        }}
      >
        {suppliers.map((supplier, index) => (
          <SupplierCard
            key={supplier._id} // תמיד טוב לשים key ב־map
            id={supplier._id}  // חשוב: זה מה שמשמש את ה־navigate
            {...supplier} />
        ))}
      </Box>


      <BasicPagination
        page={page}
        totalPages={totalPages}
        onPageChange={(event, value) => setPage(value)}
      />
    </Box>
  );
};

export default SupplierCards;
