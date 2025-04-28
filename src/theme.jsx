import { createTheme } from "@mui/material/styles"

const theme = createTheme({
  palette: {
    primary: {
      main: "#4361ee",
      light: "#e9effd",
      dark: "#3a56d4",
      contrastText: "#fff",
    },
    secondary: {
      main: "#6c757d",
      light: "#f8f9fa",
      dark: "#343a40",
      contrastText: "#fff",
    },
    success: {
      main: "#10b981",
      light: "#d1fae5",
      dark: "#059669",
    },
    error: {
      main: "#ef4444",
      light: "#fee2e2",
      dark: "#dc2626",
    },
    warning: {
      main: "#f59e0b",
      light: "#fef3c7",
      dark: "#d97706",
    },
    info: {
      main: "#3b82f6",
      light: "#dbeafe",
      dark: "#2563eb",
    },
    background: {
      default: "#f5f8fe",
      paper: "#ffffff",
    },
    text: {
      primary: "#111827",
      secondary: "#6b7280",
    },
  },
  typography: {
    fontFamily: '"Poppins", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontWeight: 700,
    },
    h2: {
      fontWeight: 700,
    },
    h3: {
      fontWeight: 600,
    },
    h4: {
      fontWeight: 600,
    },
    h5: {
      fontWeight: 600,
    },
    h6: {
      fontWeight: 600,
    },
    button: {
      textTransform: "none",
      fontWeight: 500,
    },
  },
  shape: {
    borderRadius: 10,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          boxShadow: "none",
          "&:hover": {
            boxShadow: "0 4px 10px rgba(67, 97, 238, 0.3)",
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: "0 4px 15px rgba(0, 0, 0, 0.05)",
          borderRadius: "1rem",
        },
      },
    },
  },
})

export default theme

