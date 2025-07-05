import React, { useEffect, useState } from "react";
import {
  Container,
  Typography,
  ThemeProvider,
  CssBaseline,
} from "@mui/material";
import { useParams } from "react-router-dom";
import getSupplier from "../service/getSupplier";
import getReviewsBySupplierId from "../service/getReviewsBySupplierId";
import { createTheme } from "@mui/material/styles";
import male from "../assets/male.jpg";
import {
  handleAddReview,
  handleDeleteReview,
  handleChange,
  handleSave,
} from "../components/DisplaySupplier/functions.js";

import SupplierHeader from "../components/DisplaySupplier/SupplierHeader.jsx";
import SupplierDetails from "../components/DisplaySupplier/SupplierDetails.jsx";
import SupplierDetailsEditMode from "../components/DisplaySupplier/SupplierDetailsEditMode.jsx";
import ReviewsSection from "../components/DisplaySupplier/reviewsSection.jsx";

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

  const handleCancelEdit = () => {
    setSupplier(originalSupplier);
    setIsEditMode(false);
  };

  if (!supplier) return <Typography>Loading...</Typography>;

  return (
    <ThemeProvider theme={poppinsTheme}>
      <CssBaseline />
      <Container sx={{ pt: 15, mb: 4, pb: 10 }}>
        <SupplierHeader isEditMode={isEditMode} setIsEditMode={setIsEditMode} onCancel={handleCancelEdit} />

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
