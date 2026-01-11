// styles.js
export const reviewsSectionStyles = {
  container: {
    mt: 6,
  },
  title: {
    fontWeight: "bold",
    color: "#5AA3E0",
    fontSize: 40,
    paddingBottom: 5,
    paddingTop: 10,
  },
  reviewsContainer: {
    display: "flex",
    flexWrap: "wrap",
    gap: 2,
    justifyContent: "center",
    alignItems: "center",
    paddingBottom: 20,
  },
  noReviewsText: {
    fontStyle: "italic",
    opacity: 0.7,
    paddingTop: 3,
    paddingBottom: 3,
    textAlign: "center",
  },
  reviewCard: {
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
  },
  rating: {
    color: "#1561C0",
  },
  deleteButton: {
    minWidth: 0,
    padding: "6px",
    color: "#1561C0",
    backgroundColor: "transparent",
    boxShadow: "none",
    "&:hover": {
      color: "gray",
      backgroundColor: "transparent",
    },
  },
  feedbackTitle: {
    fontWeight: "bold",
    color: "#5AA3E0",
    fontSize: 30,
    textAlign: "left",
    paddingBottom: "1rem",
  },
  feedbackDescription: {
    textAlign: "left",
    fontSize: "1.2rem",
    paddingBottom: "1rem",
  },
  textFieldDescription: {
    width: "40vw",
  },
  shareButton: {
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
  },
};
