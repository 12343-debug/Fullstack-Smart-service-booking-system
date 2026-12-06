import { useState } from "react";
import { registerUser } from "../services/authApi";
import { useLocation, useNavigate } from "react-router-dom";
import {
  Button,
  Divider,
  InputAdornment,
  Link,
  Stack,
  TextField,
  Typography,
  IconButton,
} from "@mui/material";
import PersonOutlineRoundedIcon from "@mui/icons-material/PersonOutlineRounded";
import MailOutlineRoundedIcon from "@mui/icons-material/MailOutlineRounded";
import LockOutlineRoundedIcon from "@mui/icons-material/LockOutlineRounded";
import RemoveRedEyeRoundedIcon from "@mui/icons-material/RemoveRedEyeRounded";
import VisibilityOffRoundedIcon from "@mui/icons-material/VisibilityOffRounded";
import ShieldRoundedIcon from "@mui/icons-material/ShieldRounded";
import BoltRoundedIcon from "@mui/icons-material/BoltRounded";
import SupportAgentRoundedIcon from "@mui/icons-material/SupportAgentRounded";
import AuthShell from "../components/AuthShell";
import VpnKeyRoundedIcon from "@mui/icons-material/VpnKeyRounded";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [adminSetupKey, setAdminSetupKey] = useState("");
  const [nameError, setNameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const isAdminAuth = location.pathname.startsWith("/admin/");

  const handleRegister = async () => {
    if (submitting) return;

    const trimmedName = name.trim();
    const trimmedEmail = email.trim().toLowerCase();

    if (!trimmedName) {
      setNameError("Full name is required");
      return;
    }
    setNameError("");

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setEmailError("Enter a valid email address");
      return;
    }
    setEmailError("");

    const passwordRegex = /^(?=.*[0-9])(?=.*[!@#$%^&*])/;
    if (password.length < 6) {
      setPasswordError("Password must be at least 6 characters");
      return;
    }
    if (!passwordRegex.test(password)) {
      setPasswordError("Password must include a number and a special character");
      return;
    }

    setPasswordError("");

    if (isAdminAuth && !adminSetupKey.trim()) {
      toast.error("Admin setup key is required");
      return;
    }

    setSubmitting(true);
    try {
      const res = await registerUser(trimmedName, trimmedEmail, password, {
        role: isAdminAuth ? "admin" : "user",
        adminSetupKey: isAdminAuth ? adminSetupKey.trim() : undefined,
      });

      if (!res?.token) {
        toast.error("Registration succeeded but no session was returned. Please sign in.");
        navigate(isAdminAuth ? "/admin/login" : "/login");
        return;
      }

      const normalizedRole = (res.role || "").toString().trim().toLowerCase();
      login(res.token, normalizedRole);

      navigate("/auth-success", {
        state: {
          title: isAdminAuth ? "Admin Registration Successful" : "Registration Successful",
          message: isAdminAuth
            ? `Your admin account is ready. A thank-you email was sent to ${trimmedEmail}.`
            : `Thank you for registering. A welcome message was sent to ${trimmedEmail}. Enjoy the service!`,
          buttonLabel: isAdminAuth ? "Go To Dashboard" : "Explore Services",
          redirectTo: isAdminAuth ? "/admin" : "/services",
        },
        replace: true,
      });
    } catch (error) {
      const message = error?.response?.data?.message || "Registration Failed";

      if (isAdminAuth && message === "Email already registered") {
        toast.error(
          "This email already exists. Use a new email or promote the existing account to admin.",
        );
        return;
      }

      if (isAdminAuth && message === "Invalid admin setup key") {
        toast.error("Admin setup key is incorrect. Check Backend/.env and restart the backend.");
        return;
      }

      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthShell
      badge={isAdminAuth ? "Admin Registration" : "Create Account"}
      formTitle={isAdminAuth ? "Create admin access" : "Start booking in minutes"}
      formSubtitle={
        isAdminAuth
          ? "Register an admin account using the setup key so dashboard access remains limited to authorized operators."
          : "Set up your account once and keep all service requests, schedules, and updates organized in one place."
      }
      sideEyebrow={isAdminAuth ? "Admin Onboarding" : "Customer Onboarding"}
      sideTitle={
        isAdminAuth
          ? "Secure admin account creation for authorized operators."
          : "A clear registration flow built for trusted home-service booking."
      }
      sideDescription={
        isAdminAuth
          ? "This path creates dashboard-capable accounts only when the correct admin setup key is provided by the system owner."
          : "Create your account with a clean form experience designed for modern service products and repeat customer use."
      }
      sidePoints={[
        {
          title: isAdminAuth ? "Protected admin provisioning" : "Verified account setup",
          description: isAdminAuth
            ? "Admin registration is guarded by a setup key so public visitors cannot create dashboard accounts."
            : "Structured validation helps keep signup clean and account access more reliable.",
          icon: <ShieldRoundedIcon sx={{ color: "#febb02" }} />,
        },
        {
          title: isAdminAuth ? "Instant dashboard readiness" : "Fast path to booking",
          description: isAdminAuth
            ? "Once created, you are signed in and can open the admin dashboard immediately."
            : "Register once, then move directly into service selection and booking management.",
          icon: <BoltRoundedIcon sx={{ color: "#febb02" }} />,
        },
        {
          title: isAdminAuth ? "Operational control" : "Support-ready experience",
          description: isAdminAuth
            ? "Keep service management accounts separate from normal customer users."
            : "A clearer customer profile makes follow-up, updates, and service coordination easier later.",
          icon: <SupportAgentRoundedIcon sx={{ color: "#febb02" }} />,
        },
      ]}
    >
      <Stack spacing={2}>
        <TextField
          label="Full Name"
          fullWidth
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            setNameError("");
          }}
          error={Boolean(nameError)}
          helperText={nameError}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <PersonOutlineRoundedIcon sx={{ color: "#64748b" }} />
              </InputAdornment>
            ),
          }}
        />
        <TextField
          label="Email Address"
          type="email"
          fullWidth
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setEmailError("");
          }}
          error={Boolean(emailError)}
          helperText={emailError}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <MailOutlineRoundedIcon sx={{ color: "#64748b" }} />
              </InputAdornment>
            ),
          }}
        />
        <TextField
          label="Password"
          type={showPassword ? "text" : "password"}
          fullWidth
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            setPasswordError("");
          }}
          error={Boolean(passwordError)}
          helperText={passwordError || "Use at least 6 characters, one number, and one special character."}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <LockOutlineRoundedIcon sx={{ color: "#64748b" }} />
              </InputAdornment>
            ),
            endAdornment: (
              <InputAdornment position="end">
                <IconButton
                  edge="end"
                  onClick={() => setShowPassword((value) => !value)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <VisibilityOffRoundedIcon /> : <RemoveRedEyeRoundedIcon />}
                </IconButton>
              </InputAdornment>
            ),
          }}
        />
        {isAdminAuth && (
          <TextField
            label="Admin Setup Key"
            type={showPassword ? "text" : "password"}
            fullWidth
            value={adminSetupKey}
            onChange={(e) => setAdminSetupKey(e.target.value)}
            helperText="This key must match the backend ADMIN_SETUP_KEY value."
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <VpnKeyRoundedIcon sx={{ color: "#64748b" }} />
                </InputAdornment>
              ),
            }}
          />
        )}
        <Button
          variant="contained"
          fullWidth
          size="large"
          disabled={submitting}
          sx={{
            mt: 1,
            py: 1.5,
            borderRadius: 1,
            fontWeight: 700,
            background: "#006ce4",
            boxShadow: "none",
            "&:hover": {
              background: "#0057b8",
            },
          }}
          onClick={handleRegister}
        >
          {submitting
            ? "Creating account..."
            : isAdminAuth
              ? "Create Admin Account"
              : "Create Account"}
        </Button>

        <Divider sx={{ my: 0.5, color: "#94a3b8", fontSize: 12 }}>or</Divider>

        <Typography sx={{ color: "#475569", textAlign: "center", fontSize: 14.5 }}>
          {isAdminAuth ? "Already have admin access?" : "Already registered? "}
          <Link
            component="button"
            type="button"
            underline="hover"
            onClick={() => navigate(isAdminAuth ? "/admin/login" : "/login")}
            sx={{ fontWeight: 700, color: "#006ce4" }}
          >
            {isAdminAuth ? "Sign in as admin" : "Sign in instead"}
          </Link>
        </Typography>
      </Stack>
    </AuthShell>
  );
};

export default Register;
