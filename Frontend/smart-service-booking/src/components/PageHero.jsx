import { Box, Breadcrumbs, Link as MuiLink, Stack, Typography } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";

const PageHero = ({
  eyebrow,
  title,
  description,
  actions,
  stats = [],
  crumbs = [],
  sx = {},
}) => {
  return (
    <Box sx={{ mb: 2.5, ...sx }}>
      {crumbs.length ? (
        <Breadcrumbs sx={{ mb: 1.5, fontSize: 13 }}>
          {crumbs.map((crumb) =>
            crumb.to ? (
              <MuiLink
                key={crumb.label}
                component={RouterLink}
                to={crumb.to}
                underline="hover"
                sx={{ color: "#006ce4", fontSize: 13 }}
              >
                {crumb.label}
              </MuiLink>
            ) : (
              <Typography key={crumb.label} sx={{ color: "#595959", fontSize: 13 }}>
                {crumb.label}
              </Typography>
            ),
          )}
        </Breadcrumbs>
      ) : null}

      {eyebrow ? (
        <Typography sx={{ color: "#595959", fontSize: 13, fontWeight: 600, mb: 0.5 }}>
          {eyebrow}
        </Typography>
      ) : null}

      <Stack
        direction={{ xs: "column", md: "row" }}
        justifyContent="space-between"
        alignItems={{ xs: "flex-start", md: "center" }}
        spacing={1.5}
      >
        <Box>
          <Typography sx={{ color: "#1a1a1a", fontSize: { xs: 24, md: 28 }, fontWeight: 700 }}>
            {title}
          </Typography>
          {description ? (
            <Typography sx={{ mt: 0.75, color: "#595959", fontSize: 14, maxWidth: 680 }}>
              {description}
            </Typography>
          ) : null}
        </Box>
        {actions}
      </Stack>

      {stats.length ? (
        <Stack direction="row" spacing={1.25} flexWrap="wrap" useFlexGap sx={{ mt: 2 }}>
          {stats.map((stat) => (
            <Box
              key={stat.label}
              sx={{
                px: 1.5,
                py: 1,
                borderRadius: 1,
                border: "1px solid #e7e7e7",
                bgcolor: "#fff",
                minWidth: 110,
              }}
            >
              <Typography sx={{ color: "#595959", fontSize: 12 }}>{stat.label}</Typography>
              <Typography sx={{ color: "#1a1a1a", fontWeight: 700, fontSize: 18 }}>
                {stat.value}
              </Typography>
            </Box>
          ))}
        </Stack>
      ) : null}
    </Box>
  );
};

export default PageHero;
