import { useState } from "react";
import { login } from "../auth/login.js";
import { TextField, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate(); 

  const handleLogin = async () => {
    try {
      await login(email, password);
      alert("התחברת בהצלחה!");
      navigate("/"); 
    } catch (err) {
      alert("שגיאה בהתחברות: " + err.message);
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
      <Button onClick={handleLogin} variant="contained" fullWidth>
        התחברות
      </Button>
    </div>
  );
}
