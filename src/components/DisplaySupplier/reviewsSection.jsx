import { Box, Typography, Rating, Tooltip, Button, Stack, TextField, Grid } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import { reviewsSectionStyles as styles } from "../../Style/displaySupplier/reviewsSectionStyles.js";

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
    <Box sx={styles.container}>
      <Typography variant="h4" sx={styles.title}>
        Reviews
      </Typography>

      <Box sx={styles.reviewsContainer}>
        {reviews.length === 0 ? (
          <Typography variant="h6" color="textSecondary" sx={styles.noReviewsText}>
            No Reviews Yet
          </Typography>
        ) : (
          reviews.map((review) => (
            <Box key={review._id} sx={styles.reviewCard}>
              <Stack direction="column" alignItems="center" spacing={1}>
                <Tooltip title={`Rating: ${parseFloat(review.rank).toFixed(1)}`}>
                  <Rating sx={styles.rating} value={parseFloat(review.rank)} precision={0.1} readOnly />
                </Tooltip>
                <Typography textAlign="center">{review.description}</Typography>
              </Stack>

              <Box sx={{ position: "absolute", bottom: 12, right: 12 }}>
                <Button
                  onClick={() => handleDeleteReview({ reviewId: review._id, setReviews })}
                  sx={styles.deleteButton}
                >
                  <DeleteIcon />
                </Button>
              </Box>
            </Box>
          ))
        )}
      </Box>

      <Box mt={4} display={"flex"} flexDirection={"column"}>
        <Typography variant="h4" sx={styles.feedbackTitle}>
          Share Your Feedback & Rate
        </Typography>
        <Typography sx={styles.feedbackDescription}>
          How would you rate your experience with {supplierName}?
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
              onChange={(e) => setNewReview({ ...newReview, description: e.target.value })}
              sx={styles.textFieldDescription}
            />
          </Grid>
        </Grid>

        <Box mt={2} textAlign="right">
          <Button
            variant="outlined"
            onClick={() => handleAddReview({ newReview, supplierId, setNewReview, setReviews })}
            disabled={!newReview.rank || !newReview.description}
            sx={styles.shareButton}
          >
            Share
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default ReviewsSection;
