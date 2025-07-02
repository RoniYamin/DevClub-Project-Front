import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import { useState } from "react";
import axios from "axios";

const LoginDialog = ({ open, onClose, eventId }) => {
  const [formData, setFormData] = useState({ userId: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async () => {
    if (!formData.userId) {
      alert("Please enter your User ID");
      return;
    }

    setLoading(true);

    try {
      await axios.post("http://localhost:3000/participant/add", {
        userId: formData.userId,
        eventId,
      });
      alert("✅ You’ve successfully joined the event!");
      onClose();
    } catch (error) {
      const message =
        error.response?.data?.message || "❌ Failed to join the event.";
      alert(message);
      console.error("Join error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: {
          fontFamily: "Poppins",
          padding: 2,
          borderRadius: "12px",
          minWidth: { xs: "90vw", sm: 400 },
        },
      }}
    >
      <DialogTitle
        sx={{
          fontFamily: "Poppins",
          fontWeight: "bold",
          color: "#5AA3E0",
        }}
      >
        Join Event
      </DialogTitle>

      <DialogContent sx={{ fontFamily: "Poppins" }}>
        <TextField
          autoFocus
          margin="dense"
          name="userId"
          label="Your User ID"
          type="text"
          fullWidth
          variant="standard"
          value={formData.userId}
          onChange={handleChange}
          InputLabelProps={{ sx: { fontFamily: "Poppins" } }}
          InputProps={{ sx: { fontFamily: "Poppins" } }}
          disabled={loading}
        />
      </DialogContent>

      <DialogActions sx={{ fontFamily: "Poppins" }}>
        <Button onClick={onClose} sx={{ fontFamily: "Poppins" }} disabled={loading}>
          Cancel
        </Button>
        <Button
          onClick={handleSubmit}
          sx={{
            fontFamily: "Poppins",
            backgroundColor: "#5AA3E0",
            color: "white",
            "&:hover": {
              backgroundColor: "#4A92CA",
            },
          }}
          disabled={loading}
        >
          {loading ? "Joining..." : "Join"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default LoginDialog;
