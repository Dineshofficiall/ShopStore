import React from "react";
import Typography from "@mui/material/Typography";
import type { TypographyProps } from "@mui/material";

interface TypoCompProps {
  variant?: TypographyProps["variant"];
  component?: React.ElementType;
  sxObj?: object;
  handleClick?: () => void;
  children: React.ReactNode;
}

const TypoComp: React.FC<TypoCompProps> = ({
  variant = "body1",
  component = "p",
  sxObj,
  handleClick,
  children,
}) => {
  return (
    <Typography
      variant={variant}
      component={component}
      sx={sxObj}
      onClick={handleClick}
    >
      {children}
    </Typography>
  );
};

export default TypoComp;
