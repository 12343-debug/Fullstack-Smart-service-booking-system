import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Button,
  Card,
  CardContent,
  IconButton,
  Rating,
  Skeleton,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import toast from "react-hot-toast";

import AnimatedPage from "../components/AnimatedPage";
import PageWrapper from "../components/PageWrapper";
import BackButton from "../components/BackButton";
import PageHero from "../components/PageHero";
import { getServices } from "../services/servicesApi";
import { getFavoriteIds, removeFavorite } from "../utils/favorites";

const formatPrice = (price) =>
  Number(price) > 0
    ? `Rs. ${Number(price).toLocaleString("en-IN")}`
    : "Price on request";

const Favorites = () => {
  const navigate = useNavigate();
  const [services, setServices] = useState([]);
  const [favoriteIds, setFavoriteIds] = useState(() => getFavoriteIds());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        const data = await getServices();
        setServices(Array.isArray(data) ? data : []);
      } catch {
        toast.error("Failed to load favorite services");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const favoriteServices = services.filter((service) =>
    favoriteIds.includes(service._id),
  );

  const handleRemove = (service) => {
    const updated = removeFavorite(service._id);
    setFavoriteIds(updated);
    toast.success(`Removed ${service.title} from Favorites`);
  };

  return (
    <PageWrapper theme="earth" maxWidth="xl" containerSx={{ px: { xs: 2, md: 4 } }}>
      <AnimatedPage>
        <BackButton sx={{ position: "static", mb: 1.5, boxShadow: "none" }} />
        <PageHero
          eyebrow="Favorites"
          title="Your favorite services"
          description="Quickly revisit and book the home services you saved."
          tone="earth"
          stats={[
            { label: "Saved", value: favoriteServices.length },
            { label: "Total Services", value: services.length },
          ]}
        />

        {loading && (
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", lg: "1fr 1fr 1fr" },
              gap: 2.5,
            }}
          >
            {[1, 2, 3].map((i) => (
              <Card key={i} sx={{ borderRadius: 3, border: "1px solid #e7e7e7", boxShadow: "none", overflow: "hidden" }}>
                <Skeleton variant="rectangular" height={190} />
                <Box sx={{ p: 2 }}>
                  <Skeleton variant="text" width="60%" height={28} />
                  <Skeleton variant="text" width="40%" height={20} />
                  <Skeleton variant="rounded" height={38} sx={{ mt: 2 }} />
                </Box>
              </Card>
            ))}
          </Box>
        )}

        {!loading && favoriteServices.length === 0 && (
          <Card
            sx={{
              py: 7,
              px: 3,
              borderRadius: 3,
              border: "1px dashed #d4d4d4",
              boxShadow: "none",
              textAlign: "center",
            }}
          >
            <FavoriteBorderIcon sx={{ fontSize: 48, color: "#9aa5b1" }} />
            <Typography sx={{ mt: 1.5, fontSize: 20, fontWeight: 700, color: "#1a1a1a" }}>
              No favorite services yet
            </Typography>
            <Typography sx={{ mt: 0.5, color: "#6b6b6b", fontSize: 14.5 }}>
              Tap the heart icon on any service to save it here for quick booking.
            </Typography>
            <Button
              variant="contained"
              sx={{ mt: 2.5 }}
              onClick={() => navigate("/services")}
            >
              Browse services
            </Button>
          </Card>
        )}

        {!loading && favoriteServices.length > 0 && (
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", lg: "1fr 1fr 1fr" },
              gap: 2.5,
            }}
          >
            {favoriteServices.map((service) => (
              <Card
                key={service._id}
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  borderRadius: 3,
                  border: "1px solid #e7e7e7",
                  boxShadow: "0 1px 2px rgba(0,0,0,0.04)",
                  overflow: "hidden",
                  transition: "border-color 0.15s ease, box-shadow 0.15s ease, transform 0.15s ease",
                  "&:hover": {
                    borderColor: "#006ce4",
                    boxShadow: "0 8px 22px rgba(0, 53, 128, 0.1)",
                    transform: "translateY(-2px)",
                  },
                }}
              >
                <Box
                  sx={{
                    position: "relative",
                    height: 200,
                    background: "linear-gradient(145deg, #003580 0%, #006ce4 55%, #66a8ff 100%)",
                  }}
                >
                  {service.image ? (
                    <Box
                      component="img"
                      src={service.image}
                      alt={service.title}
                      loading="lazy"
                      decoding="async"
                      sx={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                    />
                  ) : (
                    <Box
                      sx={{
                        height: "100%",
                        display: "grid",
                        placeItems: "center",
                        color: "#fff",
                        fontSize: 48,
                      }}
                    >
                      {service.icon || "S"}
                    </Box>
                  )}

                  <Tooltip title="Remove from favorites">
                    <IconButton
                      size="small"
                      aria-label={`Remove ${service.title} from favorites`}
                      onClick={() => handleRemove(service)}
                      sx={{
                        position: "absolute",
                        top: 10,
                        right: 10,
                        bgcolor: "#fff",
                        boxShadow: "0 2px 6px rgba(0,0,0,0.16)",
                        "&:hover": { bgcolor: "#fff1f2" },
                      }}
                    >
                      <FavoriteIcon sx={{ fontSize: 19, color: "#e11d48" }} />
                    </IconButton>
                  </Tooltip>
                </Box>

                <CardContent sx={{ flex: 1, display: "flex", flexDirection: "column", p: 2.25 }}>
                  <Typography sx={{ color: "#003580", fontWeight: 800, fontSize: 18, lineHeight: 1.3 }}>
                    {service.title}
                  </Typography>

                  <Stack direction="row" spacing={0.75} alignItems="center" sx={{ mt: 0.75 }}>
                    <Rating
                      value={Number(service.rating) > 0 ? Math.min(5, Number(service.rating)) : 4.7}
                      precision={0.1}
                      readOnly
                      size="small"
                      sx={{
                        "& .MuiRating-iconFilled": { color: "#FFC107" },
                        "& .MuiRating-iconEmpty": { color: "#d9d9d9" },
                      }}
                    />
                    <Typography sx={{ fontWeight: 700, fontSize: 13, color: "#1a1a1a" }}>
                      {(Number(service.rating) > 0 ? Math.min(5, Number(service.rating)) : 4.7).toFixed(1)} / 5
                    </Typography>
                    <Typography sx={{ fontSize: 12, color: "#6b6b6b" }}>
                      ({Number(service.reviewCount) > 0 ? Number(service.reviewCount) : 48})
                    </Typography>
                  </Stack>

                  <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mt: 1, mb: 2 }}>
                    <Typography sx={{ fontWeight: 800, fontSize: 17, color: "#1a1a1a" }}>
                      {formatPrice(service.price)}
                    </Typography>
                    {service.estimatedDuration && (
                      <Stack direction="row" spacing={0.5} alignItems="center" sx={{ color: "#6b6b6b" }}>
                        <AccessTimeIcon sx={{ fontSize: 15 }} />
                        <Typography sx={{ fontSize: 13 }}>{service.estimatedDuration}</Typography>
                      </Stack>
                    )}
                  </Stack>

                  <Box sx={{ mt: "auto", display: "flex", gap: 1 }}>
                    <Button
                      fullWidth
                      variant="contained"
                      endIcon={<ArrowForwardIcon />}
                      onClick={() => navigate("/services")}
                    >
                      Book now
                    </Button>
                  </Box>
                </CardContent>
              </Card>
            ))}
          </Box>
        )}
      </AnimatedPage>
    </PageWrapper>
  );
};

export default Favorites;
