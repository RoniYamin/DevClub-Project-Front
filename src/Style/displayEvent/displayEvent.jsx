import { styled } from '@mui/material/styles';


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
   backgroundColor: '#5AA3E0',
  color: '#fff',
  fontFamily: 'inherit',
  fontWeight: 900,
  fontSize: 20,
  textTransform: 'none',
  '&:hover': {
    backgroundColor: '#B3D8F5',
    color: '#1565c0'
  },
  borderRadius: 12,
  alignSelf: 'center',
};

