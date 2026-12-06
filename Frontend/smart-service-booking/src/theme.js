import { createTheme } from "@mui/material";

const theme = createTheme({
  palette: {
    primary: {
      main: "#003580",
      dark: "#00224f",
      light: "#006ce4",
      contrastText: "#ffffff",
    },
    secondary: {
      main: "#febb02",
      contrastText: "#1a1a1a",
    },
    info: {
      main: "#006ce4",
    },
    text: {
      primary: "#1a1a1a",
      secondary: "#595959",
    },
    background: {
      default: "#f5f5f5",
      paper: "#ffffff",
    },
    divider: "#e7e7e7",
  },
  typography: {
    fontFamily: '"Segoe UI", "Helvetica Neue", Arial, sans-serif',
    h1: { fontWeight: 700 },
    h2: { fontWeight: 700 },
    h3: { fontWeight: 700 },
    h4: { fontWeight: 700 },
    button: {
      textTransform: "none",
      fontWeight: 600,
    },
  },
  shape: {
    borderRadius: 8,
  },
  transitions: {
    duration: {
      shortest: 100,
      shorter: 150,
      short: 180,
      standard: 200,
      complex: 250,
      enteringScreen: 180,
      leavingScreen: 140,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 4,
          boxShadow: "none",
          transition: "background-color 0.15s ease, color 0.15s ease, border-color 0.15s ease, transform 0.15s ease",
          "&:hover": { boxShadow: "none" },
        },
        containedPrimary: {
          backgroundColor: "#006ce4",
          "&:hover": { backgroundColor: "#0057b8" },
        },
        outlined: {
          borderColor: "#006ce4",
          color: "#006ce4",
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 4,
          backgroundColor: "#ffffff",
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          border: "1px solid #e7e7e7",
          boxShadow: "none",
        },
      },
    },
  },
});

export default theme;
