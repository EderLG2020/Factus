// src/components/range/RangeActionsMenu.jsx
import { useState, useRef } from "react";
import { FiMoreVertical, FiEdit, FiTrash2 } from "react-icons/fi";
import { useDispatch } from "react-redux";
import { openModal } from "@/features/modal/modalSlice";
import useClickOutside from "@/hooks/useClickOutside";

export default function RangeActionsMenu({ range, onEdit, onDelete }) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);
  const dispatch = useDispatch();

  useClickOutside(menuRef, () => setOpen(false));

  const handleView = () => {
    dispatch(
      openModal({
        title: `Rango ${range.prefix}`,
        size: "xl",
        content: (
          <pre className="text-sm bg-gray-100 dark:bg-gray-900 p-4 rounded overflow-x-auto">
            {JSON.stringify(range, null, 2)}
          </pre>
        ),
      })
    );
    setOpen(false);
  };

  return (
    <div className="relative inline-block" ref={menuRef}>
      <button
        onClick={() => setOpen(!open)}
        className="p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700"
      >
        <FiMoreVertical />
      </button>
      {open && (
        <div className="absolute right-0 mt-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded shadow-lg z-20 w-40">
          <button
            onClick={handleView}
            className="flex items-center gap-2 w-full px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-700"
          >
            <FiEdit /> Ver
          </button>
          <button
            onClick={() => {
              onEdit(range);
              setOpen(false);
            }}
            className="flex items-center gap-2 w-full px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-700"
          >
            <FiEdit /> Editar
          </button>
          <button
            onClick={() => {
              onDelete(range);
              setOpen(false);
            }}
            className="flex items-center gap-2 w-full px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 text-red-600"
          >
            <FiTrash2 /> Eliminar
          </button>
        </div>
      )}
    </div>
  );
}
