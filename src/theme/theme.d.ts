// src/theme/theme.d.ts
import "@mui/material/styles";

declare module "@mui/material/styles" {
  interface Theme {
    gradient: Record<string, string>;
  }
  interface ThemeOptions {
    gradient?: Record<string, string>;
  }
}
