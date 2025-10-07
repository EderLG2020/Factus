import { useState, useRef, useEffect } from "react";
import { FiMoreVertical, FiEye } from "react-icons/fi";
import { useDispatch } from "react-redux";
import { openModal } from "@/features/modal/modalSlice";
import CreditNoteDetails from "./CreditNoteDetails";

export default function CreditNoteActionsMenu({ note }) {
  console.log("CreditNoteActionsMenu",note);
  
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);
  const dispatch = useDispatch();

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleViewFull = () => {
    dispatch(
      openModal({
        title: "Nota de Crédito completa",
        size: "2xl",
        content: <CreditNoteDetails note={note} />,
      })
    );
    setOpen(false);
  };

  return (
    <div className="relative inline-block text-left" ref={menuRef}>
      <button
        onClick={() => setOpen((prev) => !prev)}
        className="p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700"
      >
        <FiMoreVertical />
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 shadow-lg rounded-md z-20">
          <button
            onClick={handleViewFull}
            className="flex items-center w-full px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700"
          >
            <FiEye className="mr-2" /> Ver completo
          </button>
        </div>
      )}
    </div>
  );
}
