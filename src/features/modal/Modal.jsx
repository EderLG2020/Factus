/* eslint-disable no-unused-vars */
import { useSelector, useDispatch } from "react-redux";
import { closeModal } from "./modalSlice";
import { motion, AnimatePresence } from "framer-motion";

export default function Modal() {
  const modals = useSelector((state) => state.modal.modals);
  const dispatch = useDispatch();

  const sizes = {
    sm: "max-w-sm",
    md: "max-w-md",
    lg: "max-w-3xl",
    xl: "max-w-7xl",
  };

  return (
    <AnimatePresence>
      {modals.map((modal) => (
        <motion.div
          key={modal.order}
          style={{ zIndex: 50 + modal.order }}
          className="fixed inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            key={"modal-content-" + modal.order}
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className={`relative w-full ${sizes[modal.size]} 
              bg-white dark:bg-gray-900/90
              border border-gray-200/40 dark:border-gray-700/40
              rounded-2xl shadow-2xl backdrop-blur-lg p-6
              max-h-[90vh] overflow-y-auto`}
          >
            {/* Botón cerrar */}
            <button
              onClick={() => dispatch(closeModal({ order: modal.order }))}
              className="absolute top-3 right-3 text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-white transition"
            >
              ✕
            </button>

            {/* Título */}
            {modal.title && (
              <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-gray-100">
                {modal.title}
              </h2>
            )}

            {/* Contenido */}
            <div className="mb-4 text-gray-700 dark:text-gray-300">
              {modal.content || <p>No hay contenido</p>}
            </div>

            {/* Acciones */}
            {modal.showActions && (
              <div className="flex justify-end gap-3">
                <button
                  onClick={() => dispatch(closeModal({ order: modal.order }))}
                  className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600  dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-700 transition"
                >
                  Cancelar
                </button>
                {modal.onConfirm && (
                  <button
                    onClick={() => {
                      modal.onConfirm();
                      dispatch(closeModal({ order: modal.order }));
                    }}
                    className="px-4 py-2 rounded-lg bg-gradient-to-r from-purple-600 to-pink-500 text-white font-medium shadow-md hover:shadow-lg hover:scale-105 transition-transform"
                  >
                    Confirmar
                  </button>
                )}
              </div>
            )}
          </motion.div>
        </motion.div>
      ))}
    </AnimatePresence>
  );
}
