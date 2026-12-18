import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Button,
  Card,
  Chip,
  Collapse,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Divider,
  IconButton,
  InputAdornment,
  MenuItem,
  Pagination,
  Skeleton,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import RefreshIcon from "@mui/icons-material/Refresh";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import CalendarMonthOutlinedIcon from "@mui/icons-material/CalendarMonthOutlined";
import ScheduleIcon from "@mui/icons-material/Schedule";
import PlaceOutlinedIcon from "@mui/icons-material/PlaceOutlined";
import NotesOutlinedIcon from "@mui/icons-material/NotesOutlined";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import EventRepeatIcon from "@mui/icons-material/EventRepeat";
import CloseIcon from "@mui/icons-material/Close";
import MapOutlinedIcon from "@mui/icons-material/MapOutlined";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import CheckIcon from "@mui/icons-material/Check";
import EventBusyOutlinedIcon from "@mui/icons-material/EventBusyOutlined";
import toast from "react-hot-toast";

import {
  getBookings,
  updateBookingDetails,
  cancelBooking,
  rescheduleBooking,
} from "../services/bookingsApi";
import AnimatedPage from "../components/AnimatedPage";
import PageWrapper from "../components/PageWrapper";
import BackButton from "../components/BackButton";
import DirectionsButton from "../components/DirectionsButton";
import PageHero from "../components/PageHero";
import api from "../services/api";
import { buildEmbeddedMapsUrl, buildMapsUrl, formatCoordinates } from "../utils/location";

const STATUS_OPTIONS = ["pending", "confirmed", "in_progress", "completed", "cancelled"];
const STATUS_FLOW = ["pending", "confirmed", "in_progress", "completed"];
const ITEMS_PER_PAGE = 6;

const STATUS_STYLES = {
  pending: { color: "#8a5a00", bg: "#fff4d6", border: "#f5d48a" },
  confirmed: { color: "#0b4fa8", bg: "#e7f0ff", border: "#b8d1fb" },
  in_progress: { color: "#5b3cc4", bg: "#efeaff", border: "#cfc2fb" },
  completed: { color: "#0f7a3d", bg: "#e5f6ec", border: "#b3e2c5" },
  cancelled: { color: "#b42318", bg: "#fdecea", border: "#f5c2bd" },
};

const SORT_OPTIONS = [
  { value: "newest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
  { value: "nameASC", label: "Name A–Z" },
  { value: "nameDSC", label: "Name Z–A" },
];

const getStatus = (status) => (status || "pending").toLowerCase();
const formatStatusLabel = (status) =>
  (status || "pending").replace(/_/g, " ").replace(/\b\w/g, (char) => char.toUpperCase());

const formatDate = (value) =>
  value
    ? new Date(`${value}T00:00:00`).toLocaleDateString(undefined, {
        weekday: "short",
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "Not set";

const StatusChip = ({ status }) => {
  const style = STATUS_STYLES[status] || STATUS_STYLES.pending;
  return (
    <Chip
      size="small"
      label={formatStatusLabel(status)}
      sx={{
        fontWeight: 700,
        fontSize: 12,
        color: style.color,
        backgroundColor: style.bg,
        border: `1px solid ${style.border}`,
      }}
    />
  );
};

const DetailRow = ({ icon, label, value }) => (
  <Box sx={{ display: "flex", gap: 1.25, alignItems: "flex-start", minWidth: 0 }}>
    <Box
      sx={{
        width: 32,
        height: 32,
        flexShrink: 0,
        borderRadius: 1.5,
        display: "grid",
        placeItems: "center",
        backgroundColor: "#f0f6ff",
        color: "#006ce4",
      }}
    >
      <Box component={icon} sx={{ fontSize: 18 }} />
    </Box>
    <Box sx={{ minWidth: 0 }}>
      <Typography sx={{ fontSize: 12, color: "#6b6b6b", fontWeight: 600, lineHeight: 1.3 }}>
        {label}
      </Typography>
      <Typography
        sx={{ fontSize: 14.5, color: "#1a1a1a", fontWeight: 600, wordBreak: "break-word" }}
      >
        {value}
      </Typography>
    </Box>
  </Box>
);

const StatusTracker = ({ status }) => {
  if (status === "cancelled") {
    return (
      <Box
        sx={{
          px: 1.5,
          py: 1,
          borderRadius: 2,
          backgroundColor: STATUS_STYLES.cancelled.bg,
          color: STATUS_STYLES.cancelled.color,
          fontSize: 13,
          fontWeight: 700,
        }}
      >
        This booking was cancelled
      </Box>
    );
  }

  const currentIndex = STATUS_FLOW.indexOf(status);

  return (
    <Box sx={{ display: "grid", gridTemplateColumns: `repeat(${STATUS_FLOW.length}, 1fr)` }}>
      {STATUS_FLOW.map((step, index) => {
        const done = index <= currentIndex;
        const isLast = index === STATUS_FLOW.length - 1;
        return (
          <Box
            key={step}
            sx={{
              position: "relative",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              ...(!isLast && {
                "&::after": {
                  content: '""',
                  position: "absolute",
                  top: 11,
                  left: "calc(50% + 16px)",
                  width: "calc(100% - 32px)",
                  height: 2,
                  backgroundColor: index < currentIndex ? "#006ce4" : "#e0e0e0",
                },
              }),
            }}
          >
            <Box
              sx={{
                width: 24,
                height: 24,
                borderRadius: "50%",
                display: "grid",
                placeItems: "center",
                fontSize: 12,
                fontWeight: 700,
                color: done ? "#fff" : "#8a8a8a",
                backgroundColor: done ? "#006ce4" : "#fff",
                border: `2px solid ${done ? "#006ce4" : "#d4d4d4"}`,
              }}
            >
              {done ? <CheckIcon sx={{ fontSize: 14 }} /> : index + 1}
            </Box>
            <Typography
              sx={{
                mt: 0.5,
                fontSize: 11.5,
                fontWeight: done ? 700 : 500,
                color: done ? "#003580" : "#8a8a8a",
                textAlign: "center",
                lineHeight: 1.2,
              }}
            >
              {formatStatusLabel(step)}
            </Typography>
          </Box>
        );
      })}
    </Box>
  );
};

const Bookings = () => {
  const navigate = useNavigate();
  const today = new Date().toISOString().split("T")[0];
  const [bookings, setBookings] = useState([]);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("newest");
  const [page, setPage] = useState(1);
  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editPhone, setEditPhone] = useState("");
  const [editAddress, setEditAddress] = useState("");
  const [editLocationNote, setEditLocationNote] = useState("");
  const [mapOpenId, setMapOpenId] = useState(null);
  const [openDelete, setOpenDelete] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [cancelReason, setCancelReason] = useState("");
  const [openReschedule, setOpenReschedule] = useState(false);
  const [rescheduleId, setRescheduleId] = useState(null);
  const [rescheduleDate, setRescheduleDate] = useState(today);
  const [rescheduleSlot, setRescheduleSlot] = useState("");
  const [rescheduleReason, setRescheduleReason] = useState("");
  const [slots, setSlots] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    loadBookings();
  }, []);

  useEffect(() => {
    setPage(1);
  }, [filter, search, sort]);

  const countByStatus = (status) => bookings.filter((b) => getStatus(b.status) === status).length;

  const loadBookings = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await getBookings();
      setBookings(data);
    } catch (err) {
      console.log(err);
      setError("Failed to load bookings");
    } finally {
      setLoading(false);
    }
  };

  const loadSlots = async (bookingDate = today) => {
    try {
      const res = await api.get("/available-slots", {
        params: { date: bookingDate },
      });
      setSlots(res.data || []);
    } catch (err) {
      console.log(err);
    }
  };

  const filteredBookings = bookings
    .filter((b) => (filter === "all" ? true : getStatus(b.status) === filter))
    .filter((b) => {
      const q = search.trim().toLowerCase();
      if (!q) return true;
      return (
        b.userName?.toLowerCase().includes(q) ||
        b.Phone?.includes(search.trim()) ||
        b.serviceTitle?.toLowerCase().includes(q)
      );
    });

  const finalBookings = [...filteredBookings].sort((a, b) => {
    if (sort === "newest") return b._id.localeCompare(a._id);
    if (sort === "oldest") return a._id.localeCompare(b._id);
    if (sort === "nameASC") return (a.userName || "").localeCompare(b.userName || "");
    if (sort === "nameDSC") return (b.userName || "").localeCompare(a.userName || "");
    return 0;
  });

  const totalPages = Math.ceil(finalBookings.length / ITEMS_PER_PAGE);
  const paginatedBookings = finalBookings.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  const handleEdit = (b) => {
    setEditId(b._id);
    setEditName(b.userName);
    setEditPhone(b.Phone);
    setEditAddress(b.location?.address || "");
    setEditLocationNote(b.location?.notes || "");
  };

  const handleSave = async (id) => {
    try {
      await updateBookingDetails(id, editName, editPhone, {
        address: editAddress,
        notes: editLocationNote,
      });
      toast.success("Booking updated");
      setEditId(null);
      loadBookings();
    } catch {
      toast.error("Update failed");
    }
  };

  const confirmDelete = async () => {
    try {
      await cancelBooking(deleteId, cancelReason);
      toast.success("Booking cancelled successfully");
      setOpenDelete(false);
      setDeleteId(null);
      setCancelReason("");
      loadBookings();
      loadSlots();
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to cancel booking");
    }
  };

  const openRescheduleDialog = (b) => {
    setRescheduleId(b._id);
    setRescheduleDate(b.bookingDate || today);
    setRescheduleSlot("");
    setRescheduleReason("");
    loadSlots(b.bookingDate || today);
    setOpenReschedule(true);
  };

  const confirmReschedule = async () => {
    try {
      if (!rescheduleDate) {
        toast.error("Please select a date");
        return;
      }
      if (!rescheduleSlot) {
        toast.error("Please select a slot");
        return;
      }
      await rescheduleBooking(rescheduleId, rescheduleDate, rescheduleSlot, rescheduleReason);
      toast.success("Booking rescheduled successfully");
      setOpenReschedule(false);
      setRescheduleId(null);
      setRescheduleDate(today);
      setRescheduleSlot("");
      setRescheduleReason("");
      loadBookings();
      loadSlots(today);
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to reschedule booking");
    }
  };

  const filterChips = [
    { value: "all", label: "All", count: bookings.length },
    ...STATUS_OPTIONS.map((status) => ({
      value: status,
      label: formatStatusLabel(status),
      count: countByStatus(status),
    })),
  ];

  const renderEditForm = (b) => (
    <Box>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
          gap: 1.5,
        }}
      >
        <TextField size="small" label="Name" value={editName} onChange={(e) => setEditName(e.target.value)} />
        <TextField size="small" label="Phone" value={editPhone} onChange={(e) => setEditPhone(e.target.value)} />
        <TextField
          size="small"
          label="House address"
          value={editAddress}
          onChange={(e) => setEditAddress(e.target.value)}
          sx={{ gridColumn: { sm: "1 / -1" } }}
        />
        <TextField
          size="small"
          label="Location note"
          value={editLocationNote}
          onChange={(e) => setEditLocationNote(e.target.value)}
          sx={{ gridColumn: { sm: "1 / -1" } }}
        />
      </Box>
      <Box sx={{ display: "flex", gap: 1, mt: 2, justifyContent: "flex-end" }}>
        <Button variant="text" onClick={() => setEditId(null)}>
          Discard
        </Button>
        <Button variant="contained" onClick={() => handleSave(b._id)}>
          Save changes
        </Button>
      </Box>
    </Box>
  );

  const renderBookingCard = (b) => {
    const status = getStatus(b.status);
    const isClosed = status === "completed" || status === "cancelled";
    const mapsUrl = buildMapsUrl(b.location);
    const embedUrl = buildEmbeddedMapsUrl(b.location);
    const coordinates = formatCoordinates(b.location);
    const hasHistory = b.rescheduledFrom || b.rescheduleReason || b.cancelReason;

    return (
      <Card
        key={b._id}
        sx={{
          display: "flex",
          flexDirection: "column",
          borderRadius: 3,
          border: "1px solid #e7e7e7",
          boxShadow: "0 1px 2px rgba(0,0,0,0.04)",
          transition: "border-color 0.15s ease, box-shadow 0.15s ease",
          "&:hover": {
            borderColor: "#b8d1fb",
            boxShadow: "0 6px 18px rgba(0, 53, 128, 0.08)",
          },
        }}
      >
        <Box
          sx={{
            px: 2.5,
            py: 2,
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "space-between",
            gap: 2,
            borderBottom: "1px solid #f0f0f0",
          }}
        >
          <Box sx={{ minWidth: 0 }}>
            <Typography sx={{ fontSize: 17, fontWeight: 800, color: "#003580", lineHeight: 1.3 }} noWrap>
              {b.serviceTitle || "Service booking"}
            </Typography>
            <Typography sx={{ fontSize: 12.5, color: "#6b6b6b", mt: 0.25 }}>
              Ref #{b._id.slice(-6).toUpperCase()}
              {b.createdAt ? ` · Booked ${new Date(b.createdAt).toLocaleDateString()}` : ""}
            </Typography>
          </Box>
          <StatusChip status={status} />
        </Box>

        <Box sx={{ px: 2.5, py: 2, flex: 1 }}>
          {editId === b._id ? (
            renderEditForm(b)
          ) : (
            <>
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
                  gap: 1.75,
                }}
              >
                <DetailRow icon={PersonOutlineIcon} label="Customer" value={b.userName || "—"} />
                <DetailRow icon={PhoneOutlinedIcon} label="Phone" value={b.Phone || "—"} />
                <DetailRow icon={CalendarMonthOutlinedIcon} label="Date" value={formatDate(b.bookingDate)} />
                <DetailRow icon={ScheduleIcon} label="Time slot" value={b.slot || "—"} />
                <Box sx={{ gridColumn: { sm: "1 / -1" } }}>
                  <DetailRow
                    icon={PlaceOutlinedIcon}
                    label="Address"
                    value={
                      <>
                        {b.location?.address || "Not provided"}
                        {coordinates && (
                          <Typography component="span" sx={{ display: "block", fontSize: 12, color: "#6b6b6b", fontWeight: 500 }}>
                            {coordinates}
                          </Typography>
                        )}
                      </>
                    }
                  />
                </Box>
                {b.location?.notes && (
                  <Box sx={{ gridColumn: { sm: "1 / -1" } }}>
                    <DetailRow icon={NotesOutlinedIcon} label="Location note" value={b.location.notes} />
                  </Box>
                )}
              </Box>

              <Box sx={{ mt: 2.5 }}>
                <StatusTracker status={status} />
              </Box>

              {hasHistory && (
                <Box
                  sx={{
                    mt: 2,
                    p: 1.5,
                    borderRadius: 2,
                    backgroundColor: "#fafafa",
                    border: "1px solid #ededed",
                  }}
                >
                  <Typography
                    sx={{ fontSize: 11.5, fontWeight: 800, color: "#6b6b6b", letterSpacing: 0.4, textTransform: "uppercase", mb: 0.5 }}
                  >
                    History
                  </Typography>
                  {b.rescheduledFrom && (
                    <Typography sx={{ fontSize: 13.5, color: "#333" }}>
                      Rescheduled from {b.rescheduledFrom} to {b.bookingDate}, {b.slot}
                    </Typography>
                  )}
                  {b.rescheduleReason && (
                    <Typography sx={{ fontSize: 13.5, color: "#333" }}>
                      Reschedule reason: {b.rescheduleReason}
                    </Typography>
                  )}
                  {b.cancelReason && (
                    <Typography sx={{ fontSize: 13.5, color: "#333" }}>
                      Cancel reason: {b.cancelReason}
                    </Typography>
                  )}
                  {b.cancelledBy && (
                    <Typography sx={{ fontSize: 13.5, color: "#333" }}>
                      Cancelled by: {formatStatusLabel(b.cancelledBy)}
                    </Typography>
                  )}
                </Box>
              )}

              {embedUrl && (
                <Collapse in={mapOpenId === b._id} unmountOnExit>
                  <Box
                    component="iframe"
                    title={`Map for booking ${b._id}`}
                    src={embedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    sx={{
                      mt: 2,
                      display: "block",
                      width: "100%",
                      height: 220,
                      border: "1px solid #e7e7e7",
                      borderRadius: 2,
                    }}
                  />
                </Collapse>
              )}
            </>
          )}
        </Box>

        {editId !== b._id && (
          <>
            <Divider />
            <Box
              sx={{
                px: 2,
                py: 1.5,
                display: "flex",
                alignItems: "center",
                gap: 1,
                flexWrap: "wrap",
              }}
            >
              <Button size="small" startIcon={<EditOutlinedIcon />} onClick={() => handleEdit(b)}>
                Edit
              </Button>
              {embedUrl && (
                <Button
                  size="small"
                  startIcon={<MapOutlinedIcon />}
                  onClick={() => setMapOpenId(mapOpenId === b._id ? null : b._id)}
                >
                  {mapOpenId === b._id ? "Hide map" : "Show map"}
                </Button>
              )}
              {mapsUrl && (
                <Tooltip title="Open in Google Maps">
                  <IconButton size="small" href={mapsUrl} target="_blank" rel="noreferrer" sx={{ color: "#006ce4" }}>
                    <OpenInNewIcon fontSize="small" />
                  </IconButton>
                </Tooltip>
              )}
              <DirectionsButton
                destination={b.location}
                label="Directions"
                sx={{ py: 0.25, px: 1.5, fontSize: 13 }}
              />

              <Box sx={{ flex: 1 }} />

              <Button
                size="small"
                variant="outlined"
                startIcon={<EventRepeatIcon />}
                disabled={isClosed}
                onClick={() => openRescheduleDialog(b)}
              >
                Reschedule
              </Button>
              <Button
                size="small"
                variant="outlined"
                color="error"
                startIcon={<CloseIcon />}
                disabled={isClosed}
                onClick={() => {
                  setDeleteId(b._id);
                  setOpenDelete(true);
                }}
              >
                Cancel
              </Button>
            </Box>
          </>
        )}
      </Card>
    );
  };

  const cardGridSx = {
    display: "grid",
    gridTemplateColumns: { xs: "1fr", lg: "1fr 1fr" },
    gap: 2.5,
    alignItems: "start",
  };

  return (
    <PageWrapper theme="earth" maxWidth="xl" containerSx={{ px: { xs: 2, md: 4 } }}>
      <AnimatedPage>
        <BackButton sx={{ position: "static", mb: 1.5, boxShadow: "none" }} />
        <PageHero
          eyebrow="Bookings"
          title="Your bookings"
          description="Search, filter, reschedule, or cancel service visits from one place."
          tone="earth"
          stats={[
            { label: "Total", value: bookings.length },
            { label: "Pending", value: countByStatus("pending") },
            { label: "Completed", value: countByStatus("completed") },
            { label: "Showing", value: finalBookings.length },
          ]}
        />

        <Card
          sx={{
            p: { xs: 2, md: 2.5 },
            mb: 3,
            borderRadius: 3,
            border: "1px solid #e7e7e7",
            boxShadow: "none",
          }}
        >
          <Box sx={{ display: "flex", gap: 1.5, flexWrap: "wrap", alignItems: "center" }}>
            <TextField
              size="small"
              placeholder="Search by customer, phone, or service"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              sx={{ flex: "1 1 280px" }}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon fontSize="small" sx={{ color: "#8a8a8a" }} />
                    </InputAdornment>
                  ),
                },
              }}
            />
            <TextField
              select
              size="small"
              label="Sort by"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              sx={{ width: { xs: "calc(100% - 52px)", sm: 180 } }}
            >
              {SORT_OPTIONS.map((option) => (
                <MenuItem key={option.value} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
            </TextField>
            <Tooltip title="Refresh bookings">
              <span>
                <IconButton
                  onClick={loadBookings}
                  disabled={loading}
                  sx={{ border: "1px solid #d4d4d4", borderRadius: 2, width: 40, height: 40 }}
                >
                  <RefreshIcon fontSize="small" />
                </IconButton>
              </span>
            </Tooltip>
          </Box>

          <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", mt: 2 }}>
            {filterChips.map((chip) => {
              const active = filter === chip.value;
              return (
                <Chip
                  key={chip.value}
                  clickable
                  onClick={() => setFilter(chip.value)}
                  label={`${chip.label} (${chip.count})`}
                  sx={{
                    fontWeight: 600,
                    fontSize: 13,
                    color: active ? "#fff" : "#1a1a1a",
                    backgroundColor: active ? "#006ce4" : "#fff",
                    border: `1px solid ${active ? "#006ce4" : "#d4d4d4"}`,
                    "&:hover": { backgroundColor: active ? "#0057b8" : "#f0f6ff" },
                  }}
                />
              );
            })}
          </Box>
        </Card>

        {!loading && error && (
          <Card
            sx={{
              p: 3,
              borderRadius: 3,
              border: `1px solid ${STATUS_STYLES.cancelled.border}`,
              backgroundColor: STATUS_STYLES.cancelled.bg,
              boxShadow: "none",
              textAlign: "center",
            }}
          >
            <Typography sx={{ fontWeight: 700, color: STATUS_STYLES.cancelled.color }}>{error}</Typography>
            <Button sx={{ mt: 1 }} onClick={loadBookings}>
              Try again
            </Button>
          </Card>
        )}

        {loading && (
          <Box sx={cardGridSx}>
            {[1, 2, 3, 4].map((i) => (
              <Card key={i} sx={{ p: 2.5, borderRadius: 3, border: "1px solid #e7e7e7", boxShadow: "none" }}>
                <Skeleton variant="text" width="50%" height={28} />
                <Skeleton variant="text" width="30%" height={18} />
                <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 1.5, mt: 2 }}>
                  {[1, 2, 3, 4].map((j) => (
                    <Skeleton key={j} variant="rounded" height={40} />
                  ))}
                </Box>
                <Skeleton variant="rounded" height={36} sx={{ mt: 2.5 }} />
              </Card>
            ))}
          </Box>
        )}

        {!loading && !error && paginatedBookings.length === 0 && (
          <Card
            sx={{
              py: 6,
              px: 3,
              borderRadius: 3,
              border: "1px dashed #d4d4d4",
              boxShadow: "none",
              textAlign: "center",
            }}
          >
            <EventBusyOutlinedIcon sx={{ fontSize: 44, color: "#9aa5b1" }} />
            <Typography sx={{ mt: 1, fontSize: 18, fontWeight: 700, color: "#1a1a1a" }}>
              {bookings.length === 0 ? "No bookings yet" : "No bookings match your filters"}
            </Typography>
            <Typography sx={{ mt: 0.5, color: "#6b6b6b", fontSize: 14 }}>
              {bookings.length === 0
                ? "Book a service and it will show up here."
                : "Try a different search or status filter."}
            </Typography>
            {bookings.length === 0 ? (
              <Button variant="contained" sx={{ mt: 2 }} onClick={() => navigate("/services")}>
                Browse services
              </Button>
            ) : (
              <Button
                sx={{ mt: 2 }}
                onClick={() => {
                  setFilter("all");
                  setSearch("");
                }}
              >
                Clear filters
              </Button>
            )}
          </Card>
        )}

        {!loading && paginatedBookings.length > 0 && (
          <>
            <Box sx={cardGridSx}>{paginatedBookings.map(renderBookingCard)}</Box>
            {totalPages > 1 && (
              <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
                <Pagination
                  count={totalPages}
                  page={page}
                  onChange={(_e, value) => {
                    setPage(value);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  color="primary"
                  shape="rounded"
                />
              </Box>
            )}
          </>
        )}

        <Dialog open={openDelete} onClose={() => setOpenDelete(false)} fullWidth maxWidth="xs">
          <DialogTitle sx={{ fontWeight: 800 }}>Cancel this booking?</DialogTitle>
          <DialogContent>
            <DialogContentText sx={{ mb: 2 }}>
              The time slot will be released for other customers. This can't be undone.
            </DialogContentText>
            <TextField
              fullWidth
              size="small"
              label="Reason (optional)"
              value={cancelReason}
              onChange={(e) => setCancelReason(e.target.value)}
            />
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 2 }}>
            <Button onClick={() => setOpenDelete(false)}>Keep booking</Button>
            <Button variant="contained" color="error" onClick={confirmDelete}>
              Cancel booking
            </Button>
          </DialogActions>
        </Dialog>

        <Dialog open={openReschedule} onClose={() => setOpenReschedule(false)} fullWidth maxWidth="xs">
          <DialogTitle sx={{ fontWeight: 800 }}>Reschedule booking</DialogTitle>
          <DialogContent>
            <TextField
              fullWidth
              size="small"
              type="date"
              label="New date"
              value={rescheduleDate}
              onChange={(e) => {
                setRescheduleDate(e.target.value);
                setRescheduleSlot("");
                loadSlots(e.target.value);
              }}
              slotProps={{ htmlInput: { min: today }, inputLabel: { shrink: true } }}
              sx={{ mt: 1 }}
            />
            <TextField
              select
              fullWidth
              size="small"
              label="New time slot"
              value={rescheduleSlot}
              onChange={(e) => setRescheduleSlot(e.target.value)}
              helperText={slots.length === 0 ? "No free slots on this date" : " "}
              sx={{ mt: 2 }}
            >
              {slots.map((slot) => (
                <MenuItem key={slot} value={slot}>
                  {slot}
                </MenuItem>
              ))}
            </TextField>
            <TextField
              fullWidth
              size="small"
              label="Reason (optional)"
              value={rescheduleReason}
              onChange={(e) => setRescheduleReason(e.target.value)}
              sx={{ mt: 1 }}
            />
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 2 }}>
            <Button onClick={() => setOpenReschedule(false)}>Close</Button>
            <Button variant="contained" onClick={confirmReschedule}>
              Confirm
            </Button>
          </DialogActions>
        </Dialog>
      </AnimatedPage>
    </PageWrapper>
  );
};

export default Bookings;
