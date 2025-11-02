import TextField from "@mui/material/TextField";
import { styled } from "@mui/material";
import { shades } from "../../theme/shades";

interface StyledTextFieldProps {
  inputWidth?: {
    xs?: string;
    sm?: string;
    md?: string;
    lg?: string;
    xl?: string;
  };
}

const StyledTextField = styled(TextField)<StyledTextFieldProps>(
  ({ theme, inputWidth }) => ({
    width: inputWidth?.xl || "100%",
    [theme.breakpoints.down("xl")]: { width: inputWidth?.lg || "100%" },
    [theme.breakpoints.down("lg")]: { width: inputWidth?.md || "100%" },
    [theme.breakpoints.down("md")]: { width: inputWidth?.sm || "100%" },
    [theme.breakpoints.down("sm")]: { width: inputWidth?.xs || "100%" },

    height: "50px",
    backgroundColor: theme.palette.background.default,
    borderRadius: "15px",
    color: theme.palette.text.secondary,
    border: `1.5px solid ${
      theme.palette.mode === "light"
        ? shades.Secondary[200]
        : shades.Secondary[700]
    }`,

    // Hover + Focus state handled here (outer box)
    "&:hover": {
      border: `1.5px solid ${
        theme.palette.mode === "light"
          ? shades.Secondary[900]
          : shades.Secondary[1000]
      }`,
    },
    "&:focus-within": {
      border: `1.5px solid ${
        theme.palette.mode === "light"
          ? shades.Secondary[1000]
          : shades.Secondary[1100]
      }`,
    },

    "& .MuiOutlinedInput-root": {
      borderRadius: "15px",
      width: "100%",
      height: "50px",
      color: theme.palette.text.primary,
      letterSpacing: "0.5px",
      fontWeight: 500,
      paddingRight: "0px",

      // Hide all internal notched outline (avoid double border)
      "& .MuiOutlinedInput-notchedOutline": {
        border: "none !important",
      },

      "&.Mui-disabled": {
        backgroundColor: theme.palette.action.disabledBackground,
        color: theme.palette.text.disabled,
        border: `1px dashed ${theme.palette.divider}`,

        "& .MuiInputBase-input.Mui-disabled": {
          color: theme.palette.text.disabled,
          WebkitTextFillColor: theme.palette.text.disabled, // fixes grey-out issue
        },
      },

      "& input[type=number]": { MozAppearance: "textfield" },
      "& input[type=number]::-webkit-outer-spin-button": {
        WebkitAppearance: "none",
        margin: 0,
      },
      "& input[type=number]::-webkit-inner-spin-button": {
        WebkitAppearance: "none",
        margin: 0,
      },

      "& .MuiOutlinedInput-input::placeholder": {
        fontSize: "15px",
        fontWeight: 600,
        color:
          theme.palette.mode === "light"
            ? theme.palette.primary.dark
            : theme.palette.text.secondary,
        opacity: 1,
      },
    },

    "& .MuiInputAdornment-root svg": {
      fontSize: "27px !important",
      color: theme.palette.secondary.main,
    },

    // Disable default autofill background
    "& input:-webkit-autofill": {
      WebkitBoxShadow: "0 0 0 1000px transparent inset",
      WebkitTextFillColor: theme.palette.primary.contrastText,
      transition: "background-color 5000s ease-in-out 0s",
    },

    // Responsive
    [theme.breakpoints.down("md")]: {
      "& .MuiOutlinedInput-root": {
        height: "37px",
      },
    },
  })
);

export { StyledTextField };
