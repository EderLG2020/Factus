import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { getNumberingRanges } from "@/api/factureApi";
import { openModal, closeModal } from "@/features/modal/modalSlice";
// import ErrorTable from "@/components/errors/ErrorTable";
// import { createCreditNote } from "@/api/noteCreditApi";
import data from "@/data/data.json";
import ItemsTable from "../ItemsTable";
import ClienteSelect from "../ClienteSelect";
import { Info } from "lucide-react";
import PaymentSelector from "../PaymentSelector";
export default function NotaCreditoForm({ bill }) {
  const dispatch = useDispatch();

  const [items, setItems] = useState([]);
  const [selectedNumberingRange, setSelectedNumberingRange] = useState(null);
  const [paymentForm, setPaymentForm] = useState(data.code_form_payment[0]?.codigo || 1);
  const [numberingRanges, setNumberingRanges] = useState([]);
  const [billId, setBillId] = useState(bill?.id || "");
  const [correctionConceptCode, setCorrectionConceptCode] = useState("");
  const [customizationId, setCustomizationId] = useState("");
  const [referenceCode, setReferenceCode] = useState(bill?.reference_code || "");
  const [observation, setObservation] = useState("");
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState(data.code_payment[0]?.codigo || 10);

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
        withholding_taxes: [],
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
          standard_code_id: data.identification_standart_product[0]?.id || null,
          tribute_id: data.tributes[0]?.id || null,
          withholding_taxes: [],
        };
      }
    }

    setItems(newItems);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!selectedNumberingRange) {
      return dispatch(
        openModal({
          title: "Error",
          content: "Debe seleccionar un rango de numeración.",
          showActions: true,
          onConfirm: () => dispatch(closeModal({ order: 1 })),
          order: 1,
        })
      );
    }

    // Transformar el payload para completar "Sindata"
    const payload = {
      numbering_range_id: selectedNumberingRange,
      correction_concept_code: correctionConceptCode || "Sindata",
      customization_id: customizationId || "Sindata",
      bill_id: billId || "Sindata",
      reference_code: referenceCode || "Sindata",
      observation: observation || "",
      payment_method_code: paymentMethod, // <- aquí usamos el estado
      customer: {
        identification: selectedCustomer?.identification || "Sindata",
        dv: selectedCustomer?.dv || "Sindata",
        company: selectedCustomer?.company || "Sindata",
        trade_name: selectedCustomer?.trade_name || "Sindata",
        names: selectedCustomer?.names || "Sindata",
        address: selectedCustomer?.address || "Sindata",
        email: selectedCustomer?.email || "Sindata",
        phone: selectedCustomer?.phone || "Sindata",
        legal_organization_id: selectedCustomer?.legal_organization_id || "Sindata",
        tribute_id: selectedCustomer?.tribute_id || "Sindata",
        identification_document_id: selectedCustomer?.identification_document_id || "Sindata",
        municipality_id: selectedCustomer?.municipality_id || "Sindata",
      },
      items: items.map((item) => ({
        code_reference: item.code_reference || "Sindata",
        name: item.name || "Sindata",
        quantity: item.buyQuantity || 1,
        discount_rate: item.discount_rate || 0,
        price: item.price || 0,
        tax_rate: item.tax_rate || "19.00",
        unit_measure_id: item.unit_measure_id || "Sindata",
        standard_code_id: item.standard_code_id || "Sindata",
        is_excluded: item.is_excluded || 0,
        tribute_id: item.tribute_id || "Sindata",
        withholding_taxes: item.withholding_taxes || [],
      })),
    };

    console.log("Payload listo para enviar:", payload);
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 rounded space-y-4">
      {/* Concepto de corrección */}
      <div>
        <label className="block text-sm">Concepto de corrección</label>
        <select
          value={correctionConceptCode}
          onChange={(e) => setCorrectionConceptCode(e.target.value)}
          className="w-full p-2 border rounded text-white bg-slate-900"
          required
        >
          <option value="">Seleccione...</option>
          {data.code_correction.map((c) => (
            <option key={c.code} value={c.code}>
              {c.code.toString().padStart(2, "0")} - {c.description}
            </option>
          ))}
        </select>
      </div>

      {/* Tipos de operación */}
      <div>
        <label className="block text-sm">Códigos de tipos de operación</label>
        <select
          value={customizationId}
          onChange={(e) => setCustomizationId(e.target.value)}
          className="w-full p-2 border rounded text-white bg-slate-900"
          required
        >
          <option value="">Seleccione...</option>
          {data.code_type_operation_note_credit.map((c) => (
            <option key={c.code} value={c.code}>
              {c.description}
            </option>
          ))}
        </select>
      </div>

      {/* Rango de numeración */}
      <div>
        <label className="font-semibold flex items-center gap-1 relative group">
          Rango de numeración
          <Info className="w-4 h-4 text-gray-400 cursor-pointer" />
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

      {/* Cliente */}
      <div>
        <ClienteSelect
          data={data}
          selectedCustomer={selectedCustomer}
          setSelectedCustomer={setSelectedCustomer}
        />
      </div>

      {/* Items */}
      <ItemsTable
        items={items}
        setItems={setItems}
        data={data}
        handleAddItem={handleAddItem}
        handleItemChange={handleItemChange}
      />

      {/* Metodo de pago */}

      <PaymentSelector
        data={data}
        paymentForm={paymentForm}
        setPaymentForm={setPaymentForm}
        paymentMethod={paymentMethod}
        setPaymentMethod={setPaymentMethod}
      />

      {/* Botón enviar */}
      <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
        Validar Nota de Crédito
      </button>
    </form>
  );
}
