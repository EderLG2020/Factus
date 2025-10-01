import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  modals: [], // Array de modales apilados
};

const modalSlice = createSlice({
  name: "modal",
  initialState,
  reducers: {
    openModal: (state, action) => {
      state.modals.push({
        title: action.payload.title || "",
        content: action.payload.content || null,
        size: action.payload.size || "md",
        onConfirm: action.payload.onConfirm || null,
        showActions: action.payload.showActions || false,
        order: action.payload.order || state.modals.length,
      });
    },
    closeModal: (state, action) => {
      const targetOrder = action.payload?.order;
      if (targetOrder !== undefined) {
        state.modals = state.modals.filter((m) => m.order !== targetOrder);
      } else {
        state.modals.pop();
      }
    },
    closeAllModals: (state) => {
      state.modals = [];
    },
  },
});

export const { openModal, closeModal, closeAllModals } = modalSlice.actions;
export default modalSlice.reducer;
