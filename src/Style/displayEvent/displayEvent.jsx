import { styled } from '@mui/material/styles';
import { Box, Card, Typography, Button, TextField } from '@mui/material';


export const paperStyle = {
  p: 5,
  backgroundColor: "#fff",
  borderRadius: 3,
  boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
};

export const invitationImageStyle = {
  maxWidth: 600,
  width: 600,
  maxHeight: 330,
  borderRadius: 3,
  boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
  objectFit: "cover",
};

export const styledCalendar = styled(TextField)(({ theme }) => ({
width: 300,
  fontSize: 3,
  '& .MuiOutlinedInput-root': {
    borderRadius: 12,
    '&:hover fieldset': {
      borderColor: '#1565c0', 
    },
    '&.Mui-focused fieldset': {
      borderColor: '#1565c0', 
    },
    '&.Mui-error fieldset': {
      borderColor: '#d32f2f', 
    },
  },
  '& .MuiInputBase-input': {
    fontFamily: 'Poppins',
  },
  '& .MuiInputLabel-root': {
    fontFamily: 'Poppins',
  },
  '& input::placeholder': {
    fontFamily: 'Poppins',
  },
   "& label": {
    fontFamily: "Poppins",
  },
  "& .MuiInputBase-input": {
    fontFamily: "Poppins",
  },
}));


export const titleAndButtonsStyles = {
  titleText: {
    fontFamily: "Poppins",
    fontWeight: 700,
    letterSpacing: ".0.001px",
    color: "#5AA3E0",
    fontSize: { xs: "1.5rem", sm: "2.5rem" },
  },
  textField: {
    width: 332,
    fontFamily: "Poppins",
    "& .MuiInputBase-input": {
      fontWeight: 700,
      fontFamily: "Poppins",
      color: "#5AA3E0",
      fontSize: 35,
    },
    "& .MuiOutlinedInput-root": {
      borderRadius: "12px",
    },
    "& .MuiInputLabel-root": {
      fontFamily: "Poppins",
    },
  },
  iconButton: {
    color: "#5AA3E0",
    backgroundColor: "transparent",
    "&:hover": {
      backgroundColor: "rgba(90,163,224,0.1)",
    },
  },
  saveButton: {
    color: "#5AA3E0",
    backgroundColor: "transparent",
    "&:hover": {
      backgroundColor: "rgba(76, 17, 52, 0.1)",
    },
  },
};
