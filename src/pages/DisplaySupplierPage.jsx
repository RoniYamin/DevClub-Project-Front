import React, { useEffect, useState, useCallback } from "react";
import {
  Container,
  Typography,
  Button,
  Paper,
  Box,
  Stack,
  Grid,
  TextField,
  ThemeProvider,
  CssBaseline,
} from "@mui/material";
import { useParams } from "react-router-dom";
import getSupplier from "../service/getSupplier";
import updateSupplier from "../service/updateSupplier";
import getReviewsBySupplierId from "../service/getReviewsBySupplierId";
import { addReview, deleteReview } from "../service/reviewService";
import { createTheme } from "@mui/material/styles";
import PersonIcon from "@mui/icons-material/Person";
import CelebrationIcon from "@mui/icons-material/Celebration";
import StarRateIcon from "@mui/icons-material/StarRate";
import male from "../assets/male.jpg";
import { useAuth } from "../context/AuthContext";

const poppinsTheme = createTheme({
  typography: {
    fontFamily: `'Poppins', 'Roboto', 'Helvetica', 'Arial', sans-serif`,
  },
  components: {
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 12,
        },
      },
    },
  },
});

const DisplaySupplierPage = () => {
  const { supplierId } = useParams();
  const [supplier, setSupplier] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [isEditMode, setIsEditMode] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [newReview, setNewReview] = useState({ rank: "", description: "" });

  const { currentUser } = useAuth();

  useEffect(() => {
    const fetchSupplier = async () => {
      try {
        const res = await getSupplier(supplierId);
        setSupplier(res.data.supplier);
      } catch (err) {
        console.error("Failed to load supplier", err);
      }
    };

    const fetchReviews = async () => {
      try {
        const res = await getReviewsBySupplierId(supplierId);
        setReviews(res.data.reviews);
      } catch (err) {
        console.error("Failed to load reviews", err);
      }
    };

    fetchSupplier();
    fetchReviews();
  }, [supplierId]);

  const handleAddReview = async () => {
    if (!currentUser) return;

    try {
      const idToken = await currentUser.getIdToken();
      const reviewToSend = {
        ...newReview,
        user: currentUser.uid,
        supplier: supplierId,
      };

      await addReview(supplierId, reviewToSend, idToken);
      alert("Review added!");
      setNewReview({ rank: "", description: "" });

      const res = await getReviewsBySupplierId(supplierId);
      setReviews(res.data.reviews);
    } catch (err) {
      console.error("Failed to add review", err);
      alert("Add review failed.");
    }
  };

  const handleDeleteReview = async (reviewId) => {
    if (!currentUser) return;

    try {
      const idToken = await currentUser.getIdToken();
      await deleteReview(reviewId, idToken);
      alert("Review deleted.");
      setReviews((prev) => prev.filter((r) => r._id !== reviewId));
    } catch (err) {
      console.error("Failed to delete review", err);
      alert("Delete review failed.");
    }
  };

  const handleChange = useCallback(
    (field, value) => {
      if (!isEditMode) return;
      setSupplier((prev) => ({
        ...prev,
        [field]: value,
      }));
    },
    [isEditMode]
  );

  const handleSave = async () => {
    if (!supplier) return;
    setIsSaving(true);
    try {
      const idToken = await currentUser.getIdToken();
      await updateSupplier(supplierId, supplier, idToken);
      alert("Supplier updated successfully!");
      setIsEditMode(false);
    } catch (err) {
      console.error("Save failed", err);
      alert("Failed to save changes.");
    } finally {
      setIsSaving(false);
    }
  };

  if (!supplier) return <Typography>Loading...</Typography>;

  return (
    <ThemeProvider theme={poppinsTheme}>
      <CssBaseline />
      <Container maxWidth="md" sx={{ mt: 10, mb: 4 }}>
        <Paper elevation={6} sx={{ p: 4 }}>
          <Stack direction="row" justifyContent="space-between" alignItems="center" mb={4}>
            <Typography variant="h4" fontWeight="bold" color="#5AA3E0" fontSize={40}>
              Supplier Details
            </Typography>
            {currentUser && supplier.host === currentUser.uid && (
              <Button
                variant="outlined"
                onClick={() => setIsEditMode((prev) => !prev)}
                sx={{
                  color: "#5AA3E0",
                  borderColor: "#5AA3E0",
                  backgroundColor: "transparent",
                  boxShadow: "none",
                  "&:hover": {
                    backgroundColor: "#5AA3E0",
                    color: "#fff",
                    borderColor: "#5AA3E0",
                    boxShadow: "none",
                  },
                }}
              >
                {isEditMode ? "Cancel" : "Edit"}
              </Button>
            )}
          </Stack>

          <Box mb={4} sx={{ display: "flex", gap: 8 }}>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 3.5, textAlign: "left", flex: 1 }}>
              <Grid item xs={12}>
                <Stack direction="row" alignItems="center" gap={1}>
                  <PersonIcon sx={{ color: "#5AA3E0" }} />
                  {isEditMode ? (
                    <TextField
                      label="Name"
                      value={supplier.name}
                      onChange={(e) => handleChange("name", e.target.value)}
                      fullWidth
                    />
                  ) : (
                    <Typography sx={{ fontSize: "1.2rem", color: "#4A4A4A" }}>
                      {supplier.name}
                    </Typography>
                  )}
                </Stack>
              </Grid>

              <Grid item xs={12}>
                <Stack direction="row" alignItems="center" gap={1}>
                  <CelebrationIcon sx={{ color: "#5AA3E0" }} />
                  <Typography sx={{ fontSize: "1.2rem" }}>{supplier.supplierType}</Typography>
                </Stack>
              </Grid>

              <Grid item xs={12}>
                <Stack direction="row" alignItems="center" gap={1}>
                  <StarRateIcon sx={{ color: "#5AA3E0" }} />
                  <Typography sx={{ fontSize: "1.2rem" }}>Rank: {supplier.rank}</Typography>
                </Stack>
              </Grid>

              <Grid item xs={12}>
                <Typography
                  variant="h4"
                  fontWeight="bold"
                  color="#5AA3E0"
                  fontSize={30}
                  paddingBottom={2}
                  paddingTop={3}
                >
                  About Me
                </Typography>
                <Stack direction="row" alignItems="center" gap={1}>
                  {isEditMode ? (
                    <TextField
                      label="Description"
                      value={supplier.description}
                      onChange={(e) => handleChange("description", e.target.value)}
                      fullWidth
                      multiline
                    />
                  ) : (
                    <Typography sx={{ fontSize: "1.2rem" }}>{supplier.description}</Typography>
                  )}
                </Stack>
              </Grid>
            </Box>

            <Box flexShrink={0}>
              <img
                src={supplier.image || male}
                alt={supplier.name}
                style={{ width: 400, borderRadius: "12px" }}
                onError={(e) => (e.target.style.display = "none")}
              />
            </Box>
          </Box>

          {isEditMode && (
            <Box mt={4} textAlign="center">
              <Button
                variant="outlined"
                onClick={handleSave}
                disabled={isSaving}
                sx={{
                  color: "#5AA3E0",
                  borderColor: "#5AA3E0",
                  backgroundColor: "transparent",
                  boxShadow: "none",
                  "&:hover": {
                    backgroundColor: "#5AA3E0",
                    color: "#fff",
                    borderColor: "#5AA3E0",
                    boxShadow: "none",
                  },
                }}
              >
                {isSaving ? "Saving..." : "Save Changes"}
              </Button>
            </Box>
          )}

          <Box mt={6}>
            <Typography variant="h4" fontWeight="bold" color="#5AA3E0" fontSize={40} pb={2} pt={10}>
              Reviews
            </Typography>

            {reviews.length === 0 ? (
              <Typography padding={15} fontSize={"1.2rem"}>
                No Reviews Yet.
              </Typography>
            ) : (
              reviews.map((review) => (
                <Paper
                  key={review._id}
                  sx={{
                    p: 2,
                    mb: 2,
                    borderRadius: 2,
                    backgroundColor: "#f5f5f5",
                    boxShadow: 3,
                  }}
                >
                  <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Box>
                      <Typography variant="subtitle1" fontWeight="bold">
                        Rank: {review.rank}
                      </Typography>
                      <Typography>{review.description}</Typography>
                    </Box>
                    {currentUser && (
                      <Button
                        variant="outlined"
                        color="error"
                        size="small"
                        onClick={() => handleDeleteReview(review._id)}
                      >
                        remove
                      </Button>
                    )}
                  </Stack>
                </Paper>
              ))
            )}

            <Box mt={4} display="flex" flexDirection="column">
              <Typography
                variant="h4"
                fontWeight="bold"
                color="#5AA3E0"
                fontSize={30}
                textAlign="left"
                pb={"1rem"}
              >
                Share Your Feedback & Rate
              </Typography>
              <Typography textAlign="left" fontSize="1.2rem" pb="1rem">
                How would you rate your experience with {supplier.name}?
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={12} sm={4}>
                  <TextField
                    label="Rank"
                    value={newReview.rank}
                    onChange={(e) =>
                      setNewReview({ ...newReview, rank: e.target.value })
                    }
                    fullWidth
                  />
                </Grid>
                <Grid item xs={12} sm={8}>
                  <TextField
                    label="Description"
                    value={newReview.description}
                    onChange={(e) =>
                      setNewReview({ ...newReview, description: e.target.value })
                    }
                    fullWidth
                  />
                </Grid>
              </Grid>
              <Box mt={2} textAlign="right">
                <Button
                  variant="outlined"
                  onClick={handleAddReview}
                  disabled={!newReview.rank || !newReview.description}
                  sx={{
                    color: "#5AA3E0",
                    borderColor: "#5AA3E0",
                    backgroundColor: "transparent",
                    boxShadow: "none",
                    "&:hover": {
                      backgroundColor: "#5AA3E0",
                      color: "#fff",
                      borderColor: "#5AA3E0",
                      boxShadow: "none",
                    },
                  }}
                >
                  Share
                </Button>
              </Box>
            </Box>
          </Box>
        </Paper>
      </Container>
    </ThemeProvider>
  );
};

export default DisplaySupplierPage;
