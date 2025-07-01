import { useState } from "react";
import { register } from "../auth/register.js";
import { TextField, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function RegisterForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate(); 

  const handleRegister = async () => {
    try {
      await register(email, password);
      alert("ההרשמה הצליחה!");
      navigate("/"); 
    } catch (err) {
      alert("שגיאה: " + err.message);
    }
  };

  return (
    <div style={{ paddingTop: "100px" }}>
      <TextField
        label="אימייל"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        fullWidth
        margin="normal"
      />
      <TextField
        type="password"
        label="סיסמה"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        fullWidth
        margin="normal"
      />
      <Button onClick={handleRegister} variant="contained" fullWidth>
        הרשמה
      </Button>
    </div>
  );
}
