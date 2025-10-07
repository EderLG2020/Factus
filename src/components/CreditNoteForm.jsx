import { useState } from "react";
import { useDispatch } from "react-redux";
import { createCreditNote } from "@/api/noteCreditApi"; // función para enviar la nota
import { closeModal } from "@/features/modal/modalSlice";

export default function CreditNoteForm({ units = [], tributes = [], onSubmit }) {
  const dispatch = useDispatch();

  const [form, setForm] = useState({
    numbering_range_id: "",
    correction_concept_code: "",
    customization_id: "",
    bill_id: "",
    reference_code: "",
    observation: "",
    payment_method_code: "",
    customer: {
      identification: "",
      dv: "",
      company: "",
      trade_name: "",
      names: "",
      address: "",
      email: "",
      phone: "",
      legal_organization_id: "",
      tribute_id: "",
      identification_document_id: "",
      municipality_id: "",
    },
    items: [
      {
        code_reference: "",
        name: "",
        quantity: 1,
        discount_rate: 0,
        price: 0,
        tax_rate: "19.00",
        unit_measure_id: "",
        standard_code_id: "",
        is_excluded: 0,
        tribute_id: "",
        withholding_taxes: [],
      },
    ],
  });

  const handleChange = (path, value) => {
    const keys = path.split(".");
    setForm((prev) => {
      const newForm = { ...prev };
      let obj = newForm;
      for (let i = 0; i < keys.length - 1; i++) obj = obj[keys[i]];
      obj[keys[keys.length - 1]] = value;
      return newForm;
    });
  };

  const handleItemChange = (index, field, value) => {
    setForm((prev) => {
      const items = [...prev.items];
      items[index][field] = value;
      return { ...prev, items };
    });
  };

  const addItem = () => {
    setForm((prev) => ({
      ...prev,
      items: [
        ...prev.items,
        {
          code_reference: "",
          name: "",
          quantity: 1,
          discount_rate: 0,
          price: 0,
          tax_rate: "19.00",
          unit_measure_id: "",
          standard_code_id: "",
          is_excluded: 0,
          tribute_id: "",
          withholding_taxes: [],
        },
      ],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (onSubmit) {
        onSubmit(form);
      } else {
        await createCreditNote(form);
      }
      dispatch(closeModal());
    } catch (err) {
      console.error("Error al crear nota de crédito:", err);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Datos de la nota */}
      <div className="grid grid-cols-2 gap-4">
        <input
          type="text"
          placeholder="Número de factura referenciada"
          value={form.reference_code}
          onChange={(e) => handleChange("reference_code", e.target.value)}
          className="input"
        />
        <input
          type="text"
          placeholder="Observación"
          value={form.observation}
          onChange={(e) => handleChange("observation", e.target.value)}
          className="input"
        />
        <input
          type="text"
          placeholder="ID de rango"
          value={form.numbering_range_id}
          onChange={(e) => handleChange("numbering_range_id", e.target.value)}
          className="input"
        />
        <input
          type="text"
          placeholder="Código de corrección"
          value={form.correction_concept_code}
          onChange={(e) => handleChange("correction_concept_code", e.target.value)}
          className="input"
        />
      </div>

      {/* Cliente */}
      <div className="grid grid-cols-2 gap-4">
        <input
          type="text"
          placeholder="Identificación"
          value={form.customer.identification}
          onChange={(e) => handleChange("customer.identification", e.target.value)}
          className="input"
        />
        <input
          type="text"
          placeholder="Nombre o Razón Social"
          value={form.customer.names}
          onChange={(e) => handleChange("customer.names", e.target.value)}
          className="input"
        />
        <input
          type="email"
          placeholder="Email"
          value={form.customer.email}
          onChange={(e) => handleChange("customer.email", e.target.value)}
          className="input"
        />
        <input
          type="text"
          placeholder="Teléfono"
          value={form.customer.phone}
          onChange={(e) => handleChange("customer.phone", e.target.value)}
          className="input"
        />
      </div>

      {/* Items */}
      <div>
        <h3 className="font-bold mb-2">Items</h3>
        {form.items.map((item, index) => (
          <div key={index} className="grid grid-cols-6 gap-2 mb-2">
            <input
              type="text"
              placeholder="Código"
              value={item.code_reference}
              onChange={(e) => handleItemChange(index, "code_reference", e.target.value)}
              className="input"
            />
            <input
              type="text"
              placeholder="Nombre"
              value={item.name}
              onChange={(e) => handleItemChange(index, "name", e.target.value)}
              className="input"
            />
            <input
              type="number"
              placeholder="Cantidad"
              value={item.quantity}
              onChange={(e) => handleItemChange(index, "quantity", Number(e.target.value))}
              className="input"
            />
            <input
              type="number"
              placeholder="Precio"
              value={item.price}
              onChange={(e) => handleItemChange(index, "price", Number(e.target.value))}
              className="input"
            />
            <select
              value={item.unit_measure_id}
              onChange={(e) => handleItemChange(index, "unit_measure_id", e.target.value)}
              className="input"
            >
              <option value="">Unidad</option>
              {units.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.name}
                </option>
              ))}
            </select>
            <select
              value={item.tribute_id}
              onChange={(e) => handleItemChange(index, "tribute_id", e.target.value)}
              className="input"
            >
              <option value="">Tributo</option>
              {tributes.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
            </select>
          </div>
        ))}
        <button
          type="button"
          onClick={addItem}
          className="px-3 py-1 bg-green-500 text-white rounded"
        >
          + Agregar Item
        </button>
      </div>

      <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded mt-4">
        Crear Nota de Crédito
      </button>
    </form>
  );
}
