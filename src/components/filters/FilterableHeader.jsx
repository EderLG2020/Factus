// src/components/filters/FilterableHeader.jsx
import { useRef } from "react";
import { FiSearch } from "react-icons/fi";
import useClickOutside from "@/hooks/useClickOutside";

export default function FilterableHeader({
  label,
  name,
  value,
  onChange,
  activeFilter,
  setActiveFilter,
}) {
  const ref = useRef(null);

  useClickOutside(ref, () => {
    if (activeFilter === name) setActiveFilter(null);
  });

  const iconClass = value
    ? "text-blue-600 dark:text-blue-400" // si hay filtro
    : "text-gray-500 dark:text-gray-400"; // si no hay filtro

  return (
    <th className="relative px-4 py-2 text-left" ref={ref}>
      <div className="flex items-center gap-2">
        <span>{label}</span>
        <button
          onClick={() =>
            setActiveFilter(activeFilter === name ? null : name)
          }
          className="p-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700"
        >
          <FiSearch className={`w-4 h-4 ${iconClass}`} />
        </button>
      </div>
      {activeFilter === name && (
        <div className="absolute top-full left-0 mt-1 bg-white dark:bg-gray-800 shadow-lg border border-gray-200 dark:border-gray-700 rounded p-2 z-10 w-56">
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e, name)}
            placeholder={`Buscar por ${label.toLowerCase()}`}
            className="w-full px-3 py-2 rounded border border-gray-300 dark:border-gray-600 dark:bg-gray-700"
          />
        </div>
      )}
    </th>
  );
}
