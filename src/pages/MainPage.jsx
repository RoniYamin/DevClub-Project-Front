import React, { useState, useEffect } from "react";
import EventContainer from "../components/MainPage/EventContainer";
import SupplierContainer from "../components/MainPage/SupplierContainer";
import Box from "@mui/material/Box";
import { Fade, Container } from "@mui/material";

const MainPage = () => {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 60);

    window.scrollTo({ top: 0, behavior: "smooth" });

    return () => clearTimeout(timer);
  }, []);

  return (
    <Fade in={loaded} timeout={1000}>
      <Container sx={{ mt: 12, px: 8 }}>
        <Box sx={{ mb: 4 }}>
          <EventContainer />
        </Box>

        <Box sx={{ mt: 4 ,}}>
          <SupplierContainer />
        </Box>
      </Container>
    </Fade>
  );
};

export default MainPage;
