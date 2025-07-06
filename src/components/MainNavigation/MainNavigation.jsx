// src/components/MainNavigation/MainNavigation.jsx

import * as React from "react";
import { useNavigate, Link } from "react-router-dom";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Menu from "@mui/material/Menu";
import MenuIcon from "@mui/icons-material/Menu";
import Container from "@mui/material/Container";
import Button from "@mui/material/Button";
import Tooltip from "@mui/material/Tooltip";
import MenuItem from "@mui/material/MenuItem";
import PersonIcon from "@mui/icons-material/Person";
import HomeIcon from "@mui/icons-material/Home";

import { useAuth } from "../../context/AuthContext.jsx";
import { logout } from "../../auth/logout.js";

const pages = [
  { label: "Events", path: "/all-events" },
  { label: "Suppliers", path: "/all-suppliers" },
];

export default function MainNavigation() {
  const [anchorElNav, setAnchorElNav] = React.useState(null);
  const [anchorElUser, setAnchorElUser] = React.useState(null);
  const navigate = useNavigate();
  const { currentUser } = useAuth();

  const handleOpenNavMenu = (event) => setAnchorElNav(event.currentTarget);
  const handleOpenUserMenu = (event) => setAnchorElUser(event.currentTarget);
  const handleCloseNavMenu = () => setAnchorElNav(null);
  const handleCloseUserMenu = () => setAnchorElUser(null);

  const handleNavigate = (path) => {
    handleCloseNavMenu();
    navigate(path);
  };

  const handleLogout = async () => {
    try {
      await logout();
      alert("התנתקת בהצלחה!");
      handleCloseUserMenu();
      navigate("/");
    } catch (err) {
      alert("שגיאה בהתנתקות: " + err.message);
    }
  };

  return (
    <AppBar
      sx={{
        backgroundColor: "#B3D8F5",
        color: "white",
        boxShadow: "none",
      }}
    >
      <Container maxWidth="xl">
        <Toolbar disableGutters>
          {/* Home Icon */}
          <Box sx={{ flexGrow: 0, marginRight: 2 }}>
            <Tooltip title="Home">
              <IconButton onClick={() => navigate("/")} sx={{ p: 0 }}>
                <HomeIcon
                  sx={{
                    color: "white",
                    fontSize: 30,
                    "&:hover": { color: "#1565c0" },
                  }}
                />
              </IconButton>
            </Tooltip>
          </Box>

          {/* Mobile Nav Menu */}
          <Box sx={{ flexGrow: 1, display: { xs: "flex", md: "none" } }}>
            <IconButton
              size="large"
              aria-label="open nav menu"
              onClick={handleOpenNavMenu}
              color="white"
            >
              <MenuIcon
                sx={{ color: "white", "&:hover": { color: "#1565c0" } }}
              />
            </IconButton>
            <Menu
              id="menu-appbar"
              anchorEl={anchorElNav}
              anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
              keepMounted
              transformOrigin={{ vertical: "top", horizontal: "left" }}
              open={Boolean(anchorElNav)}
              onClose={handleCloseNavMenu}
              sx={{ display: { xs: "block", md: "none" } }}
            >
              {pages.map((page) => (
                <MenuItem
                  key={page.label}
                  onClick={() => handleNavigate(page.path)}
                >
                  <Typography textAlign="center">{page.label}</Typography>
                </MenuItem>
              ))}
              {currentUser && (
                <MenuItem onClick={() => handleNavigate("/my-events")}>
                  <Typography textAlign="center">My Events</Typography>
                </MenuItem>
              )}
            </Menu>
          </Box>

          {/* Desktop Nav Buttons */}
          <Box sx={{ flexGrow: 1, display: { xs: "none", md: "flex" } }}>
            {pages.map((page) => (
              <Button
                key={page.label}
                onClick={() => handleNavigate(page.path)}
                sx={{
                  my: 2,
                  color: "white",
                  display: "block",
                  fontFamily: "Poppins",
                  fontWeight: "700",
                  textTransform: "none",
                  fontSize: "1.5rem",
                  margin: 1.3,
                  "&:hover": { color: "#1565c0" },
                }}
              >
                {page.label}
              </Button>
            ))}

            {currentUser && (
              <Button
                component={Link}
                to="/my-events"
                sx={{
                  my: 2,
                  color: "white",
                  display: "block",
                  fontFamily: "Poppins",
                  fontWeight: "700",
                  textTransform: "none",
                  fontSize: "1.5rem",
                  margin: 1.3,
                  "&:hover": { color: "#1565c0" },
                }}
              >
                My Events
              </Button>
            )}
          </Box>

          {/* User Menu */}
          <Box sx={{ flexGrow: 0 }}>
            <Tooltip title="User menu">
              <IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }}>
                <PersonIcon
                  sx={{ color: "white", "&:hover": { color: "#1565c0" } }}
                />
              </IconButton>
            </Tooltip>
            <Menu
              sx={{ mt: "45px" }}
              id="menu-user"
              anchorEl={anchorElUser}
              anchorOrigin={{ vertical: "top", horizontal: "right" }}
              keepMounted
              transformOrigin={{ vertical: "top", horizontal: "right" }}
              open={Boolean(anchorElUser)}
              onClose={handleCloseUserMenu}
            >
              {currentUser ? (
                <>
                  <MenuItem disabled>
                    <Typography textAlign="center">
                      {currentUser.email}
                    </Typography>
                  </MenuItem>
                  <MenuItem onClick={handleLogout}>
                    <Typography textAlign="center">Logout</Typography>
                  </MenuItem>
                </>
              ) : (
                <>
                  <MenuItem
                    onClick={() => {
                      handleCloseUserMenu();
                      navigate("/login");
                    }}
                  >
                    <Typography textAlign="center">Login</Typography>
                  </MenuItem>
                  <MenuItem
                    onClick={() => {
                      handleCloseUserMenu();
                      navigate("/register");
                    }}
                  >
                    <Typography textAlign="center">Register</Typography>
                  </MenuItem>
                </>
              )}
            </Menu>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}
