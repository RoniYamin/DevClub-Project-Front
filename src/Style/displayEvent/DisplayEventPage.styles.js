
export const containerStyles = {
  pt: 14.5,
  pb: 4,
  mb: 4,
};

export const imageStyles = {
  width: "100%",
  borderRadius: 3,
};

export const joinButtonStyles = {
  fontFamily: "Poppins",
  textTransform: "none",
  color: "#1565c0",
  boxShadow: "none",
  background: "none",
  fontSize: "1.2rem",
  transition: "color 0.2s ease",
  "&:hover": {
    color: "#4d94e0",
    background: "none",
    boxShadow: "none",
  },
};

export const emptyBoxStyles = {
  padding: 10,
};

export const eventBoxStyles = {
  display: "flex",
  flexDirection: { xs: "column", md: "row" },
  gap: 4,
};

export const descriptionBoxStyles = {
  pt: 15,
};

export const loaderBoxStyles = {
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  minHeight: "60vh",
};
