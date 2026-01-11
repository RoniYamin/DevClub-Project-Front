import React, { useState } from "react";
import {
  Box,
  Container,
  Typography,
  TextField,
  Button,
  MenuItem,
  InputLabel,
  FormControl,
  Select,
  OutlinedInput,
  Chip,
  CircularProgress,
  Paper,
  Card,
  CardContent,
} from "@mui/material";

const servicesOptions = [
  "Photographer",
  "Magnet Photographer",
  "Catering Service",
  "DJ",
  "Security",
  "Lighting Technician / Lighting Setup",
  "Bartender / Bar Services",
  "Florist / Flower Decoration",
  "Furniture Rental",
  "Balloon Artist / Kids Entertainment",
  "Live Musicians",
  "Private Chef / Live Food Stations",
  "Makeup Artist",
  "Transportation Services",
  "Graphic Designer",
];

const EventAssistant = () => {
  const [selectedServices, setSelectedServices] = useState([]);
  const [budget, setBudget] = useState("");
  const [aiResponse, setAiResponse] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleServiceChange = (event) => {
    const {
      target: { value },
    } = event;
    setSelectedServices(typeof value === "string" ? value.split(",") : value);
  };

  const handleSubmit = async () => {
    setLoading(true);
    setAiResponse(null);

    const requestData = {
      services: selectedServices,
      budget: Number(budget),
    };

    try {
      const response = await fetch("http://localhost:3000/eventAssistant", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestData),
      });

      const result = await response.json();
      setAiResponse(result);
    } catch (error) {
      console.error("Error calling AI:", error);
      setAiResponse({
        message: "Error:",
        recommendations: [],
      });
    }

    setLoading(false);
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 5 }}>
      <Typography variant="h4" gutterBottom sx={{ fontFamily: "Poppins" }}>
        Event Assistant
      </Typography>

      <FormControl fullWidth sx={{ mt: 2 }}>
        <InputLabel id="services-label" sx={{ fontFamily: "Poppins" }}>
          Select Services
        </InputLabel>
        <Select
          labelId="services-label"
          multiple
          value={selectedServices}
          onChange={handleServiceChange}
          input={
            <OutlinedInput
              label="Select Services"
              sx={{
                "& .MuiOutlinedInput-notchedOutline": { borderRadius: "12px" },
                fontFamily: "Poppins",
              }}
            />
          }
          renderValue={(selected) => (
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
              {selected.map((value) => (
                <Chip
                  key={value}
                  label={value}
                  sx={{ fontFamily: "Poppins", borderRadius: "12px" }}
                />
              ))}
            </Box>
          )}
        >
          {servicesOptions.map((name) => (
            <MenuItem key={name} value={name} sx={{ fontFamily: "Poppins" }}>
              {name}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      <TextField
        fullWidth
        label="Budget"
        type="number"
        value={budget}
        onChange={(e) => setBudget(e.target.value)}
        sx={{ mt: 3 }}
        inputProps={{
          min: 0,
          style: { fontFamily: "Poppins" },
        }}
        InputProps={{
          sx: {
            "& .MuiOutlinedInput-notchedOutline": {
              borderRadius: "12px",
            },
            fontFamily: "Poppins",
          },
        }}
      />

      <Button
        fullWidth
        variant="contained"
        onClick={handleSubmit}
        sx={{
          fontFamily: "Poppins",
          mt: 3,
          borderRadius: "12px",
          fontSize: 18,
          backgroundColor: "#5AA3E0",
          boxShadow: "none",
          "&:hover": {
            boxShadow: "none",
            backgroundColor: "#4794D6",
          },
        }}
        disabled={loading || !budget || selectedServices.length === 0}
      >
        {loading ? (
          <CircularProgress size={24} color="inherit" />
        ) : (
          "Get AI Recommendations"
        )}
      </Button>

      {aiResponse && (
        <Paper
          elevation={0}
          fullWidth
          sx={{ mt: 4, fontFamily: "Poppins", boxShadow: "none", textAlign: 'left' }}
        >
          <Typography variant="h6" sx={{ fontFamily: "Poppins" }} gutterBottom>
            {aiResponse.message}
          </Typography>

          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: 2,
              fontFamily: "Poppins",
            }}
          >
            {aiResponse.recommendations.map((rec, idx) => (
              <Card
                key={idx}
                variant="outlined"
                sx={{ borderRadius: "12px", boxShadow: "none" }}
              >
                <CardContent>
                  <Typography
                    variant="h6"
                    sx={{
                      fontFamily: "Poppins",
                      color: "#5AA3E0",
                      fontWeight: 800,
                    }}
                  >
                    {rec.supplierType}
                  </Typography>
                  <Typography
                    variant="subtitle2"
                    sx={{ mt: 1, fontFamily: "Poppins" }}
                  >
                    <strong style={{ color: "#5AA3E0" }}>Name:</strong> {rec.name}
                  </Typography>
                  <Typography
                    variant="subtitle2"
                    sx={{ mt: 1, fontFamily: "Poppins" }}
                  >
                    <strong  style={{ color: "#5AA3E0" }}>Description:</strong> {rec.description}
                  </Typography>
                  <Typography
                    variant="subtitle2"
                    sx={{ mt: 1, fontFamily: "Poppins" }}
                  >
                    <strong style={{ color: "#5AA3E0" }}>Price Range:</strong> {rec.priceRange}
                  </Typography>
                </CardContent>
              </Card>
            ))}
          </Box>
        </Paper>
      )}
    </Container>
  );
};

export default EventAssistant;
