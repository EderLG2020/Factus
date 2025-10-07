import { HiPlus } from "react-icons/hi";

export default function ClienteSelect({ 
  data, 
  selectedCustomer, 
  setSelectedCustomer, 
  onNewCustomer 
}) {
  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <label className="font-semibold">Cliente</label>
        <button
          type="button"
          className="bg-blue-600 dark:bg-blue-500 text-white p-1 rounded"
          title="Nuevo Cliente"
          onClick={onNewCustomer}
        >
          <HiPlus className="w-4 h-4" />
        </button>
      </div>

      <select
        className="w-full border rounded p-2 bg-white dark:bg-gray-800"
        value={selectedCustomer?.id || ""}
        onChange={(e) => {
          const customer = data.customers.find(
            (c) => c.id === Number(e.target.value)
          );
          setSelectedCustomer(customer);
        }}
      >
        <option value="">Seleccione un cliente</option>
        {data.customers.map((c) => (
          <option key={c.id} value={c.id}>
            {c.names} - {c.identification}
          </option>
        ))}
      </select>
    </div>
  );
}
