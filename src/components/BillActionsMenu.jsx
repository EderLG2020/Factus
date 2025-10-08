import { useState, useRef, useEffect } from "react";
import { FiMoreVertical, FiEye, FiFileText, FiTrash2 } from "react-icons/fi";
import { useDispatch } from "react-redux";
import { openModal } from "@/features/modal/modalSlice";
import { hideSpinner, showSpinner } from "@/features/spinner/spinnerSlice";
import BillPreview from "./BillPreview";
import BillDetails from "./BillDetails";
import NotaCreditoForm from "./credit-notes/NotaCreditoForm";
import { deleteFactureNoValidate } from "@/api/factureApi";

export default function BillActionsMenu({ bill }) {
  console.log("Bill ",bill);
  
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);
  const dispatch = useDispatch();

  const handleNotaCredito = () => {
    dispatch(
      openModal({
        title: "Crear Nota de Crédito",
        size: "xl",
        content: <NotaCreditoForm bill={bill} />,
        showActions: false,
      })
    );
    setOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleViewFull = () => {
    dispatch(
      openModal({
        title: "Factura completa",
        size: "2xl",
        content: <BillDetails bill={bill} />,
      })
    );
    setOpen(false);
  };

  const handlePreview = () => {
    dispatch(
      openModal({
        title: "Vista previa de factura",
        size: "xl",
        content: <BillPreview code={bill.number} />,
      })
    );
    setOpen(false);
  };

  const handleDelete = async () => {
    const confirmDelete = confirm(`¿Seguro que deseas eliminar la factura ${bill.number}?`);
    if (!confirmDelete) return;

    try {
      dispatch(showSpinner());
      await deleteFactureNoValidate(bill.number); 
      alert(`Factura ${bill.number} eliminada correctamente `);
    } catch (error) {
      console.error(" Error eliminando factura:", error);
      alert("Error al eliminar la factura. Revisa el log o consola.");
    } finally {
      dispatch(hideSpinner());
      setOpen(false);
    }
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

          <button
            onClick={handlePreview}
            className="flex items-center w-full px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700"
          >
            <FiFileText className="mr-2" /> Visualizar factura
          </button>

          <button
            onClick={handleNotaCredito}
            className="flex items-center w-full px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700"
          >
            <FiFileText className="mr-2" /> Nota de crédito
          </button>

          <button
            onClick={handleDelete}
            className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-red-100 dark:hover:bg-red-700"
          >
            <FiTrash2 className="mr-2" /> Eliminar factura
          </button>
        </div>
      )}
    </div>
  );
}
