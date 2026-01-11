import { useState, useEffect } from "react";
import Box from "@mui/material/Box";
import SuppliersContainer from "../components/AllSuppliersPage/SuppliersContainer";

const AllEventsPage = () => {
  const [fadeIn, setFadeIn] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setFadeIn(true), 20); 
    return () => clearTimeout(timer);
  }, []);

  return (
    <Box
      sx={{
        opacity: fadeIn ? 1 : 0,
        transition: "opacity 0.3s ease-in-out",
      }}
    >
      <SuppliersContainer />
    </Box>
  );
};

export default AllEventsPage;
