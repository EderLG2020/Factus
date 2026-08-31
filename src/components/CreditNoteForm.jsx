import { useState } from "react";
import { useDispatch } from "react-redux";
import { createCreditNote } from "@/api/noteCreditApi"; // función para enviar la nota
import { closeModal } from "@/features/modal/modalSlice";
import { HiPlus, HiMinus } from "react-icons/hi";
import { FileText, User, Package } from "lucide-react";

const fieldClass =
  "w-full rounded-lg p-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-gray-100 placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 transition";

function Field({ label, ...props }) {
  return (
    <label className="block text-sm">
      <span className="block mb-1 font-medium text-gray-700 dark:text-gray-300">{label}</span>
      <input className={fieldClass} {...props} />
    </label>
  );
}

function SectionTitle({ icon: Icon, children }) {
  return (
    <h3 className="flex items-center gap-2 font-bold text-lg text-gray-800 dark:text-gray-200 border-b border-gray-200 dark:border-gray-700 pb-2 mb-3">
      <Icon className="w-5 h-5 text-blue-600 dark:text-blue-400" />
      {children}
    </h3>
  );
}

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

  const removeItem = (index) => {
    setForm((prev) => ({
      ...prev,
      items: prev.items.filter((_, i) => i !== index),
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
    <form onSubmit={handleSubmit} className="space-y-6 text-gray-900 dark:text-gray-100">
      {/* Datos de la nota */}
      <div>
        <SectionTitle icon={FileText}>Datos de la nota</SectionTitle>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field
            label="Número de factura referenciada"
            type="text"
            placeholder="Ej. SETP990000123"
            value={form.reference_code}
            onChange={(e) => handleChange("reference_code", e.target.value)}
          />
          <Field
            label="Observación"
            type="text"
            placeholder="Observación"
            value={form.observation}
            onChange={(e) => handleChange("observation", e.target.value)}
          />
          <Field
            label="ID de rango"
            type="text"
            placeholder="ID de rango"
            value={form.numbering_range_id}
            onChange={(e) => handleChange("numbering_range_id", e.target.value)}
          />
          <Field
            label="Código de corrección"
            type="text"
            placeholder="Código de corrección"
            value={form.correction_concept_code}
            onChange={(e) => handleChange("correction_concept_code", e.target.value)}
          />
        </div>
      </div>

      {/* Cliente */}
      <div>
        <SectionTitle icon={User}>Cliente</SectionTitle>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field
            label="Identificación"
            type="text"
            placeholder="Identificación"
            value={form.customer.identification}
            onChange={(e) => handleChange("customer.identification", e.target.value)}
          />
          <Field
            label="Nombre o Razón Social"
            type="text"
            placeholder="Nombre o Razón Social"
            value={form.customer.names}
            onChange={(e) => handleChange("customer.names", e.target.value)}
          />
          <Field
            label="Email"
            type="email"
            placeholder="correo@ejemplo.com"
            value={form.customer.email}
            onChange={(e) => handleChange("customer.email", e.target.value)}
          />
          <Field
            label="Teléfono"
            type="text"
            placeholder="Teléfono"
            value={form.customer.phone}
            onChange={(e) => handleChange("customer.phone", e.target.value)}
          />
        </div>
      </div>

      {/* Items */}
      <div>
        <div className="flex items-center justify-between border-b border-gray-200 dark:border-gray-700 pb-2 mb-3">
          <h3 className="flex items-center gap-2 font-bold text-lg text-gray-800 dark:text-gray-200">
            <Package className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            Items
          </h3>
          <button
            type="button"
            onClick={addItem}
            className="flex items-center gap-2 bg-green-600 hover:bg-green-700 dark:bg-green-500 dark:hover:bg-green-600 text-white px-3 py-1.5 rounded-lg shadow transition-all duration-200"
          >
            <HiPlus className="w-4 h-4" /> Agregar Item
          </button>
        </div>

        <div className="hidden sm:grid grid-cols-12 gap-2 text-sm font-semibold text-gray-600 dark:text-gray-400 mb-1 px-1">
          <span className="col-span-2">Código</span>
          <span className="col-span-3">Nombre</span>
          <span className="col-span-1">Cant.</span>
          <span className="col-span-2">Precio</span>
          <span className="col-span-2">Unidad</span>
          <span className="col-span-1">Tributo</span>
          <span className="col-span-1 text-center">Quitar</span>
        </div>

        <div className="space-y-2">
          {form.items.map((item, index) => (
            <div
              key={index}
              className="grid grid-cols-2 sm:grid-cols-12 gap-2 items-center bg-gray-50 dark:bg-gray-800/60 rounded-lg p-2 sm:bg-transparent sm:dark:bg-transparent sm:p-0"
            >
              <input
                type="text"
                placeholder="Código"
                value={item.code_reference}
                onChange={(e) => handleItemChange(index, "code_reference", e.target.value)}
                className={`sm:col-span-2 ${fieldClass}`}
              />
              <input
                type="text"
                placeholder="Nombre"
                value={item.name}
                onChange={(e) => handleItemChange(index, "name", e.target.value)}
                className={`sm:col-span-3 ${fieldClass}`}
              />
              <input
                type="number"
                placeholder="Cantidad"
                value={item.quantity}
                onChange={(e) => handleItemChange(index, "quantity", Number(e.target.value))}
                className={`sm:col-span-1 ${fieldClass}`}
              />
              <input
                type="number"
                placeholder="Precio"
                value={item.price}
                onChange={(e) => handleItemChange(index, "price", Number(e.target.value))}
                className={`sm:col-span-2 ${fieldClass}`}
              />
              <select
                value={item.unit_measure_id}
                onChange={(e) => handleItemChange(index, "unit_measure_id", e.target.value)}
                className={`sm:col-span-2 ${fieldClass}`}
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
                className={`sm:col-span-1 ${fieldClass}`}
              >
                <option value="">Tributo</option>
                {tributes.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => removeItem(index)}
                title="Quitar item"
                className="sm:col-span-1 col-span-2 flex items-center justify-center gap-2 w-full sm:w-8 h-9 mx-auto bg-red-500 hover:bg-red-600 dark:bg-red-500/90 dark:hover:bg-red-500 text-white rounded-lg transition-all"
              >
                <HiMinus className="w-4 h-4" />
                <span className="sm:hidden">Quitar item</span>
              </button>
            </div>
          ))}
        </div>

        <div className="text-right font-bold mt-3 text-gray-800 dark:text-gray-200">
          Total:{" "}
          {form.items
            .reduce((sum, item) => sum + (item.quantity || 0) * (item.price || 0), 0)
            .toLocaleString("es-CO", { style: "currency", currency: "COP" })}
        </div>
      </div>

      <button
        type="submit"
        className="w-full px-4 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white font-medium shadow transition"
      >
        Crear Nota de Crédito
      </button>
    </form>
  );
}
