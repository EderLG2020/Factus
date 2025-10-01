import { useState, useEffect } from "react";
import { HiPlus, HiMinus } from "react-icons/hi";
import data from "@/data/data.json";
import { generateReferenceCode } from "@/utils/generateReferenceCode.js";
import { getNumberingRanges, createFacture } from "@/api/factureApi";
import FacturaSuccess from "./FacturaSuccess";
import { openModal, closeModal } from "@/features/modal/modalSlice";
import { useDispatch } from "react-redux";
import { hideLoading, showLoading } from "@/store/loadingSlice";
import { Info } from "lucide-react";

export default function FacturaForm() {
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [items, setItems] = useState([]);
  const [allowanceCharge, setAllowanceCharge] = useState({
    concept_type: data.code_recharge_descuent[0].codigo,
    reason: data.code_recharge_descuent[0].Nombre,
    is_surcharge: false,
    base_amount: "0",
    amount: "0",
    active: false,
  });

  const toggleAllowanceCharge = () => {
    setAllowanceCharge({ ...allowanceCharge, active: !allowanceCharge.active });
  };

  const [paymentForm, setPaymentForm] = useState(data.code_form_payment[0]?.codigo || 1);
  const [paymentMethod, setPaymentMethod] = useState(data.code_payment[0]?.codigo || 10);
  const [numberingRanges, setNumberingRanges] = useState([]);
  const [selectedNumberingRange, setSelectedNumberingRange] = useState(null);
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchRanges = async () => {
      try {
        const response = await getNumberingRanges();
        const ranges = response.data ? response.data : response;
        setNumberingRanges(ranges);
        if (ranges.length > 0) setSelectedNumberingRange(ranges[0].id);
      } catch (error) {
        console.error("Error cargando rangos de numeración", error);
      }
    };
    fetchRanges();
  }, []);

  const handleAddItem = () => {
    setItems([
      ...items,
      {
        id: null,
        code_reference: "",
        name: "",
        quantity: 1,
        buyQuantity: 1,
        discount_rate: 0,
        price: 0,
        tax_rate: "19.00",
        unit_measure_id: data.measurement_units[0]?.id || null,
        standard_code_id: data.identification_standart_product[0]?.id || null,
        is_excluded: 0,
        tribute_id: data.tributes[0]?.id || null,
        // withholding_taxes: [],
      },
    ]);
  };

  const handleItemChange = (index, field, value) => {
    const newItems = [...items];
    newItems[index][field] = value;

    if (field === "code_reference") {
      const selectedProduct = data.items.find((i) => i.code_reference === value);
      if (selectedProduct) {
        newItems[index] = {
          ...newItems[index],
          ...selectedProduct,
          buyQuantity: 1,
          unit_measure_id: data.measurement_units[0]?.id || null,
          standard_code_id: data.measurement_units[0]?.id || null,
          tribute_id: data.tributes[0]?.id || null,
          withholding_taxes: [],
        };
      }
    }

    setItems(newItems);
  };

  const handleSubmit = async () => {
    // Validación de items
    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      if (
        !item.code_reference ||
        !item.buyQuantity ||
        item.buyQuantity <= 0 ||
        !item.price ||
        item.price <= 0 ||
        !item.unit_measure_id ||
        !item.identification_standart_product_id ||
        !item.tribute_id
      ) {
        return dispatch(
          openModal({
            title: "Error",
            content: `Todos los campos del producto ${i + 1} son obligatorios y deben ser válidos.`,
            showActions: true,
            onConfirm: () => dispatch(closeModal({ order: 1 })), // cerramos solo este modal
            order: 1, // nivel 1 para el modal de error
          })
        );
      }
    }

    const payload = {
      document: "01",
      numbering_range_id: selectedNumberingRange,
      reference_code: generateReferenceCode(),
      observation: "",
      payment_method_code: paymentMethod,
      customer: {
        identification: selectedCustomer?.identification,
        dv: selectedCustomer?.dv,
        company: selectedCustomer?.company,
        trade_name: selectedCustomer?.trade_name,
        names: selectedCustomer?.names,
        address: selectedCustomer?.address,
        email: selectedCustomer?.email,
        phone: selectedCustomer?.phone,
        legal_organization_id: selectedCustomer?.legal_organization_id,
        tribute_id: selectedCustomer?.tribute_id,
        identification_document_id: selectedCustomer?.identification_document_id,
        municipality_id: selectedCustomer?.municipality_id,
      },
      items: items.map((item) => ({
        code_reference: item.code_reference,
        name: item.name,
        quantity: item.buyQuantity,
        discount: item.discount || 0,
        discount_rate: item.discount_rate || 0,
        price: item.price,
        tax_rate: item.tax_rate,
        unit_measure_id: item.unit_measure_id,
        standard_code_id: item.identification_standart_product_id,
        is_excluded: item.is_excluded,
        tribute_id: item.tribute_id,
        withholding_taxes: item.withholding_taxes || [],
      })),
      // allowance_charges: allowanceCharges || [],
    };

    try {
      dispatch(showLoading("Generando factura..."));
      const response = await createFacture(payload);
      console.log("✅ Factura creada response:", response);
      dispatch(closeModal());
      dispatch(
        openModal({
          title: "Factura creada",
          size: "lg",
          content: (
            <FacturaSuccess
              bill={response}
              onViewDetail={(bill) => console.log("Detalle factura", bill)}
            />
          ),
          showActions: false,
          order: 1, // nivel 1 para que quede sobre cualquier otro modal
        })
      );
    } catch (error) {
      const responseData = error.response?.data;

      let errorList = [];

      // Caso Conflict o array de errores
      if (responseData?.errors && Array.isArray(responseData.errors)) {
        errorList = responseData.errors.map((e) => ({
          field: "General",
          message: e.message,
        }));
      }
      // Caso errors como objeto
      else if (responseData?.errors && typeof responseData.errors === "object") {
        errorList = Object.entries(responseData.errors).flatMap(([field, messages]) =>
          messages.map((msg) => ({ field, message: msg }))
        );
      }
      // Caso data.errors anidados
      else if (responseData?.data?.errors && typeof responseData.data.errors === "object") {
        errorList = Object.entries(responseData.data.errors).flatMap(([field, messages]) =>
          messages.map((msg) => ({ field, message: msg }))
        );
      }
      // Mensaje general
      else if (responseData?.message) {
        errorList = [{ field: "General", message: responseData.message }];
      } else {
        errorList = [{ field: "General", message: error.message }];
      }

      dispatch(
        openModal({
          title: "Error al crear factura",
          size: "xl",
          content: (
            <div className="overflow-x-auto max-h-[60vh]">
              <table className="w-full text-left border border-gray-300 dark:border-gray-700 rounded">
                <thead className="bg-gray-100 dark:bg-gray-800 sticky top-0">
                  <tr>
                    <th className="px-4 py-2 border-b border-gray-300 dark:border-gray-700">
                      Campo
                    </th>
                    <th className="px-4 py-2 border-b border-gray-300 dark:border-gray-700">
                      Mensaje
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {errorList.map((err, idx) => (
                    <tr
                      key={idx}
                      className="odd:bg-gray-50 even:bg-gray-100 dark:odd:bg-gray-900 dark:even:bg-gray-800"
                    >
                      <td className="px-4 py-2 border-b border-gray-300 dark:border-gray-700">
                        {err.field}
                      </td>
                      <td className="px-4 py-2 border-b border-gray-300 dark:border-gray-700">
                        {err.message}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ),
          showActions: true,
          onConfirm: () => dispatch(closeModal({ order: 1 })), 
          order: 1,
        })
      );
    } finally {
      dispatch(hideLoading());
    }
  };

  return (
    <div className="p-6 space-y-6  text-gray-900 dark:text-gray-100 rounded-lg shadow-md">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <div className="flex items-center justify-between mb-1">
            <label className="font-semibold">Cliente</label>
            <button
              className="bg-blue-600 dark:bg-blue-500 text-white p-1 rounded"
              title="Nuevo Cliente"
            >
              <HiPlus className="w-4 h-4" />
            </button>
          </div>
          <select
            className="w-full border rounded p-2 bg-white dark:bg-gray-800"
            value={selectedCustomer?.id || ""}
            onChange={(e) => {
              const customer = data.customers.find((c) => c.id === Number(e.target.value));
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

        {/* Rango de numeración */}
        <div>
          <label className="font-semibold flex items-center gap-1 relative group">
            Rango de numeración
            <Info className="w-4 h-4 text-gray-400 cursor-pointer" />
            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 max-w-xs bg-gray-700 text-white text-xs rounded p-2 opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100 transition-all duration-200 pointer-events-none z-50">
              Seleccione rango de numeración al documento; en este caso debe ser FACTURA DE VENTA
              "SET990017303"
            </div>
          </label>

          <select
            className="w-full border rounded p-2 bg-white dark:bg-gray-800"
            value={selectedNumberingRange || ""}
            onChange={(e) => setSelectedNumberingRange(Number(e.target.value))}
          >
            {numberingRanges.map((range) => (
              <option key={range.id} value={range.id}>
                {range.document} ({range.prefix} {range.current})
              </option>
            ))}
          </select>
        </div>
      </div>

{/* Items */}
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

<div className="grid grid-cols-11 gap-2 font-semibold border-b pb-1">
  {/* Código */}
  <span className="col-span-2">
    <label className="font-semibold flex items-center gap-1 relative group">
      Código
    </label>
  </span>

  {/* Cantidad */}
  <span className="col-span-1">
    <label className="font-semibold flex items-center gap-1 relative group">
      Cantidad
      
    </label>
  </span>

  {/* Precio */}
  <span className="col-span-1">
    <label className="font-semibold flex items-center gap-1 relative group">
      Precio
    </label>
  </span>

  {/* Unidad */}
  <span className="col-span-2">
    <label className="font-semibold flex items-center gap-1 relative group">
      Unidad
      <Info className="w-4 h-4 text-gray-400 dark:text-gray-300 cursor-pointer" />
      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 max-w-xs bg-gray-700 text-white text-xs rounded p-2 opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100 transition-all duration-200 pointer-events-none z-50">
        Unidad de medida del producto
      </div>
    </label>
  </span>

  {/* Código Producto */}
  <span className="col-span-2">
    <label className="font-semibold flex items-center gap-1 relative group">
      Código Producto
      <Info className="w-4 h-4 text-gray-400 dark:text-gray-300 cursor-pointer" />
      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 max-w-xs bg-gray-700 text-white text-xs rounded p-2 opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100 transition-all duration-200 pointer-events-none z-50">
        Código interno del producto; por default no debe ser seleccionado. Estándar de adopción del contribuyente.
      </div>
    </label>
  </span>

  {/* Tributo */}
  <span className="col-span-2">
    <label className="font-semibold flex items-center gap-1 relative group">
      Tributo
      <Info className="w-4 h-4 text-gray-400 dark:text-gray-300 cursor-pointer" />
      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 max-w-xs bg-gray-700 text-white text-xs rounded p-2 opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100 transition-all duration-200 pointer-events-none z-50">
        Selecciona el tributo aplicable
      </div>
    </label>
  </span>

  <span className="col-span-1">Opciones</span>
</div>



  {/* Contenedor con scroll si hay más de 3 items */}
  <div className={`${items.length > 2 ? "max-h-64 overflow-y-auto" : ""} space-y-2 scrollbar-thin scrollbar-thumb-gray-400 dark:scrollbar-thumb-gray-600 scrollbar-track-gray-200 dark:scrollbar-track-gray-800`}>
    {items.map((item, index) => (
      <div key={index} className="grid grid-cols-11 gap-2 items-center pb-1 pt-2">
        <select
          className="col-span-2 rounded-lg p-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 focus:ring-blue-400 focus:border-blue-400 dark:focus:ring-blue-500 dark:focus:border-blue-500 transition"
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

        <input type="hidden" value={item.name} className="col-span-3" />

        <input
          type="number"
          className="col-span-1 rounded-lg p-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600"
          value={item.buyQuantity}
          onChange={(e) => handleItemChange(index, "buyQuantity", Number(e.target.value))}
        />
<input
  type="number"
  className="col-span-1 rounded-lg p-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 cursor-not-allowed"
  value={item.price}
  readOnly
/>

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

        <select
          className="col-span-2 rounded-lg p-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600"
          value={item.identification_standart_product_id}
          onChange={(e) =>
            handleItemChange(index, "identification_standart_product_id", Number(e.target.value))
          }
        >
          {data.identification_standart_product.map((s) => (
            <option key={s.id} value={s.id}>
              {s.nombre}
            </option>
          ))}
        </select>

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

        {/* Botón quitar */}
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


      {/* Recarga */}
      <div className="mt-6 rounded-lg shadow-md border border-blue-200 dark:bg-gray-800 dark:border-gray-700  transition-colors">
        <div className="flex items-center justify-between mb-3 px-4 py-2  border-blue-200 ">
          <h3 className="font-bold text-lg ">Descuentos / Recargos / Propina</h3>

          <button
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg shadow text-white font-semibold transition-all duration-200
        ${
          allowanceCharge.active
            ? "bg-red-500 hover:bg-red-600 dark:bg-red-400 dark:hover:bg-red-500"
            : "bg-blue-500 hover:bg-blue-600 dark:bg-blue-400 dark:hover:bg-blue-500"
        }`}
            onClick={toggleAllowanceCharge}
          >
            {allowanceCharge.active ? (
              <HiMinus className="w-5 h-5" />
            ) : (
              <HiPlus className="w-5 h-5" />
            )}
            {allowanceCharge.active ? "Quitar" : "Añadir"}
          </button>
        </div>

        {allowanceCharge.active && (
          <div className="grid grid-cols-12 gap-4 dark:bg-slate-900 items-end p-4 rounded-b-lg shadow-inner">
            {/* Concepto */}
            <div className="col-span-4 flex flex-col">
              <label className="text-sm font-semibold mb-1 text-gray-700 dark:text-gray-300">
                Concepto
              </label>
              <input
                type="text"
                value={allowanceCharge.reason}
                onChange={(e) => setAllowanceCharge({ ...allowanceCharge, reason: e.target.value })}
                className="border rounded-lg p-2 "
              />
            </div>

            {/* Recargo */}
            <div className="col-span-2 flex flex-col items-start">
              <label className="text-sm font-semibold mb-1 text-gray-700 dark:text-gray-300">
                Recargo
              </label>
              <input
                type="checkbox"
                checked={allowanceCharge.is_surcharge}
                onChange={(e) =>
                  setAllowanceCharge({ ...allowanceCharge, is_surcharge: e.target.checked })
                }
                className="w-5 h-5 accent-blue-500 dark:accent-blue-400"
              />
            </div>

            {/* Base */}
            <div className="col-span-3 flex flex-col">
              <label className="text-sm font-semibold mb-1 text-gray-700 dark:text-gray-300">
                Base
              </label>
              <input
                type="number"
                value={allowanceCharge.base_amount}
                onChange={(e) =>
                  setAllowanceCharge({ ...allowanceCharge, base_amount: e.target.value })
                }
                className="border rounded-lg p-2 bg-gray-50 dark:bg-gray-700 focus:ring-blue-400 focus:border-blue-400 dark:focus:ring-blue-500 dark:focus:border-blue-500 transition"
              />
            </div>

            {/* Monto */}
            <div className="col-span-3 flex flex-col">
              <label className="text-sm font-semibold mb-1 text-gray-700 dark:text-gray-300">
                Monto
              </label>
              <input
                type="number"
                value={allowanceCharge.amount}
                onChange={(e) => setAllowanceCharge({ ...allowanceCharge, amount: e.target.value })}
                className="border rounded-lg p-2 bg-gray-50 dark:bg-gray-700 focus:ring-blue-400 focus:border-blue-400 dark:focus:ring-blue-500 dark:focus:border-blue-500 transition"
              />
            </div>
          </div>
        )}
      </div>

      {/* Forma de pago */}

      <div className="grid grid-cols-2 gap-4 mt-4">
        <div>
          <label className="font-semibold">Forma de pago</label>
          <select
            className="border rounded p-2 w-full bg-white dark:bg-gray-800"
            value={paymentForm}
            onChange={(e) => setPaymentForm(Number(e.target.value))}
          >
            {data.code_form_payment.map((f) => (
              <option key={f.codigo} value={f.codigo}>
                {f.description}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="font-semibold">Método de pago</label>
          <select
            className="border rounded p-2 w-full bg-white dark:bg-gray-800"
            value={paymentMethod}
            onChange={(e) => setPaymentMethod(Number(e.target.value))}
          >
            {data.code_payment.map((f) => (
              <option key={f.codigo} value={f.codigo}>
                {f.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <button
        onClick={handleSubmit}
        className="bg-blue-600 dark:bg-blue-500 text-white p-2 rounded mt-4 w-full"
      >
        Generar Factura
      </button>
    </div>
  );
}
