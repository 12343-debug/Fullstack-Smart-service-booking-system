import { Box, Typography } from "@mui/material";

export const BrandMark = ({ size = 36, light = false, sx = {} }) => {
  const ink = light ? "#003580" : "#ffffff";
  const accent = light ? "#006ce4" : "#febb02";

  return (
    <Box
      component="svg"
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      sx={{ display: "block", flexShrink: 0, ...sx }}
    >
      <rect width="48" height="48" rx="8" fill={light ? "#ffffff" : "#00224f"} />
      <path
        d="M12 22.5L24 13l12 9.5V35a2 2 0 0 1-2 2H14a2 2 0 0 1-2-2V22.5Z"
        stroke={ink}
        strokeWidth="2.4"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d="M21.5 37V27.5h5V37"
        stroke={ink}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="34.5" cy="15.5" r="7.2" fill={accent} />
      <path
        d="M31.6 15.5l1.7 1.7 4-4"
        stroke={light ? "#ffffff" : "#003580"}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Box>
  );
};

const BrandLogo = ({
  size = 34,
  floating = false,
  showWordmark = true,
  onClick,
  sx = {},
}) => {
  const onBlue = !floating;

  return (
    <Box
      onClick={onClick}
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 1,
        cursor: onClick ? "pointer" : "default",
        minWidth: "fit-content",
        ...sx,
      }}
    >
      <BrandMark size={size} light={floating} />
      {showWordmark ? (
        <Typography
          sx={{
            fontWeight: 800,
            fontSize: { xs: 16, md: 20 },
            lineHeight: 1,
            letterSpacing: -0.3,
            color: onBlue ? "#ffffff" : "#003580",
          }}
        >
          SmartService
          <Box component="span" sx={{ fontWeight: 500, opacity: 0.85 }}>
            .booking
          </Box>
        </Typography>
      ) : null}
    </Box>
  );
};

export default BrandLogo;
