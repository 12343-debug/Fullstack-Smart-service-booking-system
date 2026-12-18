import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Box, Button, IconButton, Typography } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { useAuth } from "../context/AuthContext";

const SNOWFLAKES = Array.from({ length: 28 }, (_, i) => ({
  id: i,
  left: `${(i * 3.6 + (i % 4) * 1.4) % 99}%`,
  size: 4 + (i % 5) * 2.2,
  duration: `${8 + (i % 7) * 2}s`,
  delay: `${-((i * 1.1) % 10)}s`,
  opacity: 0.45 + (i % 4) * 0.14,
}));

const SantaIcon = () => (
  <svg
    width="52"
    height="52"
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    style={{ flexShrink: 0 }}
  >
    {/* Red Santa hat */}
    <path d="M14 26C16 13 28 8 42 12C48 14 52 19 54 24L14 26Z" fill="#ef4444" stroke="#fff" strokeWidth="1.5" />
    {/* Hat pom-pom */}
    <circle cx="54" cy="23" r="5" fill="#ffffff" />
    {/* Hat white trim */}
    <rect x="11" y="23" width="40" height="7" rx="3.5" fill="#ffffff" />
    {/* Face */}
    <circle cx="31" cy="36" r="13" fill="#fed7aa" />
    {/* Eyes */}
    <circle cx="26.5" cy="34" r="1.7" fill="#1e293b" />
    <circle cx="35.5" cy="34" r="1.7" fill="#1e293b" />
    {/* Rosy cheeks */}
    <circle cx="22.5" cy="37" r="2.3" fill="#fda4af" opacity="0.85" />
    <circle cx="39.5" cy="37" r="2.3" fill="#fda4af" opacity="0.85" />
    {/* Nose */}
    <circle cx="31" cy="37" r="2.2" fill="#f87171" />
    {/* Fluffy white beard */}
    <path
      d="M17 37C17 48 23 56 31 56C39 56 45 48 45 37C41 41 36 42 31 42C26 42 21 41 17 37Z"
      fill="#ffffff"
    />
    {/* Mustache */}
    <path
      d="M31 40C28 38.5 24.5 39.5 23.5 41.5C26 42.5 29 42 31 40.8C33 42 36 42.5 38.5 41.5C37.5 39.5 34 38.5 31 40Z"
      fill="#f8fafc"
      stroke="#e2e8f0"
      strokeWidth="0.6"
    />
  </svg>
);

const ChristmasTheme = () => {
  const navigate = useNavigate();
  const { token } = useAuth();
  const [cardOpen, setCardOpen] = useState(true);

  return (
    <>
      {/* Lightweight GPU-accelerated snowfall overlay on every page */}
      <Box
        aria-hidden="true"
        className="christmas-snow-layer"
        sx={{
          position: "fixed",
          inset: 0,
          pointerEvents: "none",
          overflow: "hidden",
          zIndex: 1200,
        }}
      >
        {SNOWFLAKES.map((flake) => (
          <Box
            key={flake.id}
            component="span"
            className="christmas-snowflake"
            sx={{
              position: "absolute",
              top: -16,
              left: flake.left,
              width: flake.size,
              height: flake.size,
              borderRadius: "50%",
              backgroundColor: "#ffffff",
              boxShadow: "0 0 6px rgba(147, 197, 253, 0.85)",
              opacity: flake.opacity,
              animationDuration: flake.duration,
              animationDelay: flake.delay,
            }}
          />
        ))}
      </Box>

      {/* Small festive red Christmas card with Santa Claus */}
      {cardOpen && (
        <Box
          role="region"
          aria-label="Christmas greeting"
          sx={{
            position: "fixed",
            right: { xs: 12, sm: 20 },
            bottom: { xs: 12, sm: 20 },
            zIndex: 1350,
            width: { xs: "calc(100vw - 24px)", sm: 300 },
            maxWidth: 300,
            p: 1.75,
            borderRadius: 3,
            background: "linear-gradient(135deg, #b91c1c 0%, #dc2626 55%, #991b1b 100%)",
            color: "#ffffff",
            border: "1.5px solid rgba(250, 204, 21, 0.75)",
            boxShadow: "0 12px 28px rgba(153, 27, 27, 0.35)",
          }}
        >
          <IconButton
            size="small"
            aria-label="Close Christmas card"
            onClick={() => setCardOpen(false)}
            sx={{
              position: "absolute",
              top: 6,
              right: 6,
              color: "rgba(255,255,255,0.85)",
              "&:hover": { color: "#fff", backgroundColor: "rgba(255,255,255,0.14)" },
            }}
          >
            <CloseIcon sx={{ fontSize: 16 }} />
          </IconButton>

          <Box sx={{ display: "flex", gap: 1.25, alignItems: "center", pr: 2 }}>
            <SantaIcon />
            <Box sx={{ minWidth: 0 }}>
              <Typography
                sx={{
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: 0.6,
                  textTransform: "uppercase",
                  color: "#fde047",
                }}
              >
                Merry Christmas
              </Typography>
              <Typography sx={{ fontSize: 15, fontWeight: 800, lineHeight: 1.2 }}>
                SmartService.booking
              </Typography>
            </Box>
          </Box>

          <Typography
            sx={{
              mt: 1,
              fontSize: 12.5,
              lineHeight: 1.45,
              color: "rgba(255,255,255,0.94)",
            }}
          >
            Book trusted home services in minutes — live slots, upfront prices &amp; doorstep care this holiday season.
          </Typography>

          <Button
            size="small"
            variant="contained"
            onClick={() => navigate(token ? "/services" : "/login")}
            sx={{
              mt: 1.25,
              backgroundColor: "#facc15",
              color: "#7f1d1d",
              fontWeight: 800,
              fontSize: 12,
              px: 1.75,
              py: 0.45,
              borderRadius: 999,
              textTransform: "none",
              boxShadow: "none",
              "&:hover": { backgroundColor: "#fde047", boxShadow: "none" },
            }}
          >
            Book a service
          </Button>
        </Box>
      )}
    </>
  );
};

export default ChristmasTheme;
