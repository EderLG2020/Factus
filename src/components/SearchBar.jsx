import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FiSearch } from "react-icons/fi"; // ícono de lupa
import useDebounce from "@/hooks/useDebounce";

export default function SearchBar({ search, setSearch, setCurrentPage }) {
  const [localSearch, setLocalSearch] = useState(search);
  const debouncedSearch = useDebounce(localSearch, 500);

  // cuando el valor debounced cambia → actualizamos el estado real
  useEffect(() => {
    setSearch(debouncedSearch);
    setCurrentPage(1);
  }, [debouncedSearch, setSearch, setCurrentPage]);

  return (
    <motion.div
      className="max-w-md mx-auto mb-6 relative"
      initial={{ opacity: 0, y: -15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* ícono dentro del input */}
      <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-lg" />

      <motion.input
        type="text"
        placeholder="Buscar productos..."
        value={localSearch}
        onChange={(e) => setLocalSearch(e.target.value)}
        className="w-full p-3 pl-10 rounded-xl border border-gray-300 dark:border-gray-700 
                   bg-white dark:bg-[#1e293b] text-gray-900 dark:text-gray-200 
                   placeholder-gray-400 focus:ring-2 focus:ring-blue-500 outline-none"
        whileFocus={{ scale: 1.03, boxShadow: "0 0 12px rgba(59,130,246,0.5)" }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      />
    </motion.div>
  );
}
