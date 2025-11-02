import { alpha } from "@mui/material";
import { colorPalette } from "./palette";

type Shade = {
  main: string;
  light?: string;
  dark?: string;
  contrastText?: string;
  [key: number]: string;
};

type Shades = {
  Primary: Shade;
  Secondary: Shade;
  Error: Shade;
  Success: Shade;
  Info: Shade;
  Warning: Shade;
  Neutrals: Shade;
  action: {
    selected: string;
    disabled: string;
    disabledBackground: string;
    focus: string;
  };
};

export const shades: Shades = {
  Primary: {
    main: "#634C9F", // your core purple
    light: "#958AF8",
    dark: "#2A2450", // darkest tone adjusted
    contrastText: "#ffffff",

    50: "#F3F4F6",
    100: "#F2EFFE",
    200: "#E0DBFD",
    300: "#C9C0FB",
    400: "#B0A4FA",
    500: "#9788F8",
    600: "#7E6CF7",
    700: "#6C5AD9",
    800: "#5A49B7",
    900: "#4A3D96",
    1000: "#3C3370",
    1100: "#2e3036",
    1200: "#26272c",
    1300: "#1f2024",
    1400: "#18191c", // max dark
  },

  Secondary: {
    main: "#26A69A", // your core teal
    light: "#64D8CB",
    dark: "#00796B",
    contrastText: "#ffffff",

    // Custom gradient: light → dark (1400 darkest = #004D40)
    50: "#d6ebea",
    100: "#CCECEA",
    200: "#B8E6E3",
    300: "#A3DFDB",
    400: "#8FD9D4",
    500: "#7AD3CC",
    600: "#66CCC5",
    700: "#52C6BD",
    800: "#3DBFB6",
    900: "#29B9AE",
    1000: "#1CA89C",
    1100: "#159386",
    1200: "#0E7E71",
    1300: "#07695C",
    1400: "#004D40", // darkest tone
  },

  Error: {
    main: colorPalette.Error,
    100: "#FDEAEA",
    200: "#FACDCD",
    300: "#F7AFAF",
    400: "#F38181",
    500: "#EF5350",
    600: "#E53935", // base
    700: "#D32F2F",
    800: "#C62828",
    900: "#B71C1C",
    1000: "#9A1414",
    1100: "#7C0F0F",
    1200: "#5E0A0A",
    1300: "#400606",
    1400: "#220202",
  },
  Success: {
    main: colorPalette.Success,
    100: "#dcfce7",
    200: "#bbf7d0",
    300: "#86efac",
    400: "#4ade80",
    500: "#22c55e",
    600: "#16a34a",
    700: "#15803d",
    800: "#166534",
    900: "#14532d",
    1000: "#13411a",
    1100: "#122e16",
    1200: "#111b12",
    1300: "#101210",
    1400: "#0f0f0f",
  },
  Info: {
    main: colorPalette.Info,
    100: "#cffafe",
    200: "#a5f3fc",
    300: "#67e8f9",
    400: "#22d3ee",
    500: "#06b6d4",
    600: "#0891b2",
    700: "#0e7490",
    800: "#155e75",
    900: "#164e63",
    1000: "#173f59",
    1100: "#182f4e",
    1200: "#191f43",
    1300: "#1a1e39",
    1400: "#1a1a30",
  },
  Warning: {
    main: colorPalette.Warning,
    100: "#fef3c7",
    200: "#fde68a",
    300: "#fcd34d",
    400: "#fbbf24",
    500: "#f59e0b",
    600: "#eab308",
    700: "#ca8a04",
    800: "#a16207",
    900: "#854d0e",
    1000: "#713f12",
    1100: "#5c2e13",
    1200: "#481a0e",
    1300: "#311407",
    1400: "#1f0a03",
  },
  Neutrals: {
    main: "#030712",
    100: "#FFFFFF",
    200: "#F5F5F5",
    300: "#E5E5E5",
    400: "#D4D4D4",
    500: "#A3A3A3",
    600: "#737373",
    700: "#525252",
    800: "#404040",
    900: "#262626",
    1000: "#171717",
    1100: "#0F0F0F",
    1200: "#050505",
    1300: "#030303",
    1400: "#030712",
  },
  action: {
    selected: alpha("#737373", 0.16),
    disabled: alpha("#737373", 0.5),
    disabledBackground: alpha("#737373", 0.24),
    focus: alpha("#737373", 0.24),
  },
};
