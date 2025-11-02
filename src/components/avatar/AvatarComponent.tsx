import Avatar from "@mui/material/Avatar";
import React from "react";

interface AvatarComponentProp {
  alt: string;
  src: string;
  styleObj?: object;
}

const AvatarComponent: React.FC<AvatarComponentProp> = ({
  alt,
  src,
  styleObj,
}) => {
  return <Avatar alt={alt} src={src} sx={styleObj} />;
};

export default AvatarComponent;
