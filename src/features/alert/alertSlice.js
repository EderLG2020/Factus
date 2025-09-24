import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  title: "",
  message: "",
  type: "info", // success | error | warning | info
  isVisible: false,
  autoClose: true,
  duration: 4000,
};

const alertSlice = createSlice({
  name: "alert",
  initialState,
  reducers: {
    showAlert: (state, action) => {
      state.title = action.payload.title || "";
      state.message = action.payload.message || "";
      state.type = action.payload.type || "info";
      state.isVisible = true;
      state.autoClose = action.payload.autoClose ?? true;
      state.duration = action.payload.duration || 4000;
    },
    hideAlert: (state) => {
      Object.assign(state, initialState);
    },
  },
});

export const { showAlert, hideAlert } = alertSlice.actions;
export default alertSlice.reducer;
