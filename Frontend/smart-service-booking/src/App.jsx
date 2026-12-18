import { lazy, Suspense } from "react";
import "./App.css";
import { Box, CircularProgress } from "@mui/material";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import NavBar from "./components/NavBar.jsx";
import ChristmasTheme from "./components/ChristmasTheme.jsx";
// Landing page is loaded eagerly so the first screen doesn't wait on an extra chunk download
import Home from "./Pages/Home.jsx";
import SiteFooter from "./components/SiteFooter.jsx";
import AdminRoute from "./components/routes/AdminRoute.jsx";
import ProtectedRoute from "./components/routes/ProtectedRoute.jsx";
import { useAuth } from "./context/AuthContext.jsx";

const Services = lazy(() => import("./Pages/Services.jsx"));
const Favorites = lazy(() => import("./Pages/Favorites.jsx"));
const Bookings = lazy(() => import("./Pages/Bookings.jsx"));
const Register = lazy(() => import("./Pages/Register.jsx"));
const Login = lazy(() => import("./Pages/Login.jsx"));
const AuthSuccess = lazy(() => import("./Pages/AuthSuccess.jsx"));
const AdminDashboard = lazy(() => import("./Pages/admin/AdminDashboard.jsx"));
const AddService = lazy(() => import("./Pages/admin/AddService.jsx"));
const AdminServices = lazy(() => import("./Pages/admin/AdminServices.jsx"));

const RouteFallback = () => (
  <Box
    sx={{
      minHeight: "60vh",
      display: "grid",
      placeItems: "center",
      pt: 12,
    }}
  >
    <CircularProgress color="primary" />
  </Box>
);

function App() {
  const location = useLocation();
  const { token, role } = useAuth();
  const defaultRoute = token ? (role === "admin" ? "/admin" : "/bookings") : "/home";
  const hasAuthSuccessState = Boolean(location.state?.title || location.state?.message);
  const isAdminSurface = location.pathname.startsWith("/admin") && !location.pathname.includes("/login") && !location.pathname.includes("/register");
  const hideFooter =
    isAdminSurface ||
    location.pathname === "/auth-success" ||
    location.pathname === "/login" ||
    location.pathname === "/register" ||
    location.pathname === "/admin/login" ||
    location.pathname === "/admin/register";

  return (
    <Box sx={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <ChristmasTheme />
      <NavBar />

      <Box sx={{ flex: 1 }}>
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<Navigate to={defaultRoute} replace />} />
            <Route path="/home" element={<Home />} />

            <Route
              path="/login"
              element={token ? <Navigate to={defaultRoute} replace /> : <Login />}
            />
            <Route
              path="/register"
              element={token ? <Navigate to={defaultRoute} replace /> : <Register />}
            />
            <Route
              path="/admin/login"
              element={token ? <Navigate to={defaultRoute} replace /> : <Login />}
            />
            <Route
              path="/admin/register"
              element={token ? <Navigate to={defaultRoute} replace /> : <Register />}
            />
            <Route
              path="/auth-success"
              element={
                token || hasAuthSuccessState ? (
                  <AuthSuccess />
                ) : (
                  <Navigate to="/login" replace />
                )
              }
            />

            <Route
              path="/services"
              element={
                <ProtectedRoute>
                  <Services />
                </ProtectedRoute>
              }
            />
            <Route
              path="/favorites"
              element={
                <ProtectedRoute>
                  <Favorites />
                </ProtectedRoute>
              }
            />
            <Route
              path="/bookings"
              element={
                <ProtectedRoute>
                  <Bookings />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin"
              element={
                <AdminRoute>
                  <AdminDashboard />
                </AdminRoute>
              }
            />
            <Route
              path="/admin/add-service"
              element={
                <AdminRoute>
                  <AddService />
                </AdminRoute>
              }
            />
            <Route
              path="/admin/services"
              element={
                <AdminRoute>
                  <AdminServices />
                </AdminRoute>
              }
            />
            <Route path="*" element={<Navigate to={defaultRoute} replace />} />
          </Routes>
        </Suspense>
      </Box>

      {!hideFooter ? <SiteFooter /> : null}
    </Box>
  );
}

export default App;
