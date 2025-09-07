
import { createTheme } from "@mui/material";

export const DarkTheme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: "#163daaff", 
      contrastText: "#ffffff",
    },
    secondary: {
      main: "#FF4081", 
      contrastText: "#ffffff",
    },
    background: {
      default: "#1A1C23", 
      paper: "#22252F",  
    },
    text: {
      primary: "#EAEAEA",
      secondary: "#A1A1A1", 
    },
  },
  typography: {
    fontFamily: `"Poppins", "Roboto", "Helvetica", "Arial", sans-serif`,
    h1: {
      fontWeight: 700,
      fontSize: "2rem",
      letterSpacing: "-0.5px",
      color: "#ffffff",
    },
    button: {
      textTransform: "none", 
      fontWeight: 600,
    },
  },
  shape: {
    borderRadius: 12, 
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          padding: "0.6rem 1.5rem",
          transition: "all 0.3s ease",
          "&:hover": {
            backgroundColor: "#00D5B6", 
            boxShadow: "0 4px 20px rgba(0, 191, 166, 0.4)",
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          background:
            "linear-gradient(145deg, rgba(34,37,47,1) 0%, rgba(26,28,35,1) 100%)",
          borderRadius: 16,
          boxShadow: "0 8px 24px rgba(0,0,0,0.6)",
        },
      },
    },
  },
});
