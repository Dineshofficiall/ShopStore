import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface Address {
  id: string;
  address: string;
  pincode: string;
  landmark: string;
  type: string;
}

interface UserSlice {
  id: string;
  role: string;
  name: string;
  mail: string;
  phoneNumber: string;
  address: Address[];
}

const initialState: UserSlice = {
  id: "",
  role: "",
  name: "",
  mail: "",
  phoneNumber: "",
  address: [],
};

export const userSlice = createSlice({
  name: "userSlice",
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<UserSlice>) => {
      state.id = action.payload.id;
      state.role = action.payload.role;
      state.name = action.payload.name;
      state.mail = action.payload.mail;
      state.phoneNumber = action.payload.phoneNumber;
      state.address = action.payload.address;
    },
    updateUser: (state, action: PayloadAction<Partial<UserSlice>>) => {
      Object.assign(state, action.payload);
    },
    logoutUser: () => initialState,
  },
});

export const { setUser } = userSlice.actions;
export default userSlice.reducer;
