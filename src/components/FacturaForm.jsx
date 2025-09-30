import { useState, useEffect } from "react";
import { HiPlus } from "react-icons/hi";
import data from "@/data/data.json";
import { getNumberingRanges, createFacture } from "@/api/factureApi";
import FacturaSuccess from "./FacturaSuccess";
import { openModal,closeModal } from "@/features/modal/modalSlice";
import { useDispatch } from "react-redux";

export default function FacturaForm() {
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [items, setItems] = useState([]);
  const [allowanceCharges, setAllowanceCharges] = useState([]);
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

  const handleAllowanceChange = (index, field, value) => {
    const newCharges = [...allowanceCharges];
    newCharges[index][field] = value;
    setAllowanceCharges(newCharges);
  };

  const addAllowanceCharge = () => {
    const activeConcept = data.code_recharge_descuent.find((c) => c.active);
    if (!activeConcept) return;

    setAllowanceCharges([
      ...allowanceCharges,
      {
        concept_type: activeConcept.codigo,
        is_surcharge: !activeConcept.codigo.startsWith("0"),
        reason: activeConcept.Nombre,
        base_amount: "0",
        amount: "0",
      },
    ]);
  };

  const handleSubmit = async () => {
    const payload = {
      document: "01",
      numbering_range_id: selectedNumberingRange,
      reference_code: `fact0022025`,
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

    console.log("JSON a enviar:", payload);

    try {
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
        })
      );
    } catch (error) {
      console.error("❌ Error creando factura:", error);
      alert("Error al crear la factura");
    }
  };

  return (
    <div className="p-6 space-y-6 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 rounded-lg shadow-md">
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
          <label className="font-semibold">Rango de numeración</label>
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
        <h3 className="font-bold mb-2">Productos / Servicios</h3>
        <div className="grid grid-cols-11 gap-2 font-semibold border-b pb-1">
            <span className="col-span-2">Código</span>
            <span className="col-span-1">Cantidad</span>
            <span className="col-span-1">Precio</span>
            <span className="col-span-2">Unidad</span>
            <span className="col-span-2">codigo producto</span>
            <span className="col-span-2">Tributo</span>
            <span className="col-span-1"></span>
          </div>



        {items.map((item, index) => (
          <div key={index} className="grid grid-cols-12 gap-2 items-center mb-2 border-b pb-1">
            <select
              className="col-span-2 border rounded p-1 bg-white dark:bg-gray-800"
              value={item.code_reference}
              onChange={(e) => handleItemChange(index, "code_reference", e.target.value)}
            >
              <option value="">Seleccione producto</option>
              {data.items.map((p) => (
                <option key={p.id} value={p.code_reference}>
                  {p.code_reference} - {p.name}
                </option>
              ))}
            </select>

            <input
              type="hidden"
              className="col-span-3 border rounded p-1 bg-white dark:bg-gray-800"
              value={item.name}
            />

            <input
              type="number"
              className="col-span-1 border rounded p-1 bg-white dark:bg-gray-800"
              value={item.buyQuantity}
              onChange={(e) => handleItemChange(index, "buyQuantity", Number(e.target.value))}
            />

            <input
              type="number"
              className="col-span-1 border rounded p-1 bg-white dark:bg-gray-800"
              value={item.price}
              onChange={(e) => handleItemChange(index, "price", Number(e.target.value))}
            />

            <select
              className="col-span-2 border rounded p-1 bg-white dark:bg-gray-800"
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
            className="col-span-2 border rounded p-1 bg-white dark:bg-gray-800"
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
              className="col-span-2 border rounded p-1 bg-white dark:bg-gray-800"
              value={item.tribute_id}
              onChange={(e) => handleItemChange(index, "tribute_id", Number(e.target.value))}
            >
              {data.tributes.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
            </select>

            <button
              className="col-span-1 bg-green-500 dark:bg-green-400 text-white rounded p-1"
              onClick={handleAddItem}
            >
              <HiPlus />
            </button>
          </div>
        ))}

        <button
          className="flex items-center gap-1 mt-2 bg-green-600 dark:bg-green-500 text-white p-2 rounded"
          onClick={handleAddItem}
        >
          <HiPlus /> Añadir Producto
        </button>
      </div>

      <div className="mt-6">
        <h3 className="font-bold mb-2">Descuentos / Recargos / Propina</h3>

        <button
          className="flex items-center gap-1 mb-2 bg-yellow-500 dark:bg-yellow-400 text-white p-2 rounded"
          onClick={addAllowanceCharge}
        >
          <HiPlus /> Añadir
        </button>

        {allowanceCharges.map((ac, index) => (
          <div key={index} className="grid grid-cols-5 gap-2 mb-2 items-center">
            <div className="flex flex-col">
              <label className="text-sm font-semibold">Concepto</label>
              <select
                className="border rounded p-1 bg-white dark:bg-gray-800"
                value={ac.concept_type}
                onChange={(e) => handleAllowanceChange(index, "concept_type", e.target.value)}
              >
                {data.code_recharge_descuent.map((c) => (
                  <option key={c.codigo} value={c.codigo} disabled={!c.active}>
                    {c.Nombre}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col items-start">
              <label className="text-sm font-semibold">Recargo</label>
              <input
                type="checkbox"
                checked={ac.is_surcharge}
                onChange={(e) => handleAllowanceChange(index, "is_surcharge", e.target.checked)}
              />
            </div>

            <div className="flex flex-col">
              <label className="text-sm font-semibold">Razón</label>
              <input
                type="text"
                className="border rounded p-1 bg-white dark:bg-gray-800"
                placeholder="Razón"
                value={ac.reason}
                onChange={(e) => handleAllowanceChange(index, "reason", e.target.value)}
              />
            </div>

            <div className="flex flex-col">
              <label className="text-sm font-semibold">Base</label>
              <input
                type="number"
                className="border rounded p-1 bg-white dark:bg-gray-800"
                placeholder="Base"
                value={ac.base_amount}
                onChange={(e) => handleAllowanceChange(index, "base_amount", e.target.value)}
              />
            </div>

            <div className="flex flex-col">
              <label className="text-sm font-semibold">Monto</label>
              <input
                type="number"
                className="border rounded p-1 bg-white dark:bg-gray-800"
                placeholder="Monto"
                value={ac.amount}
                onChange={(e) => handleAllowanceChange(index, "amount", e.target.value)}
              />
            </div>
          </div>
        ))}
      </div>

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
