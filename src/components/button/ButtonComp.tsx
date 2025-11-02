import React from "react";
import { Button, type ButtonProps } from "@mui/material";
import { styled } from "@mui/material/styles";

interface ButtonCompProps extends ButtonProps {
  sxObj?: object;
}

const StyledButton = styled(Button)(({ theme }) => ({
  borderRadius: "10px",
  textTransform: "none",
  fontWeight: 600,
  padding: "10px 20px",
  boxShadow: "none",
  transition: "all 0.3s ease",

  "&:hover": {
    transform: "translateY(-2px)",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
  },

  // Customize variant-based styles
  "&.MuiButton-contained": {
    backgroundColor: theme.palette.primary.main,
    color: "#fff",
    "&:hover": {
      color: "#fff",
      backgroundColor: theme.palette.action.hover,
    },
  },
  "&.MuiButton-outlined": {
    borderColor: theme.palette.primary.main,
    color: theme.palette.primary.main,
    "&:hover": {
      color: theme.palette.primary.contrastText,
      backgroundColor: theme.palette.action.hover,
    },
    "&: focus": {
      backgroundColor: theme.palette.action.focus,
      color:
        theme.palette.mode === "dark"
          ? theme.palette.primary.contrastText
          : theme.palette.primary.contrastText,
    },
  },
}));

export const ButtonComp: React.FC<ButtonCompProps> = ({
  variant = "contained",
  sxObj,
  startIcon,
  endIcon,
  children,
  ...props
}) => {
  return (
    <StyledButton
      variant={variant}
      sx={sxObj}
      startIcon={startIcon}
      endIcon={endIcon}
      {...props}
    >
      {children}
    </StyledButton>
  );
};
