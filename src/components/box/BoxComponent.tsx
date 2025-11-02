import { Box } from "@mui/material";
import React from "react";

interface BoxComponentProp {
  children?: React.ReactNode;
  sxObj?: object;
  onClick?: React.MouseEventHandler<HTMLDivElement>;
}

const BoxComponent: React.FC<BoxComponentProp> = ({
  children,
  sxObj,
  onClick,
}) => {
  return (
    <Box sx={sxObj} onClick={onClick}>
      {children}
    </Box>
  );
};

export default BoxComponent;
