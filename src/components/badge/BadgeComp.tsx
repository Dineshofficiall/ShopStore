import React from "react";
import IconButton from "@mui/material/IconButton";
import Badge from "@mui/material/Badge";
import { useTheme } from "@mui/material";

interface BadgeCompProps {
  handleClick: () => void;
  children: React.ReactNode;
  badgeCount?: number;
}

export const BadgeComp: React.FC<BadgeCompProps> = ({
  handleClick,
  children,
  badgeCount,
}) => {
  const theme = useTheme();
  return (
    <IconButton aria-label="cart" onClick={handleClick}>
      <Badge
        badgeContent={badgeCount}
        color="secondary"
        sx={{
          ".MuiBadge-badge": {
            display: badgeCount ?? "none",
            bgcolor: theme.palette.error.main,
            fontSize: "10px",
            fontWeight: 600,
          },
        }}
      >
        {children}
      </Badge>
    </IconButton>
  );
};
