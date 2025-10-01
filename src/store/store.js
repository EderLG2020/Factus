import { configureStore } from "@reduxjs/toolkit";
import modalReducer from "../features/modal/modalSlice";
import alertReducer from "../features/alert/alertSlice";
import loadingReducer from "@/store/loadingSlice";
import spinnerReducer from "@/features/spinner/spinnerSlice";

export const store = configureStore({
  reducer: {
    modal: modalReducer,
    alert: alertReducer,
    loading: loadingReducer,
    spinner: spinnerReducer,
  },
});

export default store;
