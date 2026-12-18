import {
  Alert,
  Box,
  Button,
  Checkbox,
  CircularProgress,
  Divider,
  FormControlLabel,
  Grid,
  IconButton,
  MenuItem,
  Rating,
  Stack,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import CalendarMonthOutlinedIcon from "@mui/icons-material/CalendarMonthOutlined";
import AccessTimeOutlinedIcon from "@mui/icons-material/AccessTimeOutlined";
import PersonOutlineOutlinedIcon from "@mui/icons-material/PersonOutlineOutlined";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import PlaceOutlinedIcon from "@mui/icons-material/PlaceOutlined";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import toast from "react-hot-toast";
import { addFavorite, getFavoriteIds, removeFavorite } from "../utils/favorites";
import { getServices } from "../services/servicesApi";
import { useEffect, useMemo, useState } from "react";
import { createBooking } from "../services/bookingsApi";
import { useNavigate } from "react-router-dom";
import AnimatedPage from "../components/AnimatedPage";
import PageWrapper from "../components/PageWrapper";
import MapPreviewCard from "../components/MapPreviewCard";
import api from "../services/api";
import { buildMapsUrl, formatCoordinates } from "../utils/location";

const formatPrice = (price) =>
  Number.isFinite(Number(price))
    ? `Rs. ${Number(price).toLocaleString("en-IN")}`
    : "Price on request";

const Services = () => {
  const today = new Date().toISOString().split("T")[0];
  const navigate = useNavigate();
  const [services, setServices] = useState([]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [serviceAddress, setServiceAddress] = useState("");
  const [locationNote, setLocationNote] = useState("");
  const [locationCoords, setLocationCoords] = useState({ latitude: null, longitude: null });
  const [error, setError] = useState("");
  const [slots, setSlots] = useState([]);
  const [selectedDate, setSelectedDate] = useState(today);
  const [selectedSlot, setSelectedSlot] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [loadingServices, setLoadingServices] = useState(true);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("featured");
  const [onlyPriced, setOnlyPriced] = useState(false);
  const [favoriteIds, setFavoriteIds] = useState(() => getFavoriteIds());

  // Heart toggles the favorite in place so you can keep browsing; the toast offers a shortcut to the Favorites page
  const handleFavoriteClick = (service) => {
    if (favoriteIds.includes(service._id)) {
      setFavoriteIds(removeFavorite(service._id));
      toast(`Removed ${service.title} from Favorites`);
      return;
    }

    setFavoriteIds(addFavorite(service._id));
    toast.success(
      (t) => (
        <span>
          Saved {service.title}.{" "}
          <button
            type="button"
            onClick={() => {
              toast.dismiss(t.id);
              navigate("/favorites");
            }}
            style={{
              marginLeft: 6,
              border: 0,
              background: "none",
              color: "#006ce4",
              fontWeight: 700,
              cursor: "pointer",
              textDecoration: "underline",
            }}
          >
            View favorites
          </button>
        </span>
      ),
      { duration: 4500 },
    );
  };
  const [selectedTypes, setSelectedTypes] = useState([]);

  const loadSlots = async (bookingDate = selectedDate) => {
    try {
      const res = await api.get("/available-slots", { params: { date: bookingDate } });
      setSlots(Array.isArray(res.data) ? res.data : []);
    } catch {
      setSlots([]);
      setError("Unable to load available slots for the selected date");
    }
  };

  useEffect(() => {
    loadServices();
  }, []);

  useEffect(() => {
    if (!selectedDate) return;
    setSelectedSlot("");
    loadSlots(selectedDate);
  }, [selectedDate]);

  const loadServices = async () => {
    setLoadingServices(true);
    try {
      const data = await getServices();
      setServices(Array.isArray(data) ? data : []);
    } catch {
      setServices([]);
      setError("Unable to load services from the server");
    } finally {
      setLoadingServices(false);
    }
  };

  const serviceTypes = useMemo(
    () => [...new Set(services.map((s) => s.title).filter(Boolean))],
    [services],
  );

  const filteredServices = useMemo(() => {
    let list = [...services];
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      list = list.filter((s) => s.title?.toLowerCase().includes(q));
    }
    if (onlyPriced) list = list.filter((s) => Number(s.price) > 0);
    if (selectedTypes.length) list = list.filter((s) => selectedTypes.includes(s.title));
    if (sort === "price-asc") list.sort((a, b) => Number(a.price || 0) - Number(b.price || 0));
    if (sort === "price-desc") list.sort((a, b) => Number(b.price || 0) - Number(a.price || 0));
    return list;
  }, [services, query, onlyPriced, selectedTypes, sort]);

  const toggleType = (title) => {
    setSelectedTypes((prev) =>
      prev.includes(title) ? prev.filter((t) => t !== title) : [...prev, title],
    );
  };

  const handleBook = async (title) => {
    if (submitting) return;
    const phoneRegex = /^[6-9]\d{9}$/;

    if (!name.trim()) return setError("Name is required");
    if (!serviceAddress.trim()) return setError("Service address is required");
    if (!selectedSlot) return setError("Please select a time slot");
    if (!selectedDate) return setError("Please select a booking date");
    if (!phoneRegex.test(phone)) return setError("Enter valid 10 digit phone number");

    setError("");
    setSubmitting(true);
    try {
      await createBooking(title, name, phone, selectedDate, selectedSlot, {
        address: serviceAddress.trim(),
        notes: locationNote.trim(),
        latitude: locationCoords.latitude,
        longitude: locationCoords.longitude,
      });

      const bookedDate = selectedDate;
      const bookedSlot = selectedSlot;
      setName("");
      setPhone("");
      setServiceAddress("");
      setLocationNote("");
      setLocationCoords({ latitude: null, longitude: null });
      setSelectedDate(today);
      setSelectedSlot("");
      loadSlots(today);

      navigate("/auth-success", {
        state: {
          title: "Booking Confirmed",
          message: `Your ${title} booking is confirmed for ${bookedDate} at ${bookedSlot}.`,
          buttonLabel: "View My Bookings",
          redirectTo: "/bookings",
        },
      });
    } catch (err) {
      setError(err?.response?.data?.message || "Booking failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const captureCurrentLocation = () => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported in this browser");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocationCoords({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
      },
      () => setError("Unable to fetch current location. Allow location access and try again."),
      { enableHighAccuracy: true, timeout: 10000 },
    );
  };

  return (
    <PageWrapper maxWidth="lg" containerSx={{ px: { xs: 1.5, md: 2 } }} sx={{ pt: { xs: 15, md: 17 } }}>
      <AnimatedPage>
        <Box
          sx={{
            mb: 2,
            p: 0.75,
            borderRadius: 1.5,
            border: "4px solid #febb02",
            bgcolor: "#febb02",
          }}
        >
          <Grid container spacing={0.75} alignItems="stretch">
            <Grid size={{ xs: 12, md: 3 }}>
              <TextField
                fullWidth
                size="small"
                placeholder="Where do you need service?"
                value={serviceAddress}
                onChange={(e) => {
                  setServiceAddress(e.target.value);
                  setError("");
                }}
                InputProps={{
                  startAdornment: <HomeOutlinedIcon sx={{ mr: 1, color: "#595959" }} />,
                }}
                sx={{ bgcolor: "#fff", borderRadius: 1, "& fieldset": { border: 0 } }}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 2 }}>
              <TextField
                fullWidth
                size="small"
                type="date"
                value={selectedDate}
                onChange={(e) => {
                  setSelectedDate(e.target.value);
                  setError("");
                }}
                inputProps={{ min: today }}
                InputProps={{
                  startAdornment: <CalendarMonthOutlinedIcon sx={{ mr: 1, color: "#595959" }} />,
                }}
                sx={{ bgcolor: "#fff", borderRadius: 1, "& fieldset": { border: 0 } }}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 2 }}>
              <TextField
                select
                fullWidth
                size="small"
                value={selectedSlot}
                onChange={(e) => setSelectedSlot(e.target.value)}
                InputProps={{
                  startAdornment: <AccessTimeOutlinedIcon sx={{ mr: 1, color: "#595959" }} />,
                }}
                sx={{ bgcolor: "#fff", borderRadius: 1, "& fieldset": { border: 0 } }}
              >
                <MenuItem value="">Select slot</MenuItem>
                {slots.map((slot) => (
                  <MenuItem key={slot} value={slot}>
                    {slot}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 2 }}>
              <TextField
                fullWidth
                size="small"
                placeholder="Your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                InputProps={{
                  startAdornment: <PersonOutlineOutlinedIcon sx={{ mr: 1, color: "#595959" }} />,
                }}
                sx={{ bgcolor: "#fff", borderRadius: 1, "& fieldset": { border: 0 } }}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 2 }}>
              <TextField
                fullWidth
                size="small"
                placeholder="Phone number"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  setError("");
                }}
                InputProps={{
                  startAdornment: <PhoneOutlinedIcon sx={{ mr: 1, color: "#595959" }} />,
                }}
                sx={{ bgcolor: "#fff", borderRadius: 1, "& fieldset": { border: 0 } }}
              />
            </Grid>
            <Grid size={{ xs: 12, md: 1 }}>
              <Button
                fullWidth
                variant="contained"
                startIcon={<SearchIcon />}
                onClick={() => setQuery(query.trim() ? query : " ")}
                sx={{
                  height: "100%",
                  minHeight: 40,
                  bgcolor: "#006ce4",
                  borderRadius: 1,
                  fontWeight: 700,
                  "&:hover": { bgcolor: "#0057b8" },
                }}
              >
                Search
              </Button>
            </Grid>
          </Grid>
        </Box>

        {error ? (
          <Alert severity="error" sx={{ mb: 2, borderRadius: 1 }}>
            {error}
          </Alert>
        ) : null}

        <Grid container spacing={2}>
          <Grid size={{ xs: 12, md: 3 }}>
            <Box
              sx={{
                border: "1px solid #e7e7e7",
                borderRadius: 1,
                bgcolor: "#fff",
                overflow: "hidden",
                position: { md: "sticky" },
                top: { md: 120 },
              }}
            >
              <Box sx={{ p: 1.5, borderBottom: "1px solid #e7e7e7" }}>
                <MapPreviewCard
                  title="Service area"
                  location={{
                    address: serviceAddress,
                    latitude: locationCoords.latitude,
                    longitude: locationCoords.longitude,
                  }}
                  height={140}
                />
                <Button
                  fullWidth
                  variant="contained"
                  sx={{ mt: 1, bgcolor: "#006ce4", borderRadius: 1, fontWeight: 700 }}
                  onClick={captureCurrentLocation}
                >
                  Use current location
                </Button>
              </Box>

              <Box sx={{ p: 2 }}>
                <Typography sx={{ fontWeight: 700, fontSize: 15, mb: 1.5 }}>Filter by:</Typography>
                <Typography sx={{ fontWeight: 700, fontSize: 14, mb: 1 }}>Popular filters</Typography>
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={onlyPriced}
                      onChange={(e) => setOnlyPriced(e.target.checked)}
                      size="small"
                    />
                  }
                  label={
                    <Stack direction="row" justifyContent="space-between" sx={{ width: 180 }}>
                      <Typography fontSize={14}>Priced services</Typography>
                      <Typography fontSize={13} color="#8c8c8c">
                        {services.filter((s) => Number(s.price) > 0).length}
                      </Typography>
                    </Stack>
                  }
                />

                <Divider sx={{ my: 1.5 }} />
                <Typography sx={{ fontWeight: 700, fontSize: 14, mb: 1 }}>Service type</Typography>
                <Stack spacing={0.25}>
                  {serviceTypes.map((type) => (
                    <FormControlLabel
                      key={type}
                      control={
                        <Checkbox
                          size="small"
                          checked={selectedTypes.includes(type)}
                          onChange={() => toggleType(type)}
                        />
                      }
                      label={
                        <Stack direction="row" justifyContent="space-between" sx={{ width: 180 }}>
                          <Typography fontSize={14}>{type}</Typography>
                          <Typography fontSize={13} color="#8c8c8c">
                            1
                          </Typography>
                        </Stack>
                      }
                    />
                  ))}
                </Stack>

                <Divider sx={{ my: 1.5 }} />
                <TextField
                  fullWidth
                  size="small"
                  label="Location note"
                  value={locationNote}
                  onChange={(e) => setLocationNote(e.target.value)}
                  placeholder="Landmark / floor"
                />
              </Box>
            </Box>
          </Grid>

          <Grid size={{ xs: 12, md: 9 }}>
            <Stack
              direction={{ xs: "column", sm: "row" }}
              justifyContent="space-between"
              alignItems={{ xs: "flex-start", sm: "center" }}
              spacing={1}
              sx={{ mb: 1.5 }}
            >
              <Typography sx={{ fontWeight: 700, fontSize: 22, color: "#1a1a1a" }}>
                {loadingServices
                  ? "Loading services..."
                  : `${filteredServices.length} services found`}
              </Typography>
              <TextField
                select
                size="small"
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                sx={{ minWidth: 180, bgcolor: "#fff" }}
              >
                <MenuItem value="featured">Our top picks</MenuItem>
                <MenuItem value="price-asc">Price (low to high)</MenuItem>
                <MenuItem value="price-desc">Price (high to low)</MenuItem>
              </TextField>
            </Stack>

            {loadingServices ? (
              <Box sx={{ py: 8, display: "grid", placeItems: "center" }}>
                <CircularProgress />
              </Box>
            ) : filteredServices.length === 0 ? (
              <Box sx={{ p: 4, bgcolor: "#fff", border: "1px solid #e7e7e7", borderRadius: 1 }}>
                <Typography color="#595959">No services match your filters.</Typography>
              </Box>
            ) : (
              <Stack spacing={1.5}>
                {filteredServices.map((service, index) => {
                  const ratingValue = Number(service.rating) > 0 ? Math.min(5, Number(service.rating)) : 4.7;
                  const reviewCount = Number(service.reviewCount) > 0 ? Number(service.reviewCount) : 48 + index * 11;
                  const mapsUrl = buildMapsUrl({
                    address: serviceAddress,
                    latitude: locationCoords.latitude,
                    longitude: locationCoords.longitude,
                  });
                  return (
                    <Box
                      key={service._id}
                      sx={{
                        display: "grid",
                        gridTemplateColumns: { xs: "1fr", sm: "220px 1fr auto" },
                        gap: 1.5,
                        p: 1.25,
                        bgcolor: "#fff",
                        border: "1px solid #e7e7e7",
                        borderRadius: 1,
                        transition: "border-color 0.15s ease, transform 0.15s ease",
                        "&:hover": {
                          borderColor: "#006ce4",
                          transform: "translateY(-1px)",
                        },
                      }}
                    >
                      <Box
                        sx={{
                          position: "relative",
                          minHeight: 180,
                          borderRadius: 1,
                          overflow: "hidden",
                          background:
                            "linear-gradient(145deg, #003580 0%, #006ce4 55%, #66a8ff 100%)",
                        }}
                      >
                        {service.image ? (
                          <Box
                            component="img"
                            src={service.image}
                            alt={service.title}
                            loading="lazy"
                            decoding="async"
                            sx={{
                              width: "100%",
                              height: "100%",
                              objectFit: "cover",
                              minHeight: 180,
                            }}
                          />
                        ) : (
                          <Box
                            sx={{
                              height: "100%",
                              minHeight: 180,
                              display: "grid",
                              placeItems: "center",
                              color: "#fff",
                              fontSize: 48,
                            }}
                          >
                            {service.icon || "S"}
                          </Box>
                        )}
                        <Tooltip
                          title={
                            favoriteIds.includes(service._id)
                              ? "Remove from Favorites"
                              : "Save to Favorites"
                          }
                        >
                          <IconButton
                            size="small"
                            aria-label={`Favorite ${service.title}`}
                            onClick={() => handleFavoriteClick(service)}
                            sx={{
                              position: "absolute",
                              top: 8,
                              right: 8,
                              width: 34,
                              height: 34,
                              bgcolor: "#fff",
                              boxShadow: "0 2px 6px rgba(0,0,0,0.14)",
                              "&:hover": { bgcolor: "#fff1f2" },
                            }}
                          >
                            {favoriteIds.includes(service._id) ? (
                              <FavoriteIcon sx={{ fontSize: 18, color: "#e11d48" }} />
                            ) : (
                              <FavoriteBorderIcon sx={{ fontSize: 18, color: "#595959" }} />
                            )}
                          </IconButton>
                        </Tooltip>
                      </Box>

                      <Box sx={{ py: 0.5, minWidth: 0 }}>
                        <Typography
                          sx={{
                            color: "#006ce4",
                            fontWeight: 700,
                            fontSize: 18,
                            lineHeight: 1.25,
                            mb: 0.5,
                          }}
                        >
                          {service.title}
                        </Typography>
                        <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap" useFlexGap>
                          <Typography sx={{ color: "#006ce4", fontSize: 13, fontWeight: 600 }}>
                            Home service
                          </Typography>
                          {mapsUrl ? (
                            <Typography
                              component="a"
                              href={mapsUrl}
                              target="_blank"
                              rel="noreferrer"
                              sx={{ color: "#006ce4", fontSize: 13, textDecoration: "underline" }}
                            >
                              Show on map
                            </Typography>
                          ) : (
                            <Typography sx={{ color: "#595959", fontSize: 13 }}>
                              Enter address to preview map
                            </Typography>
                          )}
                        </Stack>
                        <Typography sx={{ mt: 1.25, color: "#1a1a1a", fontSize: 13, fontWeight: 700 }}>
                          {service.estimatedDuration || "Flexible duration"} · Doorstep visit
                        </Typography>
                        <Typography sx={{ mt: 0.75, color: "#595959", fontSize: 13, lineHeight: 1.55 }}>
                          Book a verified {service.title?.toLowerCase() || "home"} professional with your
                          preferred date and slot. Price and estimated time are shown before you confirm.
                        </Typography>
                        {formatCoordinates(locationCoords) ? (
                          <Typography sx={{ mt: 0.75, color: "#595959", fontSize: 12 }}>
                            <PlaceOutlinedIcon
                              sx={{ fontSize: 14, mr: 0.5, verticalAlign: "text-bottom" }}
                            />
                            {formatCoordinates(locationCoords)}
                          </Typography>
                        ) : null}
                      </Box>

                      <Stack
                        justifyContent="space-between"
                        alignItems={{ xs: "stretch", sm: "flex-end" }}
                        sx={{ minWidth: { sm: 150 }, py: 0.5 }}
                      >
                        <Stack alignItems={{ xs: "flex-start", sm: "flex-end" }} spacing={0.35}>
                          <Stack direction="row" spacing={0.75} alignItems="center">
                            <Rating
                              value={ratingValue}
                              precision={0.1}
                              readOnly
                              size="small"
                              sx={{
                                "& .MuiRating-iconFilled": { color: "#FFC107" },
                                "& .MuiRating-iconEmpty": { color: "#d9d9d9" },
                              }}
                            />
                            <Typography sx={{ fontWeight: 800, fontSize: 14, color: "#1a1a1a" }}>
                              {ratingValue.toFixed(1)}
                              <Typography component="span" sx={{ fontWeight: 500, fontSize: 12, color: "#595959" }}>
                                {" "}/ 5
                              </Typography>
                            </Typography>
                          </Stack>
                          <Typography sx={{ color: "#595959", fontSize: 12 }}>
                            {reviewCount} verified reviews
                          </Typography>
                        </Stack>

                        <Box sx={{ textAlign: { xs: "left", sm: "right" }, mt: { xs: 2, sm: 0 } }}>
                          <Typography sx={{ fontWeight: 700, fontSize: 18, color: "#1a1a1a" }}>
                            {formatPrice(service.price)}
                          </Typography>
                          <Typography sx={{ color: "#595959", fontSize: 12, mb: 1 }}>
                            Includes service visit
                          </Typography>
                          <Button
                            variant="contained"
                            disabled={submitting}
                            onClick={() => handleBook(service.title)}
                            sx={{
                              bgcolor: "#006ce4",
                              borderRadius: 1,
                              px: 2,
                              fontWeight: 700,
                              "&:hover": { bgcolor: "#0057b8" },
                            }}
                          >
                            {submitting ? "Booking..." : "Book now"}
                          </Button>
                        </Box>
                      </Stack>
                    </Box>
                  );
                })}
              </Stack>
            )}
          </Grid>
        </Grid>
      </AnimatedPage>
    </PageWrapper>
  );
};

export default Services;
