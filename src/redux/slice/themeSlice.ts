import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

const initialState = {
  mode: false,
};

export const themeSlice = createSlice({
  name: "theme",
  initialState,
  reducers: {
    toggleMode: (state, action: PayloadAction<boolean>) => {
      state.mode = action.payload;
    },
  },
});

export const { toggleMode } = themeSlice.actions;
export default themeSlice.reducer;
