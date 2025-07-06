import React from "react";
import {
  Box,
  Typography,
  Rating,
  Tooltip,
  Button,
  Stack,
  TextField,
  Grid,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";

const ReviewsSection = ({
  reviews,
  setReviews,
  newReview,
  setNewReview,
  supplierName,
  supplierId,
  handleAddReview,
  handleDeleteReview,
}) => {
  return (
    <Box mt={6}>
      <Typography
        variant="h4"
        fontWeight="bold"
        color="#5AA3E0"
        fontSize={40}
        paddingBottom={5}
        paddingTop={10}
      >
        Reviews
      </Typography>

      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          gap: 2,
          justifyContent: "center",
          alignItems: "center",
          paddingBottom: 20,
        }}
      >
        {reviews.length === 0 ? (
          <Typography
            variant="h6"
            color="textSecondary"
            textAlign="center"
            sx={{
              fontStyle: "italic",
              opacity: 0.7,
              paddingTop: 3,
              paddingBottom: 3,
            }}
          >
            No Reviews Yet
          </Typography>
        ) : (
          reviews.map((review) => (
            <Box
              key={review._id}
              sx={{
                p: 2,
                borderRadius: 2,
                backgroundColor: "white",
                border: "1px solid",
                borderColor: "#1561C0",
                width: 300,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                position: "relative",
              }}
            >
              <Stack direction="column" alignItems="center" spacing={1}>
                <Tooltip
                  title={`Rating: ${parseFloat(review.rank).toFixed(1)}`}
                >
                  <Rating
                    sx={{ color: "#1561C0" }}
                    value={parseFloat(review.rank)}
                    precision={0.1}
                    readOnly
                  />
                </Tooltip>
                <Typography textAlign="center">{review.description}</Typography>
              </Stack>

              <Box sx={{ position: "absolute", bottom: 12, right: 12 }}>
                <Button
                  onClick={() =>
                    handleDeleteReview({ reviewId: review._id, setReviews })
                  }
                  sx={{
                    minWidth: 0,
                    padding: "6px",
                    color: "#1561C0",
                    backgroundColor: "transparent",
                    boxShadow: "none",
                    "&:hover": {
                      color: "gray",
                      backgroundColor: "transparent",
                    },
                  }}
                >
                  <DeleteIcon />
                </Button>
              </Box>
            </Box>
          ))
        )}
      </Box>

      <Box mt={4} display={"flex"} flexDirection={"column"}>
        <Typography
          variant="h4"
          fontWeight="bold"
          color="#5AA3E0"
          fontSize={30}
          textAlign="left"
          paddingBottom="1rem"
        >
          Share Your Feedback & Rate
        </Typography>
        <Typography textAlign="left" fontSize="1.2rem" paddingBottom="1rem">
          How would you rate your experience with {supplierName}?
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
              sx={{ width: "40vw" }}
            />
          </Grid>
        </Grid>
        <Box mt={2} textAlign="right">
          <Button
            variant="outlined"
            onClick={() =>
              handleAddReview({
                newReview,
                supplierId,
                setNewReview,
                setReviews,
              })
            }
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
  );
};

export default ReviewsSection;
