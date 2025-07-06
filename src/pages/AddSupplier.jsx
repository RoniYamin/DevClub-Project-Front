import React, { useState } from "react";
import axios from "axios";

import {
  Stepper,
  Step,
  StepLabel,
  Box,
  Typography,
  ThemeProvider,
  CssBaseline,
} from "@mui/material";
import {
  StyledCard,
  Title,
  StyledButton,
  ColumnBox,
} from "../Style/AddSupplier.jsx";
import SupplierDetailsLeft from "../components/AddSupplier/SupplierDetailsLeft.jsx";
import SupplierDetailsRight from "../components/AddSupplier/SupplierDetailsRight.jsx";
import { createTheme } from "@mui/material/styles";

const poppinsTheme = createTheme({
  typography: {
    fontFamily: `'Poppins', 'Roboto', 'Helvetica', 'Arial', sans-serif`,
    fontSize: 15,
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

const steps = ["Name & Profile Picture", "Type And Description"];

import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext"; 


const AddSupplier = () => {
  const navigate = useNavigate();
  const { currentUser } = useAuth(); 
  const [activeStep, setActiveStep] = useState(0);
  const [name, setName] = useState("");
  const [image, setImage] = useState(null);
  const [Type, setType] = useState("");
  const [description, setDescription] = useState("");
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!name.trim()) newErrors.name = "Name is required";
    if (!Type.trim()) newErrors.supplierType = "Supplier type is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (activeStep === 0 && !name.trim()) {
      setErrors({ name: "Name is required" });
      return;
    }
    if (activeStep === 1 && !validate()) return;
    setActiveStep((prev) => prev + 1);
  };

  const handleBack = () => {
    setActiveStep((prev) => prev - 1);
  };

  const handleSubmit = async () => {
    if (!validate()) return;

    const newSupplier = {
      supplierType: Type,
      name,
      rank: 0,
      description,
      history: [],
    };
    if (!currentUser) {
      alert("You must be logged in to create a supplier");
      return;
    }

    setIsSubmitting(true);

    try {
      const idToken = await currentUser.getIdToken();

      const newSupplier = {
        supplierType: Type,
        name,
        rank: 0,
        description,
        history: [],
        host: currentUser.uid,
      };

      const response = await axios.post(
        "http://localhost:3000/supplier",
        newSupplier,
        {
          headers: {
            Authorization: `Bearer ${idToken}`,
          },
        }
      );

      console.log("Supplier created:", response.data);

      const newSupplierId = response.data.supplier?._id || response.data._id;

      if (newSupplierId) {
        navigate(`/supplier/${newSupplierId}`);
      } else {
        console.error("No supplier ID returned from server");
        alert("Supplier created but could not navigate to details page");
      }
    } catch (error) {
      console.error("Error creating supplier:", error.response?.data || error.message);
      alert("Failed to create supplier. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const getStepContent = (step) => {
    switch (step) {
      case 0:
        return (
          <ColumnBox>
            <SupplierDetailsLeft
              name={name}
              setName={setName}
              image={image}
              setImage={setImage}
              errors={errors}
            />
          </ColumnBox>
        );
      case 1:
        return (
          <ColumnBox>
            <SupplierDetailsRight
              supplierType={Type}
              setSupplierType={setType}
              description={description}
              setDescription={setDescription}
              errors={errors}
            />
          </ColumnBox>
        );
      default:
        return <Typography>Unknown step</Typography>;
    }
  };

  return (
    <ThemeProvider theme={poppinsTheme}>
      <CssBaseline />
      <Box paddingTop={15} width={900}>
        <Title
          color="#5AA3E0"
          sx={{ fontFamily: "inherit", fontWeight: 900, fontSize: 35, mb: 3 }}
        >
          Register As A Supplier
        </Title>

        <Stepper activeStep={activeStep} alternativeLabel sx={{ mb: 3, fontSize: 10 }}>
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>

        {activeStep === steps.length ? (
          <Typography variant="h6" align="center" fontSize={25}>
            You Are Now A Supplier!
          </Typography>
        ) : (
          <>
            <Box sx={{ mb: 2 }}>{getStepContent(activeStep)}</Box>

            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 2,
                flexWrap: "wrap",
              }}
            >
              <StyledButton disabled={activeStep === 0} onClick={handleBack}>
                Back
              </StyledButton>

              {activeStep === steps.length - 1 ? (
                <StyledButton onClick={handleSubmit} variant="outlined">
                  Create
                </StyledButton>
              ) : (
                <StyledButton onClick={handleNext}>Next</StyledButton>
              )}
            </Box>
          </>
        )}
      </Box>
    </ThemeProvider>

  );
};

export default AddSupplier;
