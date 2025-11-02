import React, { use, type ReactNode } from "react";
import { ThemeProvider as StyledThemeProvider } from "styled-components";
import { CssBaseline, ThemeProvider as MUIThemeProvider } from "@mui/material";
import { LightMode, DarkMode } from "../theme/theme";
import { useSelector } from "react-redux";
import type { RootState } from "../redux/store";

interface ThemeProvider {
  children: ReactNode;
}

const ThemeConfig: React.FC<ThemeProvider> = ({ children }) => {
  const mode = useSelector((state: RootState) => state.theme.mode);

  const theme = mode ? DarkMode : LightMode;
  return (
    <MUIThemeProvider theme={theme}>
      <StyledThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </StyledThemeProvider>
    </MUIThemeProvider>
  );
};

export default ThemeConfig;
