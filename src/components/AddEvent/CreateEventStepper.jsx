import * as React from "react";
import Box from "@mui/material/Box";
import Stepper from "@mui/material/Stepper";
import Step from "@mui/material/Step";
import StepButton from "@mui/material/StepButton";
import { createTheme, ThemeProvider, CssBaseline } from "@mui/material";

const poppinsTheme = createTheme({
  typography: {
    fontFamily: `'Poppins', 'Roboto', 'Helvetica', 'Arial', sans-serif`,
  },
  components: {
    MuiStepIcon: {
      styleOverrides: {
        root: {
          color: "#90caf9",
          "&.Mui-active": {
            color: "#5AA3E0",
          },
          "&.Mui-completed": {
            color: "#2196f3",
          },
        },
      },
    },
  },
});

const steps = [
  "Event Title & Invitation Picture",
  "Event Type And Privacy",
  "Date & Time",
  "Invite Suppliers To Event",
  "Invite Your Guests",
];

const CreateEventStepper = ({ activeStep, setActiveStep, completed, setCompleted }) => {
  const totalSteps = () => steps.length;

  const handleStep = (step) => () => {
    setActiveStep(step);
  };

  return (
    <ThemeProvider theme={poppinsTheme}>
      <CssBaseline />
      <Box sx={{ width: "100%", fontFamily: "Poppins" }}>
        <Stepper nonLinear activeStep={activeStep}>
          {steps.map((label, index) => (
            <Step key={label} completed={completed[index]}>
              <StepButton color="inherit" onClick={handleStep(index)}>
                {label}
              </StepButton>
            </Step>
          ))}
        </Stepper>
      </Box>
    </ThemeProvider>
  );
};

export default CreateEventStepper;