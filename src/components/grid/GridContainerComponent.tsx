import React from "react";
import Grid from "@mui/material/Grid";

interface GridContainerProps {
  children: React.ReactNode;
  sxObj?: object;
}

const GridContainerComponent: React.FC<GridContainerProps> = ({
  children,
  sxObj,
}) => {
  return (
    <Grid container sx={sxObj}>
      {children}
    </Grid>
  );
};

export default GridContainerComponent;
