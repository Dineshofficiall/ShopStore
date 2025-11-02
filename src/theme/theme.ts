import { alpha, createTheme, type ThemeOptions } from "@mui/material";
import { shades } from "./shades";

const LightMode = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: shades.Primary.main,
      light: shades.Primary[400],
      dark: shades.Primary[1300],
      contrastText: "#fff",
    },
    secondary: {
      main: shades.Secondary.main,
      light: shades.Secondary[400],
      dark: shades.Secondary[1300],
      contrastText: "#fff",
    },
    success: {
      main: shades.Success.main,
      light: shades.Success[500],
      dark: shades.Success[1300],
      contrastText: "#fff",
    },
    info: {
      main: shades.Info.main,
      light: shades.Info[400],
      dark: shades.Info[1300],
      contrastText: "#fff",
    },
    warning: {
      main: shades.Warning.main,
      light: shades.Warning[100],
      dark: shades.Warning[900],
      contrastText: "#fff",
    },
    error: {
      main: shades.Error.main,
      light: shades.Error[400],
      dark: shades.Error[800],
      contrastText: "#fff",
    },
    text: {
      primary: shades.Neutrals[1400],
      secondary: shades.Neutrals[1200],
      disabled: shades.Neutrals[900],
    },
    background: {
      paper: shades.Neutrals[300],
      default: shades.Neutrals[200], // Set to light neutral instead of secondary for clarity
    },
    action: {
      active: shades.Neutrals[600],
      disabled: "#1d3b29",
      disabledBackground: shades.action.disabledBackground,
      hover: alpha(shades.Primary[900], 0.6),
      selected: shades.action.selected,
      focus: alpha(shades.Primary[800], 0.7),
    },
  },
  gradient: {
    primary: `linear-gradient(to right, ${shades.Primary[1100]}, ${shades.Primary[1200]})`,
    secondary: `linear-gradient(to right, ${shades.Secondary[100]}, ${shades.Secondary[500]})`,
    info: `linear-gradient(to right, ${shades.Info[100]}, ${shades.Info[500]})`,
    success: `linear-gradient(to right, ${shades.Success[100]}, ${shades.Success[500]})`,
    warning: `linear-gradient(to right, ${shades.Warning[100]}, ${shades.Warning[500]})`,
    error: `linear-gradient(to right, ${shades.Error[100]}, ${shades.Error[500]})`,
  },
} as ThemeOptions & {
  gradient?: Record<string, string>;
});

const DarkMode = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: shades.Primary[800],
      light: shades.Primary[400],
      dark: shades.Primary[1000],
      contrastText: "#ffffff",
    },
    secondary: {
      main: shades.Secondary[600],
      light: shades.Secondary[400],
      dark: shades.Secondary[1200],
      contrastText: "#ffffff",
    },
    success: {
      main: shades.Success[500],
      light: shades.Success[300],
      dark: shades.Success[800],
      contrastText: "#ffffff",
    },
    info: {
      main: shades.Info[400],
      light: shades.Info[300],
      dark: shades.Info[800],
      contrastText: "#ffffff",
    },
    warning: {
      main: shades.Warning[400],
      light: shades.Warning[300],
      dark: shades.Warning[800],
      contrastText: "#ffffff",
    },
    error: {
      main: shades.Error[400],
      light: shades.Error[300],
      dark: shades.Error[800],
      contrastText: "#ffffff",
    },

    text: {
      primary: shades.Neutrals[200],
      secondary: shades.Neutrals[400],
      disabled: alpha(shades.Neutrals[500], 0.5),
    },

    background: {
      default: shades.Primary[1300],
      paper: shades.Primary[1200],
    },

    action: {
      active: shades.Neutrals[200],
      hover: alpha(shades.Primary[900], 0.4),
      selected: alpha(shades.Primary[400], 0.16),
      disabled: alpha(shades.Neutrals[500], 0.3),
      disabledBackground: alpha(shades.Neutrals[700], 0.12),
      focus: alpha(shades.Primary[400], 0.7),
    },
  },

  gradient: {
    primary: `linear-gradient(to right, ${shades.Primary[700]}, ${shades.Primary[1000]})`,
    secondary: `linear-gradient(to right, ${shades.Secondary[500]}, ${shades.Secondary[900]})`,
    success: `linear-gradient(to right, ${shades.Success[400]}, ${shades.Success[900]})`,
    info: `linear-gradient(to right, ${shades.Info[400]}, ${shades.Info[900]})`,
    warning: `linear-gradient(to right, ${shades.Warning[400]}, ${shades.Warning[900]})`,
    error: `linear-gradient(to right, ${shades.Error[400]}, ${shades.Error[900]})`,
  },
} as ThemeOptions & {
  gradient?: Record<string, string>;
  text?: Record<string, string>;
});

export { LightMode, DarkMode };
