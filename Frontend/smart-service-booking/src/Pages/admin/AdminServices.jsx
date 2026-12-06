import { useEffect, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  CircularProgress,
  Grid,
  Stack,
  Typography,
} from "@mui/material";
import PageWrapper from "../../components/PageWrapper";
import AnimatedPage from "../../components/AnimatedPage";
import BackButton from "../../components/BackButton";
import api from "../../services/api";
import AdminNavbar from "./AdminNavBar";
import PageHero from "../../components/PageHero";

const formatPrice = (price) =>
  Number.isFinite(Number(price))
    ? `Rs. ${Number(price).toLocaleString("en-IN")}`
    : "Price not set";

const AdminServices = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState("");

  useEffect(() => {
    loadServices();
  }, []);

  const loadServices = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await api.get("/services");
      setServices(Array.isArray(res.data) ? res.data : []);
    } catch {
      setServices([]);
      setError("Unable to load services.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    setDeletingId(id);
    try {
      await api.delete(`/services/${id}`);
      await loadServices();
    } catch {
      setError("Failed to delete service.");
    } finally {
      setDeletingId("");
    }
  };

  return (
    <PageWrapper theme="earth" maxWidth="lg" containerSx={{ px: { xs: 2, md: 3 } }}>
      <AnimatedPage>
        <BackButton />
        <AdminNavbar />
        <PageHero
          eyebrow="Service Catalog"
          title="Manage services"
          description="Review priced service offerings and remove listings that are no longer active."
          tone="earth"
          stats={[
            { label: "Total services", value: services.length },
            {
              label: "Priced",
              value: services.filter((service) => service.price).length,
            },
            {
              label: "With duration",
              value: services.filter((service) => service.estimatedDuration).length,
            },
          ]}
          sx={{ mt: 3 }}
        />

        {error ? (
          <Alert severity="error" sx={{ mb: 2.5, borderRadius: 3 }}>
            {error}
          </Alert>
        ) : null}

        <Grid container spacing={2.5}>
          {loading ? (
            <Grid item xs={12}>
              <Box sx={{ py: 8, display: "grid", placeItems: "center" }}>
                <CircularProgress color="primary" />
              </Box>
            </Grid>
          ) : services.length === 0 ? (
            <Grid item xs={12}>
              <Box
                sx={{
                  p: 4,
                  borderRadius: 4,
                  border: "1px solid rgba(124, 104, 72, 0.16)",
                  backgroundColor: "#ffffff",
                  textAlign: "center",
                }}
              >
                <Typography sx={{ color: "#595959", fontWeight: 600 }}>
                  No services in the catalog yet.
                </Typography>
              </Box>
            </Grid>
          ) : (
            services.map((service) => (
              <Grid item xs={12} sm={6} md={4} key={service._id}>
                <Card
                  elevation={0}
                  sx={{
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    borderRadius: 1,
                    border: "1px solid #e7e7e7",
                    backgroundColor: "#ffffff",
                    boxShadow: "none",
                  }}
                >
                  <Box
                    sx={{
                      px: 2.5,
                      py: 2.25,
                      borderBottom: "1px solid #e7e7e7",
                      background: "#f5f5f5",
                      display: "flex",
                      alignItems: "center",
                      gap: 1.5,
                    }}
                  >
                    <Box
                      sx={{
                        width: 52,
                        height: 52,
                        borderRadius: 1,
                        display: "grid",
                        placeItems: "center",
                        backgroundColor: "#fff",
                        border: "1px solid #e7e7e7",
                        fontSize: 26,
                      }}
                    >
                      {service.icon || "S"}
                    </Box>
                    <Box>
                      <Typography sx={{ color: "#006ce4", fontWeight: 700, fontSize: 18 }}>
                        {service.title}
                      </Typography>
                      <Typography sx={{ color: "#595959", fontSize: 13 }}>
                        Catalog listing
                      </Typography>
                    </Box>
                  </Box>

                  <CardContent sx={{ flex: 1, p: 2.5, "&:last-child": { pb: 2.5 } }}>
                    <Stack
                      direction="row"
                      justifyContent="space-between"
                      alignItems="center"
                      sx={{ mb: 2 }}
                    >
                      <Typography sx={{ color: "#1a1a1a", fontWeight: 700, fontSize: 17 }}>
                        {formatPrice(service.price)}
                      </Typography>
                      <Typography
                        sx={{
                          px: 1.2,
                          py: 0.5,
                          borderRadius: 1,
                          backgroundColor: "#eef5ff",
                          color: "#003580",
                          fontSize: 12,
                          fontWeight: 700,
                        }}
                      >
                        {service.estimatedDuration || "No duration"}
                      </Typography>
                    </Stack>

                    <Button
                      variant="contained"
                      color="error"
                      fullWidth
                      disabled={deletingId === service._id}
                      sx={{ mt: "auto", borderRadius: 999, fontWeight: 700 }}
                      onClick={() => handleDelete(service._id)}
                    >
                      {deletingId === service._id ? "Deleting..." : "Delete service"}
                    </Button>
                  </CardContent>
                </Card>
              </Grid>
            ))
          )}
        </Grid>
      </AnimatedPage>
    </PageWrapper>
  );
};

export default AdminServices;
