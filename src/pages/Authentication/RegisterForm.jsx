import { useState } from "react";
import { register } from "../../auth/register.js";
import { useNavigate } from "react-router-dom";
import { TextField, Button, Box } from "@mui/material";
import { Title } from "../../Style/AddSupplier.jsx";
import { StyledTextField } from "../../Style/AddEvent.jsx";

export default function RegisterForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = async () => {
    try {
      await register(email, password);
      alert(" Registerition was completed successfully!");
      navigate("/");
    } catch (err) {
      alert("ERROR: " + err.message);
    }
  };

  return (
    <Box
      style={{ paddingTop: "150px", }}
      sx={{ display: "flex", flexDirection: "column" , alignItems:'center', mb: 30}}
    >
      <Title
        color="#5AA3E0"
        sx={{ fontFamily: "inherit", fontWeight: 900, fontSize: 35, mb: 3 }}
      >
        Register
      </Title>
      <StyledTextField
        label="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        fullWidth
        margin="normal"
      />
      <StyledTextField
        type="password"
        label="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        fullWidth
        margin="normal"
      />
      <Button
        onClick={handleRegister}
        variant="contained"
        sx={{
          fontFamily: "Poppins",
          mt: 3,
          borderRadius: "12px",
          fontSize: 18,
          width: '32vw',
          backgroundColor: "#5AA3E0",
          boxShadow: "none",
          "&:hover": {
            boxShadow: "none",
            backgroundColor: "#4794D6",
          },
        }}
      >
        Register
      </Button>
    </Box>
  );
}
