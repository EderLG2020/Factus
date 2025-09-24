import FilterableHeader from "@/components/filters/FilterableHeader";
import BillActionsMenu from "../BillActionsMenu";
import useBills from "@/hooks/useBills";
import TableSpinner from "@/components/TableSpinner";
import { useState } from "react";

export default function BillsTable() {
  const { bills, pagination, loading, page, setPage, filters, handleFilterChange } = useBills({
    identification: "",
    names: "",
    number: "",
    reference_code: "",
    status: "",
  });

  const [activeFilter, setActiveFilter] = useState(null);

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4"> Módulo de Facturación</h1>

      <div className="overflow-x-auto shadow rounded-lg">
        <table className="min-w-full border border-gray-200">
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
              <th className="px-4 py-2">Total</th>
              <FilterableHeader
                label="Estado"
                name="status"
                value={filters.status}
                onChange={(e, name) => handleFilterChange(name, e.target.value)}
                activeFilter={activeFilter}
                setActiveFilter={setActiveFilter}
              />
              <th className="px-4 py-2">Fecha</th>
              <th className="px-4 py-2 text-center">Opciones</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <TableSpinner colSpan={9} text="Cargando facturas..." />
            ) : bills.length === 0 ? (
              <tr>
                <td colSpan="9" className="text-center py-4">
                  No hay facturas
                </td>
              </tr>
            ) : (
              bills.map((bill) => (
                <tr key={bill.number} className="border-t hover:bg-gray-50 dark:hover:bg-gray-900">
                  <td className="px-4 py-2">{bill.number}</td>
                  <td className="px-4 py-2">{bill.names}</td>
                  <td className="px-4 py-2">{bill.identification}</td>
                  <td className="px-4 py-2">{bill.reference_code}</td>
                  <td className="px-4 py-2 font-bold">{bill.total}</td>
                  <td className="px-4 py-2">
                    {bill.status === "accepted" ? (
                      <span className="px-2 py-1 rounded bg-green-100 text-green-800 text-sm">
                        Aceptada
                      </span>
                    ) : (
                      <span className="px-2 py-1 rounded bg-red-100 text-red-800 text-sm">
                        {bill.status}
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-2">{new Date(bill.created_at).toLocaleString()}</td>
                  <td className="px-4 py-2 text-center">
                    <BillActionsMenu bill={bill} />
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
