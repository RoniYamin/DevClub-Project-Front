import { styled } from '@mui/material/styles';
import { Card, Box, Typography, Button, Avatar } from '@mui/material';

export const StyledCard = styled(Card)(({ theme }) => ({
  maxWidth: 900,
  margin: 'auto',
  marginTop: theme.spacing(16),
  padding: theme.spacing(3),
  boxShadow: theme.shadows[3],
  borderRadius: theme.spacing(2),
}));

export const Title = styled(Typography)(({ theme }) => ({
  fontSize: '1.8rem',
  fontWeight: 600,
  marginBottom: theme.spacing(2),
  textAlign: 'center',
}));

export const FormBox = styled(Box)(({ theme }) => ({
  display: 'flex',
  justifyContent: 'space-between',
  gap: theme.spacing(2),
  flexWrap: 'wrap',
}));

export const Column = styled(Box)(({ right }) => ({
  flex: 1,
  minWidth: '300px',
}));

export const StyledButton = styled(Button)(({ theme }) => ({
  marginTop: theme.spacing(3),
  display: 'block',
  marginLeft: 'auto',
  marginRight: 'auto',
  padding: theme.spacing(1.5, 4),
  fontWeight: 600,
  fontSize: '1rem',
  borderRadius: theme.spacing(1),
}));

export const PictureWrapper = styled(Box)(({ theme }) => ({
  width: '100%',
  height: 150,
  border: `2px dashed ${theme.palette.primary.main}`,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  cursor: 'pointer',
  borderRadius: theme.spacing(1),
}));

export const UploadLabel = styled('label')(({ theme }) => ({
  color: theme.palette.primary.main,
  fontWeight: 500,
  cursor: 'pointer',
}));

export const StyledAvatar = styled(Avatar)(({ theme }) => ({
  width: '100%',
  height: '100%',
  borderRadius: theme.spacing(1),
}));

export const ColumnBox = styled(Box)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(2),
  minWidth: '300px',
  flex: 1,
  width: '100%',
  margin: '0 auto',

  [theme.breakpoints.up('md')]: {
    width: '80%',
  },

  [theme.breakpoints.up('lg')]: {
    width: '60%',
  },
}));