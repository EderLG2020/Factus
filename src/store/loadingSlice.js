// src/store/slices/loadingSlice.js
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  show: false,
  message: "Cargando...",
};

const loadingSlice = createSlice({
  name: "loading",
  initialState,
  reducers: {
    showLoading: (state, action) => {
      state.show = true;
      state.message = action.payload || "Cargando...";
    },
    hideLoading: (state) => {
      state.show = false;
      state.message = "Cargando...";
    },
  },
});

export const { showLoading, hideLoading } = loadingSlice.actions;
export default loadingSlice.reducer;
