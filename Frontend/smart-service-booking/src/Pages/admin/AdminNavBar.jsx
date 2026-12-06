import { Box, Button, Stack } from "@mui/material";
import { useLocation, useNavigate } from "react-router-dom";

const AdminNavbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const links = [
    { label: "Dashboard", to: "/admin" },
    { label: "Add Service", to: "/admin/add-service" },
    { label: "Available Services", to: "/services" },
    { label: "Manage Services", to: "/admin/services" },
  ];

  return (
    <Box
      sx={{
        mb: 2,
        p: 1,
        bgcolor: "#fff",
        border: "1px solid #e7e7e7",
        borderRadius: 1,
      }}
    >
      <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
        {links.map((link) => {
          const active = location.pathname === link.to;
          return (
            <Button
              key={link.to}
              onClick={() => navigate(link.to)}
              sx={{
                borderRadius: 999,
                px: 1.75,
                color: active ? "#fff" : "#003580",
                bgcolor: active ? "#003580" : "transparent",
                border: active ? "1px solid #003580" : "1px solid #e7e7e7",
                fontWeight: 700,
                "&:hover": {
                  bgcolor: active ? "#00224f" : "#f5f5f5",
                },
              }}
            >
              {link.label}
            </Button>
          );
        })}
      </Stack>
    </Box>
  );
};

export default AdminNavbar;
