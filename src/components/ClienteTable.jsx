import { useState, useMemo } from "react";
import { HiPlus, HiPencil, HiTrash, HiEye } from "react-icons/hi";
import data from "@/data/data.json";
import AddCustomerModal from "@/components/AddCustomerModal";
import { useDispatch } from "react-redux";
import { openModal } from "@/features/modal/modalSlice";
import { useEffect } from "react";

export default function ClienteTable() {
  const [customers, setCustomers] = useState([]);
  const itemsPerPage = 10;
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const dispatch = useDispatch();
  useEffect(() => {
    let initialCustomers = data.customers || [];
    const storedCustomers = JSON.parse(localStorage.getItem("customers") || "[]");
    setCustomers([...initialCustomers, ...storedCustomers]);
  }, []);

  const filteredCustomers = useMemo(() => {
    return customers.filter((c) => c.names.toLowerCase().includes(searchTerm.toLowerCase()));
  }, [searchTerm, customers]);

  const addCustomer = (newCustomer) => {
    const updated = [...customers, newCustomer];
    setCustomers(updated);

    const addedCustomers = updated.filter((c) => c.id > data.customers.length);
    localStorage.setItem("customers", JSON.stringify(addedCustomers));
  };

  const totalPages = Math.ceil(filteredCustomers.length / itemsPerPage);

  const currentCustomers = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    return filteredCustomers.slice(start, end);
  }, [currentPage, filteredCustomers]);

  const handleAddCustomer = () =>
    dispatch(
      openModal({
        title: "Agregar Cliente",
        content: <AddCustomerModal addCustomer={addCustomer} />,
        size: "xl",
        showActions: false,
      })
    );

  const handleEdit = (customer) => alert(`Editar cliente: ${customer.names}`);
  const handleDelete = (customer) => alert(`Eliminar cliente: ${customer.names}`);
  const handleView = (customer) => alert(`Ver cliente: ${customer.names}`);

  return (
    <div className="overflow-x-auto p-4">
      <div className="flex flex-col sm:flex-row justify-between items-center mb-4 gap-2">
        <input
          type="text"
          placeholder="Buscar por nombre..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="px-4 py-2 border rounded-lg w-full sm:w-1/3 focus:outline-none focus:ring-2 focus:ring-blue-400 dark:bg-gray-700 dark:text-white"
        />

        <button
          onClick={handleAddCustomer}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-500 transition-colors"
        >
          <HiPlus size={20} />
          Agregar Cliente
        </button>
      </div>

      {/* Tabla */}
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200">
            <th className="px-4 py-2">ID</th>
            <th className="px-4 py-2">Nombre</th>
            <th className="px-4 py-2">Identificación</th>
            <th className="px-4 py-2">Email</th>
            <th className="px-4 py-2">Teléfono</th>
            <th className="px-4 py-2">Opciones</th>
          </tr>
        </thead>
        <tbody>
          {currentCustomers.map((customer) => (
            <tr key={customer.id} className="border-b border-gray-300 dark:border-gray-600">
              <td className="px-4 py-2">{customer.id}</td>
              <td className="px-4 py-2">{customer.names}</td>
              <td className="px-4 py-2">{customer.identification}</td>
              <td className="px-4 py-2">{customer.email}</td>
              <td className="px-4 py-2">{customer.phone}</td>
              <td className="px-4 py-2 flex gap-2">
                <button
                  onClick={() => handleView(customer)}
                  className="p-1 bg-green-500 text-white rounded-lg hover:bg-green-400 transition-colors"
                  title="Ver"
                >
                  <HiEye size={18} />
                </button>
                <button
                  onClick={() => handleEdit(customer)}
                  className="p-1 bg-yellow-500 text-white rounded-lg hover:bg-yellow-400 transition-colors"
                  title="Editar"
                >
                  <HiPencil size={18} />
                </button>
                <button
                  onClick={() => handleDelete(customer)}
                  className="p-1 bg-red-500 text-white rounded-lg hover:bg-red-400 transition-colors"
                  title="Eliminar"
                >
                  <HiTrash size={18} />
                </button>
              </td>
            </tr>
          ))}
          {currentCustomers.length === 0 && (
            <tr>
              <td colSpan={6} className="text-center py-4 text-gray-500">
                No se encontraron clientes
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* Paginación */}
      <div className="flex justify-center mt-4 gap-2">
        <button
          onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
          disabled={currentPage === 1}
          className={`px-3 py-1 border rounded ${currentPage === 1 ? "opacity-50 cursor-not-allowed" : "hover:bg-gray-200"}`}
        >
          Anterior
        </button>

        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
          <button
            key={page}
            onClick={() => setCurrentPage(page)}
            className={`px-3 py-1 border rounded ${currentPage === page ? "bg-blue-500 text-white" : "hover:bg-gray-200"}`}
          >
            {page}
          </button>
        ))}

        <button
          onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
          disabled={currentPage === totalPages}
          className={`px-3 py-1 border rounded ${currentPage === totalPages ? "opacity-50 cursor-not-allowed" : "hover:bg-gray-200"}`}
        >
          Siguiente
        </button>
      </div>
    </div>
  );
}
