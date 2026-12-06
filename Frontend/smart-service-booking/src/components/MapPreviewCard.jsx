import { useState } from "react";
import { Box, Button, Typography } from "@mui/material";
import MapOutlinedIcon from "@mui/icons-material/MapOutlined";
import { buildEmbeddedMapsUrl } from "../utils/location";

const MapPreviewCard = ({ location, title = "Map preview", height = 180, sx = {} }) => {
  const embedUrl = buildEmbeddedMapsUrl(location);
  const [showMap, setShowMap] = useState(false);

  if (!embedUrl) {
    return null;
  }

  return (
    <Box
      sx={{
        mt: 1.5,
        borderRadius: 2,
        overflow: "hidden",
        border: "1px solid #e7e7e7",
        backgroundColor: "#fafafa",
        ...sx,
      }}
    >
      <Typography
        sx={{
          px: 1.25,
          py: 1,
          fontSize: 13,
          fontWeight: 700,
          color: "#003580",
          borderBottom: "1px solid #e7e7e7",
          backgroundColor: "#fff",
        }}
      >
        {title}
      </Typography>

      {showMap ? (
        <Box
          component="iframe"
          title={title}
          src={embedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          sx={{
            display: "block",
            width: "100%",
            height,
            border: 0,
            backgroundColor: "#ebebeb",
          }}
        />
      ) : (
        <Box
          sx={{
            height,
            display: "grid",
            placeItems: "center",
            gap: 1,
            px: 2,
            background:
              "linear-gradient(180deg, #f0f6ff 0%, #e8eef8 100%)",
          }}
        >
          <Button
            variant="contained"
            size="small"
            startIcon={<MapOutlinedIcon />}
            onClick={() => setShowMap(true)}
            sx={{ fontWeight: 700 }}
          >
            Show map
          </Button>
          <Typography variant="caption" color="text.secondary">
            Loads only when you open it — keeps the page fast
          </Typography>
        </Box>
      )}
    </Box>
  );
};

export default MapPreviewCard;
