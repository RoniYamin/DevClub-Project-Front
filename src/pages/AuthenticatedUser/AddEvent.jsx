import React, { useState } from "react";
import axios from "axios";
import { Box, Button, createTheme, ThemeProvider } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { FormBox } from "../../Style/AddEvent";
import TitleAndPicture from "../../components/AddEvent/TitleAndPicture";
import CreateEventStepper from "../../components/AddEvent/CreateEventStepper";
import EventPrivacyAndType from "../../components/AddEvent/EventPrivacyAndType";
import PickDateLocation from "../../components/AddEvent/PickDateLocation";
import SupplierSelectorContainer from "../../components/AddEvent/SupplierSelectorContainer";

import { useAuth } from "../../context/AuthContext";

const poppinsTheme = createTheme({
  typography: {
    fontFamily: "Poppins, sans-serif",
  },
});

const AddEvent = () => {
  const navigate = useNavigate();
  const { currentUser } = useAuth();

  const [title, setTitle] = useState("");
  const [picture, setPicture] = useState(null);
  const [date, setDate] = useState(null);
  const [location, setLocation] = useState("");
  const [isPublic, setIsPublic] = useState(true);
  const [participants, setParticipants] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [eventType, setEventType] = useState("");
  const [activeStep, setActiveStep] = useState(0);
  const [completed, setCompleted] = useState({});
  const [eventId, setEventId] = useState(null);
  const [errors, setErrors] = useState({
    title: "",
    date: "",
    location: "",
    eventtype: "",
  });

  const validateStep0 = () => {
    const newErrors = {};
    if (!title.trim()) newErrors.title = "Title is required";
    setErrors((prev) => ({ ...prev, ...newErrors }));
    return Object.keys(newErrors).length === 0;
  };

  const validateStep1 = () => {
    const newErrors = {};
    if (!eventType.trim()) newErrors.eventtype = "Event type is required";
    setErrors((prev) => ({ ...prev, ...newErrors }));
    return Object.keys(newErrors).length === 0;
  };

  const validateStep2 = () => {
    const newErrors = {};
    if (!date) newErrors.date = "Date is required";
    else if (date < new Date()) newErrors.date = "Date cannot be in the past";
    if (!location.trim()) newErrors.location = "Location is required";
    setErrors((prev) => ({ ...prev, ...newErrors }));
    return Object.keys(newErrors).length === 0;
  };

  const validateStep3 = () => true;

  const handleSubmit = async () => {
    if (
      !validateStep0() ||
      !validateStep1() ||
      !validateStep2() ||
      !validateStep3()
    )
      return;

    try {
      if (!currentUser) {
        alert("You must be logged in to create an event");
        return;
      }

      const token = await currentUser.getIdToken();

      const newEvent = {
        host: currentUser.uid,
        title,
        eventType,
        invitationPicture: picture,
        date,
        location,
        description: "",
        participants,
        suppliers,
        budget: 0,
        visibility: isPublic ? "public" : "private",
      };

      const response = await axios.post(
        "http://localhost:3000/event",
        newEvent,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      const createdId = response.data?.event?._id || response.data._id;

      if (createdId) {
        setEventId(createdId);

        setActiveStep(4);
      } else {
        console.error("No event ID returned from server");
        alert("Event created but could not navigate to details page");
      }
    } catch (error) {
      console.error(
        "Error creating event:",
        error.response?.data || error.message
      );
      alert("Failed to create event. Please try again.");
    }
  };

  const handleBack = () => {
    const newStep = activeStep - 1;
    const updatedCompleted = { ...completed };
    delete updatedCompleted[newStep];
    setCompleted(updatedCompleted);
    setActiveStep(newStep);
  };

  const handleComplete = () => {
    let isValid = true;
    if (activeStep === 0) isValid = validateStep0();
    else if (activeStep === 1) isValid = validateStep1();
    else if (activeStep === 2) isValid = validateStep2();
    else if (activeStep === 3) isValid = validateStep3();
    if (!isValid) return;

    setErrors({ title: "", date: "", location: "", eventtype: "" });
    setCompleted({ ...completed, [activeStep]: true });
    if (activeStep < 4) setActiveStep((prev) => prev + 1);
  };

  return (
    <ThemeProvider theme={poppinsTheme}>
      <Box sx={{ paddingTop: 15, width: "75vw" }}>
        <Box color="#5AA3E0" sx={{ fontWeight: 900, fontSize: 35, mb: 3 }}>
          Create An Event
        </Box>

        <CreateEventStepper
          activeStep={activeStep}
          setActiveStep={setActiveStep}
          completed={completed}
          setCompleted={setCompleted}
        />

        <FormBox
          component="form"
          noValidate
          autoComplete="off"
          sx={{ position: "relative", minHeight: "33vw" }}
        >
          <Box>
            {activeStep === 0 && (
              <Box sx={{ fontSize: "1.6vw", textAlign: "left", margin: "1vw" }}>
                Select the Invitation Picture You Would Like Your Event To Have
                & Name Your Event . . .
              </Box>
            )}

            {activeStep === 1 && (
              <Box>
                <Box
                  sx={{ fontSize: "1.8vw", textAlign: "left", margin: "1vw" }}
                >
                  What Kind Of Event Would You Like To Create?
                </Box>
                <EventPrivacyAndType
                  isPublic={isPublic}
                  setIsPublic={setIsPublic}
                  setEventType={setEventType}
                  eventType={eventType}
                  errors={errors}
                  setErrors={setErrors}
                />
              </Box>
            )}

            {activeStep === 2 && (
              <Box
                display="flex"
                justifyContent="center"
                flexDirection="column"
              >
                <Box
                  sx={{
                    fontSize: "1.8vw",
                    textAlign: "left",
                    margin: "1vw",
                    paddingBottom: "1vw",
                  }}
                >
                  When And Where Would You Like Your Event To Be?
                </Box>
                <PickDateLocation
                  date={date}
                  setDate={setDate}
                  location={location}
                  setLocation={setLocation}
                  errors={errors}
                />
              </Box>
            )}

            {activeStep === 3 && (
              <Box
                display="flex"
                justifyContent="center"
                flexDirection="column"
              >
                <Box
                  sx={{
                    fontSize: "1.8vw",
                    textAlign: "left",
                    margin: "1vw",
                    paddingBottom: "0vw",
                  }}
                >
                  What Suppliers Would You Like to Contact?
                </Box>
                <Button
                  sx={{ fontSize: 18, mb: 5 }}
                  onClick={() => navigate("/eventAssistant")}
                >
                  View AI Suggestions
                </Button>
                <SupplierSelectorContainer
                  selectedSuppliers={suppliers}
                  setSelectedSuppliers={setSuppliers}
                />
              </Box>
            )}

            {activeStep === 4 && (
              <Box
                display="flex"
                flexDirection="column"
                alignItems="center"
                justifyContent="center"
                sx={{ marginTop: "5vw", textAlign: "center", gap: 2 }}
              >
                <Box sx={{ fontSize: "1.8vw", fontWeight: 500 }}>
                  Your Event Was Created Successfully!
                </Box>
                <Button
                  variant="contained"
                  sx={{
                    background: "none",
                    color: "#5AA3E0",
                    fontWeight: 900,
                    fontSize: 25,
                    textTransform: "none",
                    boxShadow: "none",
                    "&:hover": {
                      color: "#1565c0",
                      background: "none",
                      boxShadow: "none",
                    },
                  }}
                  onClick={() => navigate(`/event/${eventId}`)}
                >
                  View My Event
                </Button>
              </Box>
            )}

            {activeStep < 4 && (
              <Box
                sx={{
                  position: "absolute",
                  bottom: "2vw",
                  left: "2vw",
                  display: "flex",
                  gap: "1vw",
                }}
              >
                <Button
                  sx={{ fontSize: 20 }}
                  onClick={handleBack}
                  disabled={activeStep === 0}
                >
                  BACK
                </Button>
                <Button
                  sx={{ fontSize: 20 }}
                  onClick={() => {
                    handleComplete();
                    if (activeStep === 3) handleSubmit();
                  }}
                >
                  {activeStep === 3 ? "Finish" : "NEXT"}
                </Button>
              </Box>
            )}
          </Box>

          <TitleAndPicture
            title={title}
            setTitle={setTitle}
            picture={picture}
            setPicture={setPicture}
            errors={errors}
            activeStep={activeStep}
          />
        </FormBox>
      </Box>
    </ThemeProvider>
  );
};

export default AddEvent;
