import React from "react";
import StackComponent from "@mui/material/Stack";

interface StackCompProps {
  children: React.ReactNode;
  direction?: "row" | "column" | "row-reverse" | "column-reverse";
  sxObj?: object;
}

const StackComp: React.FC<StackCompProps> = ({
  children,
  direction,
  sxObj,
}) => {
  return (
    <StackComponent direction={direction} sx={sxObj}>
      {children}
    </StackComponent>
  );
};

export default StackComp;
