import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  palette: {
    mode: "dark",
    primary: { main: "#52d7e8" },
    secondary: { main: "#d7b56d" },
    background: { default: "#0b1020", paper: "#121a2b" },
    text: { primary: "#edf2fb", secondary: "#9ba9bf" },
    success: { main: "#55d6a5" },
    error: { main: "#ff7185" },
    warning: { main: "#e9bd72" }
  },
  typography: {
    fontFamily: '"Inter", sans-serif',
    h1: { fontFamily: '"Space Grotesk", sans-serif', fontWeight: 700 },
    h2: { fontFamily: '"Space Grotesk", sans-serif', fontWeight: 700 },
    h3: { fontFamily: '"Space Grotesk", sans-serif', fontWeight: 700 },
    button: { textTransform: "none", fontWeight: 700 }
  },
  shape: { borderRadius: 14 },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
          border: "1px solid rgba(151, 171, 204, 0.13)",
          backgroundColor: "#121a2b"
        }
      }
    },
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: 11, padding: "10px 16px" }
      }
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: { borderRadius: 11 }
      }
    }
  }
});
