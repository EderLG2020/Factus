// src/pages/RangeNumerationPage.jsx
import RangeActionsMenu from "@/components/RangeActionsMenu";
import FilterableHeader from "@/components/filters/FilterableHeader";
import TableSpinner from "@/components/TableSpinner";
import useNumberingRanges from "@/hooks/useNumberingRanges";
import { useState } from "react";

export default function RangeNumerationPage() {
  const {
    ranges,
    pagination,
    loading,
    page,
    setPage,
    filters,
    handleFilterChange,
  } = useNumberingRanges({
    id: "",
    document: "",
    resolution_number: "",
    technical_key: "",
    is_active: "",
  });

  const [activeFilter, setActiveFilter] = useState(null);

  const handleCreate = () => {
    alert("Crear nuevo rango");
  };

  const handleEdit = (range) => {
    alert("Editar rango: " + range.prefix);
  };

  const handleDelete = (range) => {
    alert("Eliminar rango: " + range.prefix);
  };

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Rangos de Numeración</h1>
      <button
        onClick={handleCreate}
        className="mb-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
      >
        Crear Rango
      </button>

      <div className="overflow-x-auto shadow rounded-lg">
        <table className="min-w-full border border-gray-200">
          <thead className="bg-gray-100 dark:bg-gray-800">
            <tr>
              <FilterableHeader
                label="ID"
                name="id"
                value={filters.id}
                onChange={handleFilterChange}
                activeFilter={activeFilter}
                setActiveFilter={setActiveFilter}
              />
              <FilterableHeader
                label="Documento"
                name="document"
                value={filters.document}
                onChange={handleFilterChange}
                activeFilter={activeFilter}
                setActiveFilter={setActiveFilter}
              />
              <th className="px-4 py-2">Prefijo</th>
              <th className="px-4 py-2">Desde</th>
              <th className="px-4 py-2">Hasta</th>
              <th className="px-4 py-2">Actual</th>
              <th className="px-4 py-2">Activo</th>
              <th className="px-4 py-2 text-center">Opciones</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <TableSpinner colSpan={8} text="Cargando rangos..." />
            ) : ranges.length === 0 ? (
              <tr>
                <td colSpan="8" className="text-center py-4">No hay rangos</td>
              </tr>
            ) : (
              ranges.map((range) => (
                <tr key={range.id} className="border-t hover:bg-gray-50 dark:hover:bg-gray-900">
                  <td className="px-4 py-2">{range.id}</td>
                  <td className="px-4 py-2">{range.document}</td>
                  <td className="px-4 py-2">{range.prefix}</td>
                  <td className="px-4 py-2">{range.from}</td>
                  <td className="px-4 py-2">{range.to}</td>
                  <td className="px-4 py-2">{range.current}</td>
                  <td className="px-4 py-2">{range.is_active ? "Sí" : "No"}</td>
                  <td className="px-4 py-2 text-center">
                    <RangeActionsMenu
                      range={range}
                      onEdit={handleEdit}
                      onDelete={handleDelete}
                    />
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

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