export const supplierDetailsStyles = {
  container: {
    display: "flex",
    gap: 8,
    mb: 4,
  },
  leftColumn: {
    display: "flex",
    flexDirection: "column",
    gap: 3.5,
    textAlign: "left",
    flex: 1,
  },
  icon: {
    color: "#5AA3E0",
  },
  text: {
    fontSize: "1.2rem",
    color: "#4A4A4A",
  },
  rating: {
    color: "#1561C0",
  },
  aboutTitle: {
    fontWeight: "bold",
    color: "#5AA3E0",
    fontSize: 30,
    paddingBottom: 2,
    paddingTop: 3,
  },
  descriptionText: {
    fontSize: "1.2rem",
  },
  spacer: {
    padding: 15,
  },
  image: {
    width: 400,
    borderRadius: "12px",
  },
  editButtonBox: {
    mt: 4,
    textAlign: "center",
  },
  editButton: {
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
