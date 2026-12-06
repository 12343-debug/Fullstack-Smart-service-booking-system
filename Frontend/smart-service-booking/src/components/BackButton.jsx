import { IconButton, Tooltip } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useNavigate } from "react-router-dom";

const BackButton = ({ sx = {} }) => {
  const navigate = useNavigate();

  return (
    <Tooltip title="Go back">
      <IconButton
        onClick={() => navigate(-1)}
        aria-label="Go back"
        sx={{
          position: "fixed",
          top: { xs: 108, md: 118 },
          left: { xs: 12, md: 20 },
          zIndex: 1300,
          width: 42,
          height: 42,
          backgroundColor: "#ffffff",
          border: "1px solid #e7e7e7",
          color: "#003580",
          boxShadow: "0 2px 8px rgba(0, 0, 0, 0.12)",
          "&:hover": {
            backgroundColor: "#f5f5f5",
            borderColor: "#006ce4",
          },
          ...sx,
        }}
      >
        <ArrowBackIcon />
      </IconButton>
    </Tooltip>
  );
};

export default BackButton;
