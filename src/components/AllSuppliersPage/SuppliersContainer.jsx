import { useState, useEffect } from "react";
import SupplierHeader from "./SupplierHeader.jsx";
import SupplierCards from "./SupplierCards.jsx";
import Box from "@mui/material/Box";
import Fade from "@mui/material/Fade";

const SuppliersContainer = () => {
  const [fadeIn, setFadeIn] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setFadeIn(true), 50); 
    return () => clearTimeout(timer);
  }, []);

  return (
    <Fade in={fadeIn} timeout={600}>
      <Box paddingTop={10}>
        <SupplierHeader />
        <SupplierCards />
      </Box>
    </Fade>
  );
};

export default SuppliersContainer;
