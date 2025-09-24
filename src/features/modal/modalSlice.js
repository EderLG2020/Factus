import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  isOpen: false,
  title: "",
  content: null,
  size: "md", // sm | md | lg | xl
  onConfirm: null,
  showActions: false,
};

const modalSlice = createSlice({
  name: "modal",
  initialState,
  reducers: {
    openModal: (state, action) => {
      state.isOpen = true;
      state.title = action.payload.title || "";
      state.content = action.payload.content || null;
      state.size = action.payload.size || "md";
      state.onConfirm = action.payload.onConfirm || null;
      state.showActions = action.payload.showActions || false;
    },
    closeModal: (state) => {
      Object.assign(state, initialState); // resetea todo
    },
  },
});

export const { openModal, closeModal } = modalSlice.actions;
export default modalSlice.reducer;
