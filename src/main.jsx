import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import Modal from "./features/modal/Modal.jsx";
import Alert from "./features/alert/Alert.jsx";
import { Provider } from "react-redux";
import store from "./store/store.js";
import SpinnerOverlay from "./features/spinner/SpinnerOverlay";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>
      <App />
      <Modal />
      <Alert />
      <SpinnerOverlay /> 
    </Provider>
  </StrictMode>
);
