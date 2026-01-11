import * as React from "react";
import { useNavigate, useLocation } from "react-router-dom";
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
import getMySupplier from "../../service/supplier/getMySupplier.js";

const pages = [
  { label: "Events", path: "/all-events" },
  { label: "Suppliers", path: "/all-suppliers" },
];

export default function MainNavigation() {
  const [anchorElNav, setAnchorElNav] = React.useState(null);
  const [anchorElUser, setAnchorElUser] = React.useState(null);
  const [mySupplierId, setMySupplierId] = React.useState(null);

  const navigate = useNavigate();
  const location = useLocation();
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

  React.useEffect(() => {
    const fetchMySupplier = async () => {
      if (!currentUser) {
        setMySupplierId(null);
        return;
      }

      try {
        const idToken = await currentUser.getIdToken();
        const supplier = await getMySupplier(idToken);

        if (supplier && supplier._id) {
          setMySupplierId(supplier._id);
        } else {
          setMySupplierId(null);
        }
      } catch (err) {
        console.error("Failed to fetch my supplier", err);
        setMySupplierId(null);
      }
    };

    fetchMySupplier();
  }, [currentUser]);

  return (
    <AppBar
      sx={{ backgroundColor: "#B3D8F5", color: "white", boxShadow: "none" }}
    >
      <Container maxWidth="xl">
        <Toolbar disableGutters>
          <Box sx={{ flexGrow: 0, marginRight: 2 }}>
            <Tooltip title="Home">
              <IconButton onClick={() => navigate("/")} sx={{ p: 0 }}>
                <HomeIcon
                  sx={{
                    fontSize: 30,
                    color: location.pathname === "/" ? "#1565c0" : "white",
                    "&:hover": { color: "#1565c0" },
                  }}
                />
              </IconButton>
            </Tooltip>
          </Box>

          <Box sx={{ flexGrow: 1, display: { xs: "flex", md: "none" } }}>
            <IconButton
              size="large"
              aria-label="open nav menu"
              onClick={handleOpenNavMenu}
              color="inherit"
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
                  <Typography fontFamily="Poppins" textAlign="center">
                    {page.label}
                  </Typography>
                </MenuItem>
              ))}

              {currentUser && (
                <>
                  <MenuItem onClick={() => handleNavigate("/createdEvents")}>
                    <Typography fontFamily="Poppins" textAlign="center">
                      My Events
                    </Typography>
                  </MenuItem>
                  <MenuItem onClick={() => handleNavigate("/joinedEvents")}>
                    <Typography fontFamily="Poppins" textAlign="center">
                      Joined Events
                    </Typography>
                  </MenuItem>

                  {mySupplierId && (
                    <MenuItem
                      onClick={() =>
                        handleNavigate(`/supplier/${mySupplierId}`)
                      }
                    >
                      <Typography fontFamily="Poppins" textAlign="center">
                        Manage Supplier
                      </Typography>
                    </MenuItem>
                  )}
                </>
              )}
            </Menu>
          </Box>

          <Box sx={{ flexGrow: 1, display: { xs: "none", md: "flex" } }}>
            {pages.map((page) => {
              const isActive = location.pathname === page.path;
              return (
                <Button
                  key={page.label}
                  onClick={() => handleNavigate(page.path)}
                  sx={{
                    my: 2,
                    fontFamily: "Poppins",
                    fontWeight: 700,
                    textTransform: "none",
                    fontSize: "1.5rem",
                    margin: 1.3,
                    color: isActive ? "#1565c0" : "white",
                    borderRadius: 0,
                    "&:hover": { color: "#1565c0" },
                  }}
                >
                  {page.label}
                </Button>
              );
            })}

            {currentUser && (
              <>
                <Button
                  onClick={() => navigate("/createdEvents")}
                  sx={{
                    my: 2,
                    fontFamily: "Poppins",
                    fontWeight: 700,
                    textTransform: "none",
                    fontSize: "1.5rem",
                    margin: 1.3,
                    color:
                      location.pathname === "/createdEvents"
                        ? "#1565c0"
                        : "white",
                    borderRadius: 0,
                    "&:hover": { color: "#1565c0" },
                  }}
                >
                  My Events
                </Button>

                <Button
                  onClick={() => navigate("/joinedEvents")}
                  sx={{
                    my: 2,
                    fontFamily: "Poppins",
                    fontWeight: 700,
                    textTransform: "none",
                    fontSize: "1.5rem",
                    margin: 1.3,
                    color:
                      location.pathname === "/joinedEvents"
                        ? "#1565c0"
                        : "white",
                    borderRadius: 0,
                    "&:hover": { color: "#1565c0" },
                  }}
                >
                  Joined Events
                </Button>

                {mySupplierId && (
                  <Button
                    onClick={() => navigate(`/supplier/${mySupplierId}`)}
                    sx={{
                      my: 2,
                      fontFamily: "Poppins",
                      fontWeight: 700,
                      textTransform: "none",
                      fontSize: "1.5rem",
                      margin: 1.3,
                      color:
                        location.pathname === `/supplier/${mySupplierId}`
                          ? "#1565c0"
                          : "white",
                      borderRadius: 0,
                      "&:hover": { color: "#1565c0" },
                    }}
                  >
                    Manage Supplier
                  </Button>
                )}
              </>
            )}
          </Box>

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
                    <Typography fontFamily="Poppins" textAlign="center">
                      {currentUser.email}
                    </Typography>
                  </MenuItem>
                  <MenuItem onClick={handleLogout}>
                    <Typography fontFamily="Poppins" textAlign="center">
                      Logout
                    </Typography>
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
                    <Typography fontFamily="Poppins" textAlign="center">
                      Login
                    </Typography>
                  </MenuItem>
                  <MenuItem
                    onClick={() => {
                      handleCloseUserMenu();
                      navigate("/register");
                    }}
                  >
                    <Typography fontFamily="Poppins" textAlign="center">
                      Register
                    </Typography>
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
