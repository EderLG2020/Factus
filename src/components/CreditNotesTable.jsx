import FilterableHeader from "@/components/filters/FilterableHeader";
import useCreditNotes from "@/hooks/useCreditNotes";
import TableSpinner from "@/components/TableSpinner";
import { useState } from "react";
import { Plus } from "lucide-react";
import { openModal } from "@/features/modal/modalSlice";
import CreditNoteForm from "@/components/CreditNoteForm";
import { useDispatch } from "react-redux";
import CreditNoteActionsMenu from "@/components/CreditNoteActionsMenu";

export default function CreditNotesTable() {
  const { notes, pagination, loading, page, setPage, filters, handleFilterChange } = useCreditNotes(
    {
      identification: "",
      names: "",
      number: "",
      reference_code: "",
      status: "",
    }
  );

  const [activeFilter, setActiveFilter] = useState(null);
  const dispatch = useDispatch();

  const handleNuevaNota = () => {
    dispatch(
      openModal({
        title: "Nueva Nota de Crédito",
        size: "xl",
        content: <CreditNoteForm />,
        showActions: false,
        order: 0,
      })
    );
  };

  return (
    <div className="pt-6">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-xl font-bold">Notas de Crédito</h1>
        <button
          onClick={handleNuevaNota}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 active:scale-95 transition"
        >
          <Plus size={18} />
          Nueva Nota
        </button>
      </div>

      {/* Tabla para desktop */}
      <div className="overflow-x-auto shadow rounded-lg hidden sm:block">
        <table className="min-w-full border border-gray-200 table-auto">
          <thead className="bg-gray-100 dark:bg-gray-800">
            <tr>
              <FilterableHeader
                label="Número"
                name="number"
                value={filters.number}
                onChange={(e, name) => handleFilterChange(name, e.target.value)}
                activeFilter={activeFilter}
                setActiveFilter={setActiveFilter}
              />
              <FilterableHeader
                label="Cliente"
                name="names"
                value={filters.names}
                onChange={(e, name) => handleFilterChange(name, e.target.value)}
                activeFilter={activeFilter}
                setActiveFilter={setActiveFilter}
              />
              <FilterableHeader
                label="Identificación"
                name="identification"
                value={filters.identification}
                onChange={(e, name) => handleFilterChange(name, e.target.value)}
                activeFilter={activeFilter}
                setActiveFilter={setActiveFilter}
              />
              <FilterableHeader
                label="Referencia"
                name="reference_code"
                value={filters.reference_code}
                onChange={(e, name) => handleFilterChange(name, e.target.value)}
                activeFilter={activeFilter}
                setActiveFilter={setActiveFilter}
              />
              <th className="px-4 py-2 hidden sm:table-cell">Total</th>
              <FilterableHeader
                label="Estado"
                name="status"
                value={filters.status}
                onChange={(e, name) => handleFilterChange(name, e.target.value)}
                activeFilter={activeFilter}
                setActiveFilter={setActiveFilter}
              />
              <th className="px-4 py-2 hidden md:table-cell">Fecha</th>
              <th className="px-4 py-2 text-center">Opciones</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <TableSpinner colSpan={9} text="Cargando notas de crédito..." />
            ) : notes.length === 0 ? (
              <tr>
                <td colSpan="9" className="text-center py-4">
                  No hay notas de crédito
                </td>
              </tr>
            ) : (
              notes.map((note) => (
                <tr key={note.number} className="border-t hover:bg-gray-50 dark:hover:bg-gray-900">
                  <td className="px-4 py-2">{note.number}</td>
                  <td
                    className="px-4 py-2 max-w-xs"
                    title={note.names || note.graphic_representation_name}
                  >
                    {(note.names || note.graphic_representation_name).length > 20
                      ? (note.names || note.graphic_representation_name).slice(0, 20) + "..."
                      : note.names || note.graphic_representation_name}
                  </td>

                  <td className="px-4 py-2 max-w-xs truncate">{note.identification}</td>
                  <td className="px-4 py-2 max-w-xs truncate" title={note.reference_code}>
                    {note.reference_code.length > 14
                      ? note.reference_code.slice(0, 14) + "..."
                      : note.reference_code}
                  </td>
                  <td className="px-4 py-2 font-bold hidden sm:table-cell">{note.total}</td>
                  <td className="px-4 py-2">
                    {note.status === 1 ? (
                      <span className="px-2 py-1 rounded bg-green-100 text-green-800 text-sm">
                        Activo
                      </span>
                    ) : (
                      <span className="px-2 py-1 rounded bg-red-100 text-red-800 text-sm">
                        Inactivo
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-2 hidden md:table-cell">{note.created_at}</td>
                  <td className="px-4 py-2 text-center">
                    <CreditNoteActionsMenu note={note} />
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Responsive cards para móvil */}
      <div className="sm:hidden space-y-4">
        {loading ? (
          <TableSpinner colSpan={1} text="Cargando notas de crédito..." />
        ) : notes.length === 0 ? (
          <p className="text-center py-4">No hay notas de crédito</p>
        ) : (
          notes.map((note) => (
            <div
              key={note.number}
              className="bg-white dark:bg-gray-800 shadow rounded-lg p-4 space-y-2"
            >
              <div className="flex justify-between">
                <span className="font-semibold">Número:</span>
                <span>{note.number}</span>
              </div>

              <div className="flex justify-between">
                <span className="font-semibold">Cliente:</span>
                <span title={note.names || note.graphic_representation_name}>
                  {(note.names || note.graphic_representation_name).length > 20
                    ? (note.names || note.graphic_representation_name).slice(0, 20) + "..."
                    : note.names || note.graphic_representation_name}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="font-semibold">Identificación:</span>
                <span className="truncate max-w-xs">{note.identification}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold">Referencia:</span>
                <span className="truncate max-w-xs">{note.reference_code}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold">Total:</span>
                <span>{note.total}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold">Estado:</span>
                <span>
                  {note.status === 1 ? (
                    <span className="px-2 py-1 rounded bg-green-100 text-green-800 text-sm">
                      Activo
                    </span>
                  ) : (
                    <span className="px-2 py-1 rounded bg-red-100 text-red-800 text-sm">
                      Inactivo
                    </span>
                  )}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold">Fecha:</span>
                <span>{note.created_at}</span>
              </div>
              <div className="flex justify-end">
                <CreditNoteActionsMenu note={note} />
              </div>
            </div>
          ))
        )}
      </div>

      {/* Paginación */}
      {pagination && (
        <div className="flex justify-between items-center mt-4">
          <button
            className="px-3 py-2 rounded bg-gray-200 dark:bg-gray-700 disabled:opacity-50"
            disabled={page <= 1 || loading}
            onClick={() => setPage((p) => p - 1)}
          >
            ← Anterior
          </button>
          <span>
            Página {pagination.current_page} de {pagination.last_page}
          </span>
          <button
            className="px-3 py-2 rounded bg-gray-200 dark:bg-gray-700 disabled:opacity-50"
            disabled={page >= pagination.last_page || loading}
            onClick={() => setPage((p) => p + 1)}
          >
            Siguiente →
          </button>
        </div>
      )}
    </div>
  );
}
