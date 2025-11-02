import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../redux/store";
import { toggleMode } from "../redux/slice/themeSlice";

export const nav = () => {
  const theme = useSelector((state: RootState) => state.theme.mode);
  const dispatch = useDispatch<AppDispatch>();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [mobileSearchBarOpen, setMobileSearchBarOpen] = useState(false);

  const toggleDrawer = (open: boolean) => () => setDrawerOpen(open);
  const toggleMobileSearchBar = () => setMobileSearchBarOpen((prev) => !prev);
  const toggleTheme = () => {
    dispatch(toggleMode(!theme));
  };

  return {
    drawerOpen,
    mobileSearchBarOpen,
    theme,
    toggleDrawer,
    toggleMobileSearchBar,
    toggleTheme,
  };
};
