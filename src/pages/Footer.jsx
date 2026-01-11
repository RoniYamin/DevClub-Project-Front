import React from "react";
import { Box, Container, Typography, Link, Grid } from "@mui/material";
import { blue } from "@mui/material/colors";

const Footer = () => {
  return (
    <Box
      fullWidth
      component="footer"
      sx={{
        fontFamily: "Poppins",
        padding: "60px",
        paddingTop: '150px'
      }}
    >
      <Container  sx={{display: 'flex', alignItems: 'center', justifyContent:'center', }}>
        <Grid container spacing={10}>
          <Grid item xs={12} md={4}>
            <Typography variant="h6" sx={{ fontFamily: 'Poppins',color: "#1565c0", textAlign: 'left', fontWeight: 700,}}>
              About
            </Typography>
            <Typography variant="body2" sx={{  fontFamily: 'Poppins', color: "#555" , textAlign: 'left', maxWidth: '400px'}}>
            Eventure helps you organize your event conveniently - from creating invitations to finding suppliers, all in one place.            </Typography>
          </Grid>


          <Grid item xs={12} md={4} sx={{ textAlign: 'left' }}>
            <Typography variant="h6" sx={{ fontFamily: 'Poppins',color: "#1565c0", textAlign: 'left', fontWeight: 700}}>
              Contact
            </Typography>
            <Typography variant="body2" sx={{ fontFamily: 'Poppins', color: "#555",}}>
              Email: support@event.com
            </Typography>
            <Typography variant="body2" sx={{ fontFamily: 'Poppins', color: "#555", mt: 0.5 }}>
              Phone: +1 (555) 123-4567
            </Typography>
            <Typography variant="body2" sx={{ fontFamily: 'Poppins', color: "#555", mt: 0.5 }}>
              Address: New York, USA
            </Typography>
          </Grid>
        </Grid>
      </Container>
       <Box
          sx={{
            mt: 4,
            textAlign: "center",
            color: "#777",
          }}
        >
          <Typography variant="body2" sx={{fontFamily: 'Poppins'}}>
            &copy; {new Date().getFullYear()} EventAssistant. All rights reserved.
          </Typography>
        </Box>
    </Box>
  );
};

export default Footer;
