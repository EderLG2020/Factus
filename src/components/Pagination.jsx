import { motion, AnimatePresence } from "framer-motion";
import { HiChevronLeft, HiChevronRight } from "react-icons/hi";

export default function Pagination({ totalPages, currentPage, setCurrentPage }) {
  if (totalPages <= 1) return null;

  return (
    <motion.div
      className="flex justify-center mt-8 space-x-2"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* Botón Anterior */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
        disabled={currentPage === 1}
        className="px-3 py-1 rounded-lg bg-gray-200 dark:bg-gray-700 
                   text-gray-700 dark:text-gray-200 disabled:opacity-50 flex items-center"
      >
        <HiChevronLeft className="text-xl" />
        <span className="hidden sm:inline">Anterior</span>
      </motion.button>

      {/* Números de página */}
      <AnimatePresence mode="sync">
        {Array.from({ length: totalPages }, (_, i) => (
          <motion.button
            key={i}
            onClick={() => setCurrentPage(i + 1)}
            className={`px-3 py-1 rounded-lg ${
              currentPage === i + 1
                ? "bg-blue-600 text-white"
                : "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200"
            }`}
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.9 }}
            layout
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.2 }}
          >
            {i + 1}
          </motion.button>
        ))}
      </AnimatePresence>

      {/* Botón Siguiente */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
        disabled={currentPage === totalPages}
        className="px-3 py-1 rounded-lg bg-gray-200 dark:bg-gray-700 
                   text-gray-700 dark:text-gray-200 disabled:opacity-50 flex items-center"
      >
        <span className="hidden sm:inline">Siguiente</span>
        <HiChevronRight className="text-xl" />
      </motion.button>
    </motion.div>
  );
}
