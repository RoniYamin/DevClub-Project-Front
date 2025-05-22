import {createTheme} from '@mui/material'

const cardTheme = createTheme({
    components:
    {
        MuiCard:{
            styleOverrides:{
                 maxWidth: 450,
      width: 450, 
      display: 'flex',
      flexDirection: 'column',
    transition: 'background-color 0.3s ease, width 0.3s ease, max-width 0.3s ease',
      borderRadius: 5,
      boxShadow:'none',
            '&:hover': {
            backgroundColor: '#f5f5f5', 
            cursor: 'pointer', 
                    }
        }
    }}
});

export default cardTheme;