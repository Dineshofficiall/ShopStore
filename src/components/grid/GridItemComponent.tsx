import React from "react";
import Grid from "@mui/material/Grid";

interface GridItemProps {
  children: React.ReactNode;
  sxObj?: object;
  sizingProp?: {
    xs?: number;
    sm?: number;
    md?: number;
    lg?: number;
    xl?: number;
  };
}

const GridItemComponent: React.FC<GridItemProps> = ({
  children,
  sxObj,
  sizingProp,
}) => {
  return (
    <Grid size={sizingProp} sx={sxObj}>
      {children}
    </Grid>
  );
};

export default GridItemComponent;
