import { Box, Button, Chip, Paper, Stack, Typography } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useNavigate } from "react-router-dom";
import AnimatedPage from "./AnimatedPage";
import PageWrapper from "./PageWrapper";

const AuthShell = ({
  badge,
  formTitle,
  formSubtitle,
  sideEyebrow,
  sideTitle,
  sideDescription,
  sidePoints = [],
  children,
}) => {
  const navigate = useNavigate();

  return (
    <PageWrapper sx={{ pt: { xs: 14, md: 16 }, pb: { xs: 4, md: 6 } }}>
      <AnimatedPage>
        <Box sx={{ mb: 1.5 }}>
          <Button
            startIcon={<ArrowBackIcon />}
            onClick={() => navigate(-1)}
            sx={{
              color: "#003580",
              fontWeight: 700,
              px: 0.5,
              minWidth: 0,
              "&:hover": { bgcolor: "transparent", color: "#006ce4" },
            }}
          >
            Back
          </Button>
        </Box>
        <Box
          sx={{
            overflow: "hidden",
            borderRadius: 1,
            border: "1px solid #e7e7e7",
            background: "#fff",
          }}
        >
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "1.05fr 0.95fr" },
              minHeight: { md: 620 },
            }}
          >
            <Box
              sx={{
                p: { xs: 3, sm: 4, md: 5 },
                color: "#fff",
                background: "linear-gradient(160deg, #003580 0%, #006ce4 100%)",
              }}
            >
              <Chip
                label={sideEyebrow}
                sx={{
                  mb: 3,
                  color: "#fff",
                  backgroundColor: "rgba(255,255,255,0.14)",
                  border: "1px solid rgba(255,255,255,0.22)",
                  fontWeight: 700,
                }}
              />
              <Typography sx={{ maxWidth: 520, mb: 2, fontSize: { xs: 28, md: 38 }, fontWeight: 700 }}>
                {sideTitle}
              </Typography>
              <Typography sx={{ maxWidth: 520, mb: 4, color: "rgba(255,255,255,0.82)", fontSize: 15, lineHeight: 1.7 }}>
                {sideDescription}
              </Typography>
              <Stack spacing={1.5}>
                {sidePoints.map((point) => (
                  <Paper
                    key={point.title}
                    elevation={0}
                    sx={{
                      p: 1.75,
                      display: "flex",
                      gap: 1.5,
                      borderRadius: 1,
                      color: "#fff",
                      backgroundColor: "rgba(0, 34, 79, 0.28)",
                      border: "1px solid rgba(255,255,255,0.12)",
                      transition: "transform 0.15s ease, background-color 0.15s ease",
                      "&:hover": {
                        transform: "translateY(-1px)",
                        backgroundColor: "rgba(0, 34, 79, 0.4)",
                      },
                    }}
                  >
                    <Box>{point.icon}</Box>
                    <Box>
                      <Typography sx={{ fontWeight: 700, mb: 0.35 }}>{point.title}</Typography>
                      <Typography sx={{ color: "rgba(255,255,255,0.78)", fontSize: 13.5 }}>
                        {point.description}
                      </Typography>
                    </Box>
                  </Paper>
                ))}
              </Stack>
            </Box>

            <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", p: { xs: 3, md: 5 } }}>
              <Box sx={{ width: "100%", maxWidth: 440 }}>
                <Typography sx={{ color: "#003580", fontSize: 12, fontWeight: 800, letterSpacing: 1, textTransform: "uppercase", mb: 1 }}>
                  {badge}
                </Typography>
                <Typography sx={{ color: "#1a1a1a", fontSize: { xs: 26, md: 32 }, fontWeight: 700, mb: 1 }}>
                  {formTitle}
                </Typography>
                <Typography sx={{ color: "#595959", fontSize: 14.5, lineHeight: 1.7, mb: 3 }}>
                  {formSubtitle}
                </Typography>
                <Box
                  sx={{
                    p: { xs: 2.25, md: 2.75 },
                    borderRadius: 1,
                    border: "1px solid #e7e7e7",
                    bgcolor: "#fff",
                  }}
                >
                  {children}
                </Box>
              </Box>
            </Box>
          </Box>
        </Box>
      </AnimatedPage>
    </PageWrapper>
  );
};

export default AuthShell;
