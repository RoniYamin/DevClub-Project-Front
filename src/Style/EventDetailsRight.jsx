import { styled } from '@mui/material/styles';
import Switch from '@mui/material/Switch';


export const SwitchContainer = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  marginTop: theme.spacing(2),
  '& .MuiTypography-root': {
    fontWeight: 500,
    fontSize: '1rem',
  },
}));


export const CustomSwitch = styled(Switch)(({ theme }) => ({
  width: 50,
  height: 28,
  padding: 0,
  display: 'flex',
  '& .MuiSwitch-switchBase': {
    padding: 2,
    '&.Mui-checked': {
      transform: 'translateX(22px)',
      color: '#fff',
      '& + .MuiSwitch-track': {
        backgroundColor: '#FFB6C1', // ירוק בוהק
        opacity: 1,
      },
    },
  },
  '& .MuiSwitch-thumb': {
    backgroundColor: '#fff',
    width: 24,
    height: 24,
    borderRadius: '50%',
  },
  '& .MuiSwitch-track': {
    borderRadius: 14,
    backgroundColor: '#bdbdbd',
    opacity: 1,
    transition: theme.transitions.create(['background-color'], {
      duration: 300,
    }),
  },
}));
