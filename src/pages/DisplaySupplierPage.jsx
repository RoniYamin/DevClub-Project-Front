import React, { useEffect, useState, useCallback, useMemo } from "react";
import { Container, ThemeProvider, CssBaseline, Box, Fade } from "@mui/material";
import { useParams } from "react-router-dom";
import male from "../assets/male.jpg";

import { useAuth } from "../context/AuthContext";
import getSupplier from "../service/getSupplier";
import getReviewsBySupplierId from "../service/getReviewsBySupplierId";

import SupplierHeader from "../components/DisplaySupplier/SupplierHeader";
import SupplierDetails from "../components/DisplaySupplier/SupplierDetails";
import SupplierDetailsEditMode from "../components/DisplaySupplier/SupplierDetailsEditMode";
import ReviewsSection from "../components/DisplaySupplier/ReviewsSection";

import {
  handleSupplierChange,
  handleCancelEdit,
  handleSaveSupplier,
  handleAddReview,
  handleDeleteReview
} from "../components/DisplaySupplier/functions.js";

import poppinsTheme from "../Style/Fonts/PoppinsTheme.jsx"


const DisplaySupplierPage = () => {
  const { supplierId } = useParams();
  const { currentUser } = useAuth();

  const [supplier, setSupplier] = useState(null);
  const [originalSupplier, setOriginalSupplier] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [isEditMode, setIsEditMode] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [newReview, setNewReview] = useState({ rank: "", description: "" });

  useEffect(() => { window.scrollTo({ top: 0, behavior: "smooth" }); }, [supplierId]);

  useEffect(() => {
    const fetchSupplier = async () => {
      try {
        const res = await getSupplier(supplierId);
        setSupplier(res.data.supplier);
        setOriginalSupplier(res.data.supplier);
      } catch (err) { console.error("Failed to load supplier", err); }
    };

    const fetchReviews = async () => {
      try {
        const res = await getReviewsBySupplierId(supplierId);
        setReviews(res.data.reviews);
      } catch (err) { console.error("Failed to load reviews", err); }
    };

    fetchSupplier();
    fetchReviews();
  }, [supplierId]);

  const isOwner = useMemo(() => currentUser && supplier && supplier.host === currentUser.uid, [currentUser, supplier]);

  const handleChange = useCallback(handleSupplierChange(isEditMode, isOwner, setSupplier), [isEditMode, isOwner]);

  if (!supplier) {
    return (
      <Container sx={{ pt: 15, mb: 4, pb: 10 }}>
        <Fade in timeout={500}><Box><h3>Loading supplier...</h3></Box></Fade>
      </Container>
    );
  }

  return (
    <ThemeProvider theme={poppinsTheme}>
      <CssBaseline />
      <Container sx={{ pt: 15, mb: 4, pb: 10 }}>
        <Fade in timeout={1000}>
          <Box>
            <SupplierHeader
              isEditMode={isEditMode}
              setIsEditMode={setIsEditMode}
              onCancel={() => handleCancelEdit(setSupplier, originalSupplier, setIsEditMode)}
              isOwner={isOwner}
            />

            <SupplierDetails
              supplier={supplier}
              isEditMode={isEditMode}
              handleChange={handleChange}
              male={male}
            />

            {isOwner && (
              <SupplierDetailsEditMode
                isEditMode={isEditMode}
                isSaving={isSaving}
                handleSave={() => handleSaveSupplier(supplier, supplierId, isOwner, currentUser, setIsSaving, setIsEditMode, setOriginalSupplier)}
              />
            )}

            <ReviewsSection
              reviews={reviews}
              setReviews={setReviews}
              newReview={newReview}
              setNewReview={setNewReview}
              supplierName={supplier.name}
              supplierId={supplierId}
              handleAddReview={() => handleAddReview(newReview, supplierId, currentUser, setNewReview, setReviews)}
              handleDeleteReview={(reviewId) => handleDeleteReview(reviewId, currentUser, setReviews)}
            />
          </Box>
        </Fade>
      </Container>
    </ThemeProvider>
  );
};

export default DisplaySupplierPage;
