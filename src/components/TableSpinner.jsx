import { FaSpinner } from "react-icons/fa";

export default function TableSpinner({ colSpan = 1, text = "Cargando..." }) {
  return (
    <tr>
      <td colSpan={colSpan} className="py-6 text-center">
        <div className="flex justify-center items-center gap-3">
          <FaSpinner className="animate-spin text-blue-600 text-xl" />
          <span>{text}</span>
        </div>
      </td>
    </tr>
  );
}
