/* eslint-disable no-unused-vars */
// src/components/SpinnerOverlay.jsx
import { useSelector } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";
import SpinnerBig from "./SpinnerBig";

export default function SpinnerOverlay() {
  const { isLoading } = useSelector((state) => state.spinner);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          className="fixed inset-0 flex flex-col items-center justify-center 
                     bg-black/60 backdrop-blur-sm z-[9999]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <SpinnerBig size="w-14 h-14" color="border-t-4 border-white" />
          <p className="mt-4 text-white text-lg font-medium">Cargando...</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

