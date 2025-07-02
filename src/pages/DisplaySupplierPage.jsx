

import React, { useEffect, useState, useCallback } from "react";
import {
    Container,
    Typography,
    Button,
    Paper,
    Box,
    Stack,
    Grid,
    TextField
} from "@mui/material";
import { useParams } from "react-router-dom";
import getSupplier from "../service/getSupplier";
import updateSupplier from "../service/updateSupplier";
import getReviewsBySupplierId from "../service/getReviewsBySupplierId";
import { addReview, deleteReview } from "../service/reviewService";


const DisplaySupplierPage = () => {
    const { supplierId } = useParams();
    const [supplier, setSupplier] = useState(null);
    const [reviews, setReviews] = useState([]);
    const [isEditMode, setIsEditMode] = useState(false);
    const [isSaving, setIsSaving] = useState(false);


    const [newReview, setNewReview] = useState({ rank: '', description: '' });


    useEffect(() => {
        const fetchSupplier = async () => {
            try {
                const res = await getSupplier(supplierId);
                console.log("supplier response:", res.data);
                setSupplier(res.data.supplier);
            } catch (err) {
                console.error("Failed to load supplier", err);
            }
        };

        const fetchReviews = async () => {
            try {
                const res = await getReviewsBySupplierId(supplierId);
                console.log("Review response:", res.data);
                setReviews(res.data.reviews);
            } catch (err) {
                console.error("Failed to load reviews", err);
            }
        };

        fetchSupplier();
        fetchReviews();
    }, [supplierId]);


const handleAddReview = async () => {
    try {
        // const user = JSON.parse(localStorage.getItem("user"));
        // if (!user || !user._id) {
        //     alert("You must be logged in to add a review.");
        //     return;
        // }

        const reviewToSend = {
            ...newReview,
            //user: user._id,
            userId: "6817b942bdec031463f32bcd",
            supplier: supplierId
        };

        await addReview(supplierId, reviewToSend);
        alert("Review added!");

        setNewReview({ rank: '', description: '' });

        const res = await getReviewsBySupplierId(supplierId);
        setReviews(res.data.reviews);
    } catch (err) {
        console.error("Failed to add review", err);
        alert("Add review failed.");
    }
};

const handleDeleteReview = async (reviewId) => {
    try {
        await deleteReview(reviewId);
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
            await updateSupplier(supplierId, supplier);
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
        <Container maxWidth="md" sx={{ mt: 10, mb: 4 }}>
            <Paper elevation={6} sx={{ p: 4 }}>
                <Stack direction="row" justifyContent="space-between" alignItems="center" mb={4}>
                    <Typography variant="h4" fontWeight="bold" color="#5AA3E0">
                        Supplier Details
                    </Typography>
                    <Button
                        variant={isEditMode ? "outlined" : "contained"}
                        color={isEditMode ? "secondary" : "primary"}
                        onClick={() => setIsEditMode((prev) => !prev)}
                    >
                        {isEditMode ? "Cancel" : "Edit"}
                    </Button>
                </Stack>

                <Box textAlign="center" mb={4}>
                    <img
                        src={supplier.image}
                        alt={supplier.name}
                        style={{ width: "200px", borderRadius: "8px" }}
                        onError={(e) => (e.target.style.display = "none")}
                    />
                </Box>

                <Grid container spacing={2}>
                    <Grid item xs={12}>
                        {isEditMode ? (
                            <TextField
                                label="Name"
                                value={supplier.name}
                                onChange={(e) => handleChange("name", e.target.value)}
                                fullWidth
                            />
                        ) : (
                            <Typography variant="h6">Name: {supplier.name}</Typography>
                        )}
                    </Grid>

                    <Grid item xs={12}>
                        <Typography variant="h6">Type: {supplier.supplierType}</Typography>
                    </Grid>

                    <Grid item xs={12}>
                        {isEditMode ? (
                            <TextField
                                label="Description"
                                value={supplier.description}
                                onChange={(e) => handleChange("description", e.target.value)}
                                fullWidth
                                multiline
                            />
                        ) : (
                            <Typography>Description: {supplier.description}</Typography>
                        )}
                    </Grid>

                    <Grid item xs={12}>
                        <Typography>Rank: {supplier.rank}</Typography>
                    </Grid>
                </Grid>

                {isEditMode && (
                    <Box mt={4} textAlign="center">
                        <Button
                            variant="contained"
                            color="primary"
                            onClick={handleSave}
                            disabled={isSaving}
                        >
                            {isSaving ? "Saving..." : "Save Changes"}
                        </Button>
                    </Box>
                )}

                <Box mt={6}>
                    <Typography variant="h5" mb={2}>
                        Reviews
                    </Typography>

                    {reviews.length === 0 ? (
                        <Typography>No reviews yet.</Typography>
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
                                    <Button
                                        variant="outlined"
                                        color="error"
                                        size="small"
                                        onClick={() => handleDeleteReview(review._id)}
                                    >
                                       remove
                                    </Button>
                                </Stack>
                            </Paper>
                        ))
                    )}

                    <Box mt={4}>
                        <Typography variant="h6" mb={1}>
                             Add a comment
                        </Typography>
                        <Grid container spacing={2}>
                            <Grid item xs={12} sm={4}>
                                <TextField
                                    label="Rank"
                                    value={newReview.rank}
                                    onChange={(e) => setNewReview({ ...newReview, rank: e.target.value })}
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
                                    multiline
                                />
                            </Grid>
                        </Grid>
                        <Box mt={2} textAlign="right">
                            <Button
                                variant="contained"
                                color="primary"
                                onClick={handleAddReview}
                                disabled={!newReview.rank || !newReview.description}
                            >
                                  Add a comment
                            </Button>
                        </Box>
                    </Box>
                </Box>

            </Paper>
        </Container>
    );
};

export default DisplaySupplierPage;

