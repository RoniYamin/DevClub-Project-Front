import { styled } from '@mui/material/styles';


export const paperStyle = {
  p: 5,
  backgroundColor: "#fff",
  borderRadius: 3,
  boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
};

export const invitationImageStyle = {
  maxWidth: "100%",
  maxHeight: 320,
  borderRadius: 3,
  boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
  objectFit: "cover",
};

export const saveButtonStyle = {
  px: 6,
  py: 1.8,
  fontWeight: 700,
  borderRadius: 3,
  boxShadow: "0 4px 15px rgba(25,118,210,0.4)",
  "&:hover": {
    boxShadow: "0 6px 20px rgba(25,118,210,0.6)",
  },
};

export const editCancelButtonStyle = {
  textTransform: "none",
  fontWeight: 600,
  px: 3,
  py: 1,
  borderRadius: 2,
  borderWidth: 2,
  borderColor: "secondary.main",
  "&:hover": {
    backgroundColor: "secondary.light",
    borderColor: "secondary.dark",
  },
};