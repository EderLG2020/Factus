/* eslint-disable no-unused-vars */
// src/components/SpinnerOverlay.jsx
import { useSelector } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";
import SpinnerBig from "./SpinnerBig";

export default function SpinnerOverlay() {
  const { show, message } = useSelector((state) => state.loading);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 flex flex-col items-center justify-center 
                     bg-black/60 backdrop-blur-sm z-[9999]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <SpinnerBig size="lg" color="white" />
          <p className="mt-4 text-white text-lg font-medium">{message}</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
