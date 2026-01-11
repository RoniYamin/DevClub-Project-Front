import { useState } from "react";
import { login } from "../../auth/login.js";
import { TextField, Button, Box } from "@mui/material";
import { Title } from "../../Style/AddSupplier.jsx";
import { useNavigate } from "react-router-dom";
import { StyledTextField } from "../../Style/AddEvent.jsx";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      await login(email, password);
      alert("You've Successfully Logged in !");
      navigate("/");
    } catch (err) {
      alert("An Error Occured During Logging In : " + err.message);
    }
  };

  return (
    <Box
      style={{ paddingTop: "150px" }}
      sx={{ display: "flex", flexDirection: "column", alignItems:'center', mb:30}}
    >
      <Title
        color="#5AA3E0"
        sx={{ fontFamily: "inherit", fontWeight: 900, fontSize: 35, mb: 3 }}
      >
        Log In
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
        onClick={handleLogin}
        variant="contained"
        sx={{
          fontFamily: "Poppins",
          mt: 3,
          borderRadius: "12px",
          fontSize: 18,
          backgroundColor: "#5AA3E0",
          boxShadow: "none",
          width: "32vw",

          "&:hover": {
            boxShadow: "none",
            backgroundColor: "#4794D6",
          },
        }}
      >
        Log In
      </Button>
    </Box>
  );
}
