import { useState } from "react";
import {
  Box,
  Button,
  Container,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemText,
  Stack,
  Typography,
  useMediaQuery,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import { useLocation, useNavigate } from "react-router-dom";
import MenuRoundedIcon from "@mui/icons-material/MenuRounded";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import HomeWorkOutlinedIcon from "@mui/icons-material/HomeWorkOutlined";
import HandymanOutlinedIcon from "@mui/icons-material/HandymanOutlined";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import EventAvailableOutlinedIcon from "@mui/icons-material/EventAvailableOutlined";
import AdminPanelSettingsOutlinedIcon from "@mui/icons-material/AdminPanelSettingsOutlined";
import HelpOutlineIcon from "@mui/icons-material/HelpOutline";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";
import BrandLogo from "./BrandLogo";

const NavBar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const { token, isAdmin, logout } = useAuth();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const tabs = token
    ? [
        { label: "Home", to: "/home", icon: <HomeWorkOutlinedIcon fontSize="small" /> },
        { label: "Services", to: "/services", icon: <HandymanOutlinedIcon fontSize="small" /> },
        { label: "Favorites", to: "/favorites", icon: <FavoriteBorderIcon fontSize="small" /> },
        { label: "Bookings", to: "/bookings", icon: <EventAvailableOutlinedIcon fontSize="small" /> },
        {
          label: isAdmin ? "Dashboard" : "Admin",
          to: isAdmin ? "/admin" : "/admin/login",
          icon: <AdminPanelSettingsOutlinedIcon fontSize="small" />,
        },
      ]
    : [
        { label: "Home", to: "/home", icon: <HomeWorkOutlinedIcon fontSize="small" /> },
        { label: "Services", to: "/login", icon: <HandymanOutlinedIcon fontSize="small" /> },
        { label: "How it works", to: "/home#how-it-works", icon: <EventAvailableOutlinedIcon fontSize="small" /> },
        { label: "Admin", to: "/admin/login", icon: <AdminPanelSettingsOutlinedIcon fontSize="small" /> },
      ];

  const go = (to) => {
    setDrawerOpen(false);
    if (to.includes("#")) {
      const [path, hash] = to.split("#");
      if (location.pathname !== path) {
        navigate(`${path}#${hash}`);
        setTimeout(() => document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" }), 160);
      } else {
        document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" });
      }
      return;
    }
    if (to === "/admin" && token && !isAdmin) {
      toast.error("Please logout and login with an admin account.");
      return;
    }
    navigate(to);
  };

  const isActive = (to) => {
    if (to.includes("#")) return false;
    if (to === "/login" && location.pathname === "/services") return true;
    return location.pathname === to;
  };

  return (
    <>
      <Box
        component="header"
        sx={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1400,
          backgroundColor: "#003580",
          color: "#fff",
        }}
      >
        <Container maxWidth="lg" sx={{ px: { xs: 2, md: 3 } }}>
          <Stack
            direction="row"
            alignItems="center"
            justifyContent="space-between"
            sx={{ minHeight: 56, py: 1 }}
          >
            <BrandLogo size={32} onClick={() => go("/home")} />

            {!isMobile ? (
              <Stack direction="row" spacing={1} alignItems="center">
                <IconButton sx={{ color: "#fff" }} aria-label="Help">
                  <HelpOutlineIcon />
                </IconButton>
                {token ? (
                  <>
                    <Button
                      onClick={() => go("/bookings")}
                      sx={{ color: "#fff", border: "1px solid rgba(255,255,255,0.55)", borderRadius: 1, px: 1.5 }}
                    >
                      My bookings
                    </Button>
                    <Button
                      onClick={() => {
                        logout();
                        navigate("/home");
                      }}
                      sx={{
                        color: "#003580",
                        bgcolor: "#fff",
                        borderRadius: 1,
                        px: 1.75,
                        fontWeight: 700,
                        "&:hover": { bgcolor: "#f0f0f0" },
                      }}
                    >
                      Sign out
                    </Button>
                  </>
                ) : (
                  <>
                    <Button
                      onClick={() => go("/register")}
                      sx={{ color: "#fff", border: "1px solid rgba(255,255,255,0.55)", borderRadius: 1, px: 1.5 }}
                    >
                      Register
                    </Button>
                    <Button
                      onClick={() => go("/login")}
                      sx={{
                        color: "#003580",
                        bgcolor: "#fff",
                        borderRadius: 1,
                        px: 1.75,
                        fontWeight: 700,
                        "&:hover": { bgcolor: "#f0f0f0" },
                      }}
                    >
                      Sign in
                    </Button>
                  </>
                )}
              </Stack>
            ) : (
              <IconButton sx={{ color: "#fff" }} onClick={() => setDrawerOpen(true)} aria-label="Open menu">
                <MenuRoundedIcon />
              </IconButton>
            )}
          </Stack>

          {!isMobile ? (
            <Stack direction="row" spacing={0.75} sx={{ pb: 1.25, overflowX: "auto" }}>
              {tabs.map((tab) => {
                const active = isActive(tab.to);
                return (
                  <Button
                    key={tab.label}
                    startIcon={tab.icon}
                    onClick={() => go(tab.to)}
                    sx={{
                      color: "#fff",
                      borderRadius: 999,
                      px: 1.75,
                      py: 0.85,
                      border: active ? "1px solid #fff" : "1px solid transparent",
                      bgcolor: active ? "rgba(255,255,255,0.12)" : "transparent",
                      "&:hover": { bgcolor: "rgba(255,255,255,0.14)" },
                    }}
                  >
                    {tab.label}
                  </Button>
                );
              })}
            </Stack>
          ) : null}
        </Container>
      </Box>

      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        PaperProps={{ sx: { width: 280 } }}
      >
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", p: 2 }}>
          <Typography fontWeight={800}>Menu</Typography>
          <IconButton onClick={() => setDrawerOpen(false)}>
            <CloseRoundedIcon />
          </IconButton>
        </Box>
        <List>
          {tabs.map((tab) => (
            <ListItemButton key={tab.label} onClick={() => go(tab.to)}>
              <ListItemText primary={tab.label} primaryTypographyProps={{ fontWeight: 600 }} />
            </ListItemButton>
          ))}
          {!token ? (
            <>
              <ListItemButton onClick={() => go("/register")}>
                <ListItemText primary="Register" />
              </ListItemButton>
              <ListItemButton onClick={() => go("/login")}>
                <ListItemText primary="Sign in" />
              </ListItemButton>
            </>
          ) : (
            <ListItemButton
              onClick={() => {
                logout();
                setDrawerOpen(false);
                navigate("/home");
              }}
            >
              <ListItemText primary="Sign out" primaryTypographyProps={{ color: "error.main", fontWeight: 700 }} />
            </ListItemButton>
          )}
        </List>
      </Drawer>
    </>
  );
};

export default NavBar;
