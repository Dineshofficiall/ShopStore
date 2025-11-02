import React from "react";

// components
import Chip from "@mui/material/Chip";
import { useTheme } from "@mui/material";
import { shades } from "../../theme/shades";

interface ChipComponentProps {
  label?: string;
  varient?: "filled" | "outlined";
  handleClick: (status: string) => void;
  chipActive?: boolean;
}

const ChipComponent: React.FC<ChipComponentProps> = ({
  label,
  varient,
  handleClick,
  chipActive,
}) => {
  const theme = useTheme();

  return (
    <Chip
      label={label}
      variant={varient}
      onClick={() => handleClick(label || "")}
      sx={{
        fontWeight: 600,
        bgcolor: chipActive ? shades.Primary[1000] : shades.Primary[1200],
        color: chipActive
          ? theme.palette.primary.contrastText
          : theme.palette.secondary.light,
        borderColor: theme.palette.primary.main,
        "&:hover": {
          bgcolor: chipActive ? shades.Primary[900] : shades.Secondary[700],
          cursor: "pointer",
        },
        "&:active": {
          transform: "scale(0.96)",
          bgcolor: `${shades.Primary[600]} !important`,
        },
      }}
    />
  );
};

export default ChipComponent;
