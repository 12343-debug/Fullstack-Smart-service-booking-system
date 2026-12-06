import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import { Box, Button, Paper, Typography } from "@mui/material";
import { useLocation, useNavigate } from "react-router-dom";
import AnimatedPage from "../components/AnimatedPage";
import PageWrapper from "../components/PageWrapper";

const DEFAULT_STATE = {
  title: "Success",
  message: "Your request was completed successfully.",
  buttonLabel: "Continue",
  redirectTo: "/home",
};

const AuthSuccess = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const state = { ...DEFAULT_STATE, ...(location.state || {}) };

  return (
    <PageWrapper>
      <AnimatedPage>
        <Box
          sx={{
            minHeight: "calc(100vh - 120px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            px: 2,
          }}
        >
          <Paper
            elevation={0}
            className="auth-success-card"
            sx={{
              position: "relative",
              overflow: "hidden",
              width: "100%",
              maxWidth: 560,
              p: { xs: 4, md: 6 },
              textAlign: "center",
              borderRadius: 3,
              color: "#fff",
              background: "linear-gradient(145deg, #003580 0%, #006ce4 100%)",
              boxShadow: "none",
            }}
          >
            <Box
              className="auth-success-icon"
              sx={{
                position: "relative",
                zIndex: 1,
                width: 104,
                height: 104,
                mx: "auto",
                mb: 3,
                borderRadius: "50%",
                display: "grid",
                placeItems: "center",
                bgcolor: "rgba(255, 255, 255, 0.16)",
                border: "6px solid rgba(255, 255, 255, 0.24)",
              }}
            >
              <CheckCircleRoundedIcon sx={{ fontSize: 64, color: "#fff" }} />
            </Box>

            <Typography variant="h3" fontWeight={800} sx={{ mb: 1.5 }}>
              {state.title}
            </Typography>
            <Typography
              variant="h6"
              sx={{ position: "relative", zIndex: 1, maxWidth: 420, mx: "auto", opacity: 0.95, mb: 4 }}
            >
              {state.message}
            </Typography>

            <Button
              variant="contained"
              onClick={() => navigate(state.redirectTo)}
              sx={{
                position: "relative",
                zIndex: 1,
                px: 4,
                py: 1.3,
                fontWeight: 700,
                color: "#003580",
                bgcolor: "#fff",
                borderRadius: 1,
                boxShadow: "none",
                transition: "background-color 0.15s ease, transform 0.15s ease",
                "&:hover": {
                  bgcolor: "#f0f0f0",
                  boxShadow: "none",
                  transform: "translateY(-1px)",
                },
              }}
            >
              {state.buttonLabel}
            </Button>
          </Paper>
        </Box>
      </AnimatedPage>
    </PageWrapper>
  );
};

export default AuthSuccess;
