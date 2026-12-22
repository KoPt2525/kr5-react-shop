import { createTheme } from "@mui/material/styles";
export const makeTheme = (mode) =>
  createTheme({
    palette: {
      mode,
      primary: { main: mode === "dark" ? "#88b6ff" : "#0057b8" },
      secondary: { main: "#c24b3c" },
      background: {
        default: mode === "dark" ? "#101820" : "#f5f7fa",
        paper: mode === "dark" ? "#1b2632" : "#fff",
      },
    },
    typography: {
      fontFamily: "Arial, sans-serif",
      h1: {
        fontSize: "clamp(2.4rem, 6vw, 4.7rem)",
        fontWeight: 800,
        lineHeight: 1.06,
        letterSpacing: "-0.045em",
      },
      h2: {
        fontSize: "clamp(1.7rem, 4vw, 2.5rem)",
        fontWeight: 750,
        letterSpacing: "-0.035em",
      },
      h3: { fontSize: "1.2rem", fontWeight: 700 },
      button: { textTransform: "none", fontWeight: 700 },
    },
    shape: { borderRadius: 12 },
    components: {
      MuiButton: {
        defaultProps: { disableElevation: true },
        styleOverrides: { root: { minHeight: 42, borderRadius: 9 } },
      },
      MuiCard: {
        defaultProps: { elevation: 0 },
        styleOverrides: {
          root: {
            border: "1px solid",
            borderColor: mode === "dark" ? "#34404f" : "#e1e6ed",
          },
        },
      },
    },
  });
