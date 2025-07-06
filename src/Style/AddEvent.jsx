
import { styled } from '@mui/material/styles';
import { Box, Card, Typography, Button, TextField } from '@mui/material';
export const StyledCard = styled(Card)(({ theme }) => ({

  maxWidth: 920,
  width: '90%',

  margin: '64px auto',
  padding: theme.spacing(5),
  height: 650,
  borderRadius: 18,
  backgroundColor: '#f5f5f5', 

  border: '1px solid #ccc',
  boxShadow: '0 12px 32px rgba(0,0,0,0.15)',

  [theme.breakpoints.down('sm')]: {
  margin: theme.spacing(2),
  padding: theme.spacing(2),
  },

}));


export const StyledTextField = styled(TextField)(({ theme }) => ({
  width:'32vw',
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

export const FormBox = styled(Box)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'row',
  gap: theme.spacing(4),
  justifyContent: 'space-between',
  [theme.breakpoints.down('sm')]: {
    flexDirection: 'column',
  },
}));

export const Column = styled('div')(({ theme, right }) => ({
  flex: 1,
  padding: '1rem',
  ...(right && {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    alignItems: 'center',
  }),
  [theme.breakpoints.down('sm')]: {
    padding: '0.5rem',
    alignItems: 'stretch',
  },
}));

export const Title = styled(Typography)(({ theme }) => ({
                fontFamily: 'inherit',
                fontWeight: '900',
                letterSpacing: '.0.001px',
                color: '#5AA3E0	',
                textDecoration: 'none',
}));

export const StyledButton = styled(Button)(({ theme }) => ({
  backgroundColor: '#5AA3E0',
  color: '#fff',
  fontFamily: 'inherit',
  fontWeight: 900,
  fontSize: 25,
  textTransform: 'none',
  padding: theme.spacing(1.2, 3),
  '&:hover': {
    backgroundColor: '#B3D8F5',
    color: '#1565c0'
  },
  borderRadius: 12,
  alignSelf: 'center',
}));