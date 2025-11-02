import React, { useState } from "react";
import { useTheme } from "@mui/material";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import BoxComponent from "../box/BoxComponent";

interface DropDownCellProps {
  value?: string;
  options?: string[];
  fullWidth?: boolean;
  sxObj?: object;
}

const DropDownCell: React.FC<DropDownCellProps> = ({
  value,
  options,
  fullWidth,
  sxObj,
}) => {
  const theme = useTheme();
  const [open, setOpen] = useState(false);
  const [dropDownData, setDropDown] = useState(value || "DropDown");

  const handleSetDropDownValue = (dropDownValue: string) => {
    setDropDown(dropDownValue);
  };

  return (
    <BoxComponent>
      <Select
        open={open}
        onOpen={() => setOpen(true)}
        onClose={() => setOpen(false)}
        onChange={(event) => handleSetDropDownValue(event.target.value)}
        value={dropDownData}
        fullWidth={fullWidth}
        size="medium"
        sx={{
          fontSize: "15px",
          fontWeight: 500,
          padding: 0,
          ...sxObj,
          "&:focus": { outline: "none" },
          "& .MuiOutlinedInput-notchedOutline": { border: "none" },
          "&:hover .MuiOutlinedInput-notchedOutline": { border: "none" },
        }}
        MenuProps={{
          PaperProps: {
            sx: {
              borderRadius: 6,
              boxShadow: 4,
              backgroundColor:
                theme.palette.mode === "light"
                  ? theme.palette.background.paper
                  : theme.palette.background.default,
            },
          },
        }}
      >
        {options?.map((option: string, index: number) => (
          <MenuItem
            key={index}
            value={option}
            sx={{
              p: 1.5,
              fontSize: "15px",
              borderRadius: 3,
              "&.Mui-selected": {
                backgroundColor: theme.palette.primary.light,
                color:
                  theme.palette.mode === "light"
                    ? theme.palette.primary.dark
                    : theme.palette.primary.contrastText,
              },
              "&.Mui-selected:hover": {
                backgroundColor: theme.palette.primary.main,
              },
            }}
          >
            {option}
          </MenuItem>
        ))}
      </Select>
    </BoxComponent>
  );
};

export default DropDownCell;
