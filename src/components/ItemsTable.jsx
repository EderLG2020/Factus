import { HiPlus, HiMinus } from "react-icons/hi";
import { Info } from "lucide-react";

export default function ItemsTable({ items, setItems, data, handleAddItem, handleItemChange }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-bold text-lg text-gray-800 dark:text-gray-200">
          Productos / Servicios
        </h3>

        <button
          className="flex items-center gap-2 bg-green-600 hover:bg-green-700 dark:bg-green-500 dark:hover:bg-green-600 text-white px-3 py-1.5 rounded shadow transition-all duration-200"
          onClick={handleAddItem}
        >
          <HiPlus className="w-5 h-5" /> Añadir Producto
        </button>
      </div>

      {/* Encabezados */}
      <div className="grid grid-cols-11 gap-2 font-semibold border-b pb-1">
        <span className="col-span-2">Código</span>
        <span className="col-span-1">Cantidad</span>
        <span className="col-span-1">Precio</span>
        <span className="col-span-2">Unidad</span>
        <span className="col-span-2">Código Producto</span>
        <span className="col-span-2">Tributo</span>
        <span className="col-span-1">Opciones</span>
      </div>

      {/* Items */}
      <div
        className={`${
          items.length > 2 ? "max-h-64 overflow-y-auto" : ""
        } space-y-2 scrollbar-thin scrollbar-thumb-gray-400 dark:scrollbar-thumb-gray-600 scrollbar-track-gray-200 dark:scrollbar-track-gray-800`}
      >
        {items.map((item, index) => (
          <div key={index} className="grid grid-cols-11 gap-2 items-center pb-1 pt-2">
            {/* Producto */}
            <select
              className="col-span-2 rounded-lg p-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600"
              value={item.code_reference}
              required
              onChange={(e) => handleItemChange(index, "code_reference", e.target.value)}
            >
              <option value="">Seleccione producto</option>
              {data.items.map((p) => (
                <option key={p.id} value={p.code_reference}>
                  {p.code_reference} - {p.name}
                </option>
              ))}
            </select>

            <input type="hidden" value={item.name} />

            {/* Cantidad */}
            <input
              type="number"
              className="col-span-1 rounded-lg p-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600"
              value={item.buyQuantity}
              onChange={(e) => handleItemChange(index, "buyQuantity", Number(e.target.value))}
            />

            {/* Precio */}
            <input
              type="number"
              className="col-span-1 rounded-lg p-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 cursor-not-allowed"
              value={item.price}
              readOnly
            />

            {/* Unidad */}
            <select
              className="col-span-2 rounded-lg p-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600"
              value={item.unit_measure_id}
              onChange={(e) => handleItemChange(index, "unit_measure_id", Number(e.target.value))}
            >
              {data.measurement_units.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.name}
                </option>
              ))}
            </select>

            {/* Código estándar */}
            <select
              className="col-span-2 rounded-lg p-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600"
              value={item.identification_standart_product_id}
              onChange={(e) =>
                handleItemChange(
                  index,
                  "identification_standart_product_id",
                  Number(e.target.value)
                )
              }
            >
              {data.identification_standart_product.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.nombre}
                </option>
              ))}
            </select>

            {/* Tributo */}
            <select
              className="col-span-2 rounded-lg p-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600"
              value={item.tribute_id}
              onChange={(e) => handleItemChange(index, "tribute_id", Number(e.target.value))}
            >
              {data.tributes.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
            </select>

            {/* Quitar */}
            <button
              className="col-span-1 w-8 bg-red-500 hover:bg-red-600 dark:bg-red-400 dark:hover:bg-red-500 text-white rounded transition-all"
              onClick={() => {
                const newItems = [...items];
                newItems.splice(index, 1);
                setItems(newItems);
              }}
            >
              <HiMinus />
            </button>
          </div>
        ))}
      </div>

      {/* Total */}
      <div className="text-right font-bold mt-2 text-gray-800 dark:text-gray-200">
        Total:{" "}
        {items
          .reduce((sum, item) => sum + (item.buyQuantity || 0) * (item.price || 0), 0)
          .toLocaleString("es-CO", { style: "currency", currency: "COP" })}
      </div>
    </div>
  );
}
