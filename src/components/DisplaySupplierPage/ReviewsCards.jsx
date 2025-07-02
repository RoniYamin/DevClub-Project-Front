import React, { useState, useEffect } from "react";
import Box from "@mui/material/Box";
import axios from "axios";
import { Reviews } from "@mui/icons-material";
import ReviewCard from "./ReviewCard.jsx";
import BasicPagination from "../AllEventsPage/Pagination.jsx";

const CARDS_PER_PAGE = 4;

const ReviewsCards = () => {
  const [page, setPage] = useState(1);
  const [reviews, setReviews] = useState([]);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    fetchReviews();
  }, [page]);

  const fetchReviews = async () => {
    try {
      const response = await axios.get(
        "http://localhost:3000/api/review/supplier/682a3f79aca3f1f66a003378",
        {
          params: {
            page,
            limit: CARDS_PER_PAGE,
          },
        }
      );

      setReviews(response.data.reviews);
      setTotalPages(response.data.pages);
    } catch (error) {
      console.error("Failed to fetch reviews:", error);
    }
  };

  return (
    <Box sx={{ textAlign: "center", py: 3 }}>
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          gap: 3,
          justifyContent: "center",
          px: { xs: 2, md: 4 },
        }}
      >
        {reviews.map((review, index) => (
          <ReviewCard key={index} {...review} />
        ))}
      </Box>
      <BasicPagination
        page={page}
        totalPages={totalPages}
        onPageChange={(event, value) => setPage(value)}
      />
    </Box>
  );
};

export default ReviewsCards;
