import React from "react";
import { useTheme } from "@mui/material";
import InputAdornment from "@mui/material/InputAdornment";

// components
import { StyledTextField } from "../styled-component/StyledTextField";
import BoxComponent from "../box/BoxComponent";

interface InputComponentProp {
  iconName?: React.ElementType;
  placeHolder?: string;
  name?: string;
  value?: string | number | undefined | null;
  isInputDisabled?: boolean;
  inputRef?: string;
  onChangeFn?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onKeyDownFnSubmit?: (obj: object) => void;
  inputAdornmentPosition?: "start" | "end";
  inputType?:
    | "text"
    | "password"
    | "email"
    | "checkbox"
    | "file"
    | "search"
    | "number";
  styleObj?: object;
  typographyInput?: string;
  borderNone?: boolean;
  inputWidth?: {
    xs?: string | undefined;
    sm?: string | undefined;
    md?: string | undefined;
    lg?: string | undefined;
    xl?: string | undefined;
  };
}

const InputComponent: React.FC<InputComponentProp> = ({
  name,
  value,
  isInputDisabled,
  onChangeFn,
  onKeyDownFnSubmit,
  placeHolder,
  iconName: Icon,
  inputAdornmentPosition = "start",
  inputType,
  inputWidth,
  styleObj,
}) => {
  const theme = useTheme();

  return (
    <StyledTextField
      name={name}
      value={value}
      onChange={onChangeFn}
      onKeyDown={onKeyDownFnSubmit}
      placeholder={placeHolder}
      disabled={isInputDisabled}
      type={inputType}
      size="medium"
      spellCheck={"true"}
      inputWidth={inputWidth}
      InputProps={{
        [inputAdornmentPosition + "Adornment"]: Icon && ( // ✅ Dynamically add startAdornment or endAdornment
          <InputAdornment position={inputAdornmentPosition}>
            <BoxComponent sxObj={{ display: "flex" }}>
              <Icon sx={{ color: theme.palette.primary.light }} />
            </BoxComponent>
          </InputAdornment>
        ),
      }}
      sx={styleObj}
    />
  );
};

export default InputComponent;
