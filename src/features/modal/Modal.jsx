import { useSelector, useDispatch } from "react-redux";
import { closeModal } from "./modalSlice";
import { motion, AnimatePresence } from "framer-motion";

export default function Modal() {
  const { isOpen, title, content, size, onConfirm, showActions } = useSelector(
    (state) => state.modal
  );
  const dispatch = useDispatch();

  const sizes = {
    sm: "max-w-sm",
    md: "max-w-md",
    lg: "max-w-3xl",
    xl: "max-w-7xl",
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm z-50 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            key="modal-content"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className={`relative w-full ${sizes[size]} 
              bg-white/80 dark:bg-gray-900/90
              border border-gray-200/40 dark:border-gray-700/40
              rounded-2xl shadow-2xl backdrop-blur-lg p-6 transition-colors`}
          >
            {/* Botón cerrar */}
            <button
              onClick={() => dispatch(closeModal())}
              className="absolute top-3 right-3 text-gray-500 dark:text-gray-400 
                         hover:text-gray-800 dark:hover:text-white transition"
            >
              ✕
            </button>

            {/* Título */}
            {title && (
              <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-gray-100">
                {title}
              </h2>
            )}

            {/* Contenido */}
            <div className="mb-4 text-gray-700 dark:text-gray-300">
              {content || <p>No hay contenido</p>}
            </div>

            {/* Acciones */}
            {showActions && (
              <div className="flex justify-end gap-3">
                <button
                  onClick={() => dispatch(closeModal())}
                  className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 
                             bg-gray-100 dark:bg-gray-800 
                             text-gray-700 dark:text-gray-200 
                             hover:bg-gray-200 dark:hover:bg-gray-700 transition"
                >
                  Cancelar
                </button>
                <button
                  onClick={() => {
                    if (onConfirm) onConfirm();
                    dispatch(closeModal());
                  }}
                  className="px-4 py-2 rounded-lg 
                             bg-gradient-to-r from-purple-600 to-pink-500 
                             text-white font-medium 
                             shadow-md hover:shadow-lg hover:scale-105 
                             transition-transform"
                >
                  Confirmar
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
