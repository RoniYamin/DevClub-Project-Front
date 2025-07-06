import React, { useEffect, useState, useCallback } from "react";
import {
  Container,
  Typography,
  ThemeProvider,
  CssBaseline,
  Box,
  Paper,
  Button,
  Stack,
  TextField,
  Grid,
} from "@mui/material";
import { useParams } from "react-router-dom";
import { createTheme } from "@mui/material/styles";
import male from "../assets/male.jpg";
import getSupplier from "../service/getSupplier";
import getReviewsBySupplierId from "../service/getReviewsBySupplierId";
import updateSupplier from "../service/updateSupplier";
import { addReview, deleteReview } from "../service/reviewService";
import { useAuth } from "../context/AuthContext";

// If these components exist, great. If not, fall back to internal layout
import SupplierHeader from "../components/DisplaySupplier/SupplierHeader";
import SupplierDetails from "../components/DisplaySupplier/SupplierDetails";
import SupplierDetailsEditMode from "../components/DisplaySupplier/SupplierDetailsEditMode";
import ReviewsSection from "../components/DisplaySupplier/ReviewsSection";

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
  const [originalSupplier, setOriginalSupplier] = useState(null);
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
        setOriginalSupplier(res.data.supplier);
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

  const handleCancelEdit = () => {
    setSupplier(originalSupplier);
    setIsEditMode(false);
  };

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

  if (!supplier) return <Typography>Loading...</Typography>;

  return (
    <ThemeProvider theme={poppinsTheme}>
      <CssBaseline />
      <Container sx={{ pt: 15, mb: 4, pb: 10 }}>
        <SupplierHeader
          isEditMode={isEditMode}
          setIsEditMode={setIsEditMode}
          onCancel={handleCancelEdit}
        />

        <SupplierDetails
          supplier={supplier}
          setSupplier={setSupplier}
          isEditMode={isEditMode}
          handleChange={handleChange}
          male={male}
        />

        <SupplierDetailsEditMode
          isEditMode={isEditMode}
          isSaving={isSaving}
          supplierId={supplierId}
          supplier={supplier}
          setIsSaving={setIsSaving}
          setIsEditMode={setIsEditMode}
          handleSave={handleSave}
        />

        <ReviewsSection
          reviews={reviews}
          setReviews={setReviews}
          newReview={newReview}
          setNewReview={setNewReview}
          supplierName={supplier.name}
          supplierId={supplierId}
          handleAddReview={handleAddReview}
          handleDeleteReview={handleDeleteReview}
        />
      </Container>
    </ThemeProvider>
  );
};

export default DisplaySupplierPage;
