
import { styled } from '@mui/material/styles';
import { Box, Card, Typography, Button } from '@mui/material';

export const StyledCard = styled(Card)(({ theme }) => ({
  maxWidth: 920,
  margin: '64px auto',
  padding: theme.spacing(5),
  borderRadius: 18,
  backgroundColor: '#f5f5f5', 
  border: '1px solid #ccc',
  boxShadow: '0 12px 32px rgba(0,0,0,0.15)',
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

export const Column = styled('div')(({ right }) => ({
  flex: 1,
  padding: '1rem',
  ...(right && {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    alignItems: 'center',
  }),
}));

export const Title = styled(Typography)(({ theme }) => ({
  color: '#111111', 
  fontWeight: 700,
  fontSize: '2rem',
  textAlign: 'center',
  marginBottom: theme.spacing(3),
  letterSpacing: '0.5px',
}));

export const StyledButton = styled(Button)(({ theme }) => ({
  backgroundColor: '#1a1a1a',
  color: '#fff',
  fontWeight: 600,
  padding: theme.spacing(1.2, 3),
  '&:hover': {
    backgroundColor: '#333',
  },
  borderRadius: 8,
  alignSelf: 'center',
}));


