import { createTheme } from "@mui/material/styles";



 const poppinsTheme = createTheme({
  typography: { fontFamily: `'Poppins', 'Roboto', 'Helvetica', 'Arial', sans-serif` },
  components: {
    MuiOutlinedInput: { styleOverrides: { root: { borderRadius: 12 } } },
  },
});
export default poppinsTheme;