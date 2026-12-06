import { useEffect, useState } from "react";
import {
  Box,
  Button,
  CircularProgress,
  Container,
  Stack,
  Typography,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import HowToRegIcon from "@mui/icons-material/HowToReg";
import HandymanIcon from "@mui/icons-material/Handyman";
import TimelineIcon from "@mui/icons-material/Timeline";
import { useNavigate } from "react-router-dom";
import AnimatedPage from "../components/AnimatedPage";
import { getServices } from "../services/servicesApi";
import { useAuth } from "../context/AuthContext";

const steps = [
  {
    id: "1",
    title: "Create your account",
    description: "Register once to book services and manage every visit.",
    icon: <HowToRegIcon />,
  },
  {
    id: "2",
    title: "Search and book",
    description: "Choose a service, date, and slot with live availability.",
    icon: <HandymanIcon />,
  },
  {
    id: "3",
    title: "Track your booking",
    description: "Follow status updates from pending to completed.",
    icon: <TimelineIcon />,
  },
];

const formatPrice = (price) =>
  Number.isFinite(Number(price))
    ? `Rs. ${Number(price).toLocaleString("en-IN")}`
    : "Price on request";

const Home = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [services, setServices] = useState([]);
  const [loadingServices, setLoadingServices] = useState(true);

  useEffect(() => {
    if (window.location.hash === "#how-it-works") {
      const timer = setTimeout(() => {
        document.getElementById("how-it-works")?.scrollIntoView({ behavior: "smooth" });
      }, 200);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, []);

  useEffect(() => {
    let active = true;
    const loadServices = async () => {
      setLoadingServices(true);
      try {
        const data = await getServices();
        if (active) setServices(Array.isArray(data) ? data.slice(0, 5) : []);
      } catch {
        if (active) setServices([]);
      } finally {
        if (active) setLoadingServices(false);
      }
    };
    loadServices();
    return () => {
      active = false;
    };
  }, []);

  return (
    <Box sx={{ bgcolor: "#f5f5f5", minHeight: "100vh" }}>
      <AnimatedPage>
        <Box
          sx={{
            bgcolor: "#003580",
            color: "#fff",
            pt: { xs: 14, md: 16 },
            pb: { xs: 7, md: 9 },
          }}
        >
          <Container maxWidth="lg">
            <Typography sx={{ fontSize: { xs: 32, md: 44 }, fontWeight: 700, lineHeight: 1.15, maxWidth: 760 }}>
              Find home services. Book in minutes.
            </Typography>
            <Typography sx={{ mt: 1.5, mb: 3, color: "rgba(255,255,255,0.84)", fontSize: 16, maxWidth: 620 }}>
              Search available professionals, pick a slot, and manage every booking from one place.
            </Typography>

            <Box
              sx={{
                display: "flex",
                flexDirection: { xs: "column", sm: "row" },
                gap: 1,
                p: 1,
                borderRadius: 1.5,
                bgcolor: "#febb02",
                maxWidth: 760,
              }}
            >
              <Button
                fullWidth
                startIcon={<SearchIcon />}
                onClick={() => navigate(isAuthenticated ? "/services" : "/login")}
                sx={{
                  bgcolor: "#006ce4",
                  color: "#fff",
                  fontWeight: 700,
                  borderRadius: 1,
                  py: 1.3,
                  "&:hover": { bgcolor: "#0057b8" },
                }}
              >
                Search services
              </Button>
              <Button
                fullWidth
                onClick={() => navigate(isAuthenticated ? "/bookings" : "/register")}
                sx={{
                  bgcolor: "#fff",
                  color: "#003580",
                  fontWeight: 700,
                  borderRadius: 1,
                  py: 1.3,
                  "&:hover": { bgcolor: "#f0f0f0" },
                }}
              >
                {isAuthenticated ? "My bookings" : "Register"}
              </Button>
            </Box>
          </Container>
        </Box>

        <Container maxWidth="lg" sx={{ py: { xs: 4, md: 5 } }}>
          <Typography sx={{ fontWeight: 700, fontSize: 22, mb: 2 }}>
            Popular services
          </Typography>

          {loadingServices ? (
            <Box sx={{ py: 6, display: "grid", placeItems: "center" }}>
              <CircularProgress />
            </Box>
          ) : services.length === 0 ? (
            <Box sx={{ p: 3, bgcolor: "#fff", border: "1px solid #e7e7e7", borderRadius: 1 }}>
              <Typography color="#595959">No services available yet.</Typography>
            </Box>
          ) : (
            <Stack spacing={1.25}>
              {services.map((service) => (
                <Box
                  key={service._id || service.title}
                  sx={{
                    display: "grid",
                    gridTemplateColumns: { xs: "1fr", sm: "1fr auto" },
                    gap: 1.5,
                    alignItems: "center",
                    p: 1.5,
                    bgcolor: "#fff",
                    border: "1px solid #e7e7e7",
                    borderRadius: 1,
                  }}
                >
                  <Box>
                    <Typography sx={{ color: "#006ce4", fontWeight: 700, fontSize: 18 }}>
                      {service.icon ? `${service.icon} ` : ""}
                      {service.title}
                    </Typography>
                    <Typography sx={{ color: "#595959", fontSize: 13, mt: 0.5 }}>
                      {formatPrice(service.price)}
                      {service.estimatedDuration ? ` · ${service.estimatedDuration}` : ""}
                    </Typography>
                  </Box>
                  <Button
                    variant="contained"
                    onClick={() => navigate(isAuthenticated ? "/services" : "/login")}
                    sx={{ bgcolor: "#006ce4", borderRadius: 1, fontWeight: 700, minWidth: 120 }}
                  >
                    {isAuthenticated ? "Book now" : "Sign in"}
                  </Button>
                </Box>
              ))}
            </Stack>
          )}

          <Box id="how-it-works" sx={{ mt: 6, scrollMarginTop: 120 }}>
            <Typography sx={{ fontWeight: 700, fontSize: 22, mb: 2 }}>How it works</Typography>
            <Stack spacing={1.25}>
              {steps.map((step) => (
                <Box
                  key={step.id}
                  sx={{
                    display: "flex",
                    gap: 2,
                    p: 2,
                    bgcolor: "#fff",
                    border: "1px solid #e7e7e7",
                    borderRadius: 1,
                  }}
                >
                  <Box
                    sx={{
                      width: 44,
                      height: 44,
                      borderRadius: 1,
                      bgcolor: "#003580",
                      color: "#fff",
                      display: "grid",
                      placeItems: "center",
                      flexShrink: 0,
                    }}
                  >
                    {step.icon}
                  </Box>
                  <Box>
                    <Typography sx={{ fontWeight: 700, color: "#1a1a1a" }}>
                      Step {step.id}: {step.title}
                    </Typography>
                    <Typography sx={{ color: "#595959", fontSize: 14, mt: 0.5 }}>
                      {step.description}
                    </Typography>
                  </Box>
                </Box>
              ))}
            </Stack>
          </Box>
        </Container>
      </AnimatedPage>
    </Box>
  );
};

export default Home;
