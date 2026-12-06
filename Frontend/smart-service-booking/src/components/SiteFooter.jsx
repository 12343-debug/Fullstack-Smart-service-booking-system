import { Box, Container, Link as MuiLink, Stack, Typography } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import BrandLogo from "./BrandLogo";

const columns = [
  {
    title: "Explore",
    links: [
      { label: "Home", to: "/home" },
      { label: "How it works", to: "/home#how-it-works" },
      { label: "Browse services", to: "/services" },
      { label: "My bookings", to: "/bookings" },
    ],
  },
  {
    title: "Account",
    links: [
      { label: "Sign in", to: "/login" },
      { label: "Create account", to: "/register" },
      { label: "Admin login", to: "/admin/login" },
    ],
  },
  {
    title: "Platform",
    links: [
      { label: "Service catalog", to: "/services" },
      { label: "Booking tracking", to: "/bookings" },
      { label: "Admin dashboard", to: "/admin" },
    ],
  },
];

const SiteFooter = () => {
  const { isAuthenticated, isAdmin } = useAuth();

  const resolveLink = (to) => {
    if (to === "/services" && !isAuthenticated) return "/login";
    if (to === "/bookings" && !isAuthenticated) return "/login";
    if (to === "/admin" && !isAdmin) return "/admin/login";
    return to;
  };

  return (
    <Box
      component="footer"
      sx={{
        mt: "auto",
        width: "100%",
        bgcolor: "#00224f",
        color: "rgba(255,255,255,0.72)",
        borderTop: "1px solid rgba(255,255,255,0.08)",
      }}
    >
      <Container maxWidth={false} sx={{ maxWidth: "100%", px: { xs: 3, md: 6, lg: 8 }, py: { xs: 6, md: 7 } }}>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", md: "1.5fr 1fr 1fr 1fr" },
            gap: { xs: 4, md: 6 },
          }}
        >
          <Box>
            <BrandLogo size={34} sx={{ mb: 2 }} />
            <Typography sx={{ maxWidth: 320, fontSize: 14, lineHeight: 1.7, color: "rgba(255,255,255,0.65)" }}>
              Book home services with live availability, secure login, and clear booking tracking.
            </Typography>
          </Box>

          {columns.map((column) => (
            <Box key={column.title}>
              <Typography sx={{ mb: 2, color: "#fff", fontWeight: 700, fontSize: 14 }}>
                {column.title}
              </Typography>
              <Stack spacing={1.25}>
                {column.links.map((link) => (
                  <MuiLink
                    key={link.label}
                    component={RouterLink}
                    to={resolveLink(link.to)}
                    underline="hover"
                    sx={{ color: "rgba(255,255,255,0.65)", fontSize: 14, "&:hover": { color: "#fff" } }}
                  >
                    {link.label}
                  </MuiLink>
                ))}
              </Stack>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
};

export default SiteFooter;
