import FilterableHeader from "@/components/filters/FilterableHeader";
import BillActionsMenu from "../BillActionsMenu";
import useBills from "@/hooks/useBills";
import TableSpinner from "@/components/TableSpinner";
import { useState } from "react";
import { Plus } from "lucide-react";
import { openModal } from "@/features/modal/modalSlice";
import FacturaForm from "@/components/FacturaForm";
import data from "@/data/data";
import { useDispatch } from "react-redux";
// import NotaCreditoForm from "../credit-notes/NotaCreditoForm";
import { showSpinner, hideSpinner } from "@/features/spinner/spinnerSlice";
import { getNumberingRanges } from "@/api/factureApi";
import { ChevronRight } from "lucide-react";
import { ChevronLeft } from "lucide-react";

export default function BillsTable() {
  const { bills, pagination, loading, page, setPage, filters, handleFilterChange } = useBills({
    identification: "",
    names: "",
    number: "",
    reference_code: "",
    status: "",
  });

  const [activeFilter, setActiveFilter] = useState(null);

  const dispatch = useDispatch();

  const handleNuevaFactura = async () => {
    try {
      dispatch(showSpinner());

      const response = await getNumberingRanges();
      const numberingRanges = response.data ? response.data : response;

      dispatch(
        openModal({
          title: "Nueva Factura",
          size: "xl",
          content: (
            <FacturaForm
              products={[]}
              customersData={data.customers}
              numberingRanges={numberingRanges}
              measurement_units={data.measurement_units}
              tributes={data.tributes}
              code_form_payment={data.code_form_payment}
              code_payment={data.code_payment}
              code_recharge_descuent={data.code_recharge_descuent}
              onSubmit={(data) => console.log("JSON a enviar:", data)}
            />
          ),
          showActions: false,
          order: 0,
        })
      );
    } catch (error) {
      console.error("Error cargando datos para nueva factura:", error);
      alert("Error cargando datos iniciales.");
    } finally {
      // 📴 Oculta el spinner
      dispatch(hideSpinner());
    }
  };

  return (
    <div className="pt-6">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-xl font-bold">Módulo de Facturación</h1>

        <button
          onClick={handleNuevaFactura}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 active:scale-95 transition"
        >
          <Plus size={18} />
          Nueva Factura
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
                  <td className="px-4 py-2 max-w-xs truncate" title={bill.names}>
                    {bill.names?.length > 14 ? bill.names.slice(0, 14) + "..." : bill.names || ""}
                  </td>

                  <td className="px-4 py-2 max-w-xs truncate">{bill.identification}</td>
                  <td className="px-4 py-2 max-w-xs truncate" title={bill.reference_code}>
                    {bill.reference_code.length > 14
                      ? bill.reference_code.slice(0, 14) + "..."
                      : bill.reference_code}
                  </td>

                  <td className="px-4 py-2 font-bold hidden sm:table-cell">{bill.total}</td>
                  <td className="px-4 py-2">
                    {bill.status === 1 ? (
                      <span className="px-2 py-1 rounded bg-green-100 text-green-800 text-sm">
                        Activo
                      </span>
                    ) : (
                      <span className="px-2 py-1 rounded bg-red-100 text-red-800 text-sm">
                        Inactivo
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-2 hidden md:table-cell">{bill.created_at}</td>

                  <td className="px-4 py-2 text-center">
                    <BillActionsMenu bill={bill} />
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Version responsive tipo "cards" para móvil */}
      <div className="sm:hidden space-y-4">
        {loading ? (
          <TableSpinner colSpan={1} text="Cargando facturas..." />
        ) : bills.length === 0 ? (
          <p className="text-center py-4">No hay facturas</p>
        ) : (
          bills.map((bill) => (
            <div
              key={bill.number}
              className="bg-white dark:bg-gray-800 shadow rounded-lg p-4 space-y-2"
            >
              <div className="flex justify-between">
                <span className="font-semibold">Número:</span>
                <span>{bill.number}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold">Cliente:</span>
                <span className="truncate max-w-xs">{bill.names}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold">Identificación:</span>
                <span className="truncate max-w-xs">{bill.identification}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold">Referencia:</span>
                <span className="truncate max-w-xs">{bill.reference_code}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold">Total:</span>
                <span>{bill.total}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold">Estado:</span>
                <span>
                  {bill.status === 1 ? (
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
                <span>{new Date(bill.created_at).toLocaleString()}</span>
              </div>
              <div className="flex justify-end">
                <BillActionsMenu bill={bill} />
              </div>
            </div>
          ))
        )}
      </div>

      {/* Paginación */}
      {pagination && (
        <div className="flex justify-between items-center mt-6 w-full">
          {/* Botón anterior */}
          <button
            className="flex items-center gap-1 px-3 py-2 rounded bg-gray-200 dark:bg-gray-700 
                 disabled:opacity-50 hover:bg-gray-300 dark:hover:bg-gray-600 transition"
            disabled={page <= 1 || loading}
            onClick={() => setPage((p) => p - 1)}
          >
            <ChevronLeft size={18} />
            <span className="hidden sm:inline">Anterior</span>
          </button>

          {/* Texto centrado */}
          <span className="text-sm text-gray-700 dark:text-gray-300 text-center">
            Página {pagination.current_page} de {pagination.last_page}
          </span>

          {/* Botón siguiente */}
          <button
            className="flex items-center gap-1 px-3 py-2 rounded bg-gray-200 dark:bg-gray-700 
                 disabled:opacity-50 hover:bg-gray-300 dark:hover:bg-gray-600 transition"
            disabled={page >= pagination.last_page || loading}
            onClick={() => setPage((p) => p + 1)}
          >
            <span className="hidden sm:inline">Siguiente</span>
            <ChevronRight size={18} />
          </button>
        </div>
      )}
    </div>
  );
}
