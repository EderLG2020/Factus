import Select from "react-select";
import data from "@/data/data.json";

export default function AllowanceChargeForm({ allowanceCharge, setAllowanceCharge }) {
  const codeOptions = data.code_recharge_descuent.map((item) => ({
    value: item.codigo,
    label: item.Nombre,
    isActive: item.active,
  }));

  const customStyles = {
    option: (provided, state) => ({
      ...provided,
      textDecoration: state.data.isActive ? "none" : "line-through",
      color: state.data.isActive ? "#111827" : "#9ca3af",
      backgroundColor: state.isFocused ? "#e0f2fe" : "#fff",
      cursor: state.data.isActive ? "pointer" : "not-allowed",
    }),
  };

  return (
    <div className="grid grid-cols-12 gap-4  items-end p-4 rounded-b-lg shadow-inner">
      {/* Concepto */}
      <div className="col-span-4 flex flex-col">
        <label className="text-sm font-semibold mb-1 ">
          Concepto
        </label>
        <Select
          styles={customStyles}
          options={codeOptions}
          value={codeOptions.find((opt) => opt.value === allowanceCharge.concept_type)}
          onChange={(option) =>
            setAllowanceCharge({
              ...allowanceCharge,
              concept_type: option.value, // código
              reason: option.label,       // nombre/razón
            })
          }
          placeholder="Seleccione un concepto"
          isSearchable
        />

      </div>

      {/* Recargo */}
      <div className="col-span-2 flex flex-col items-start">
        <label className="text-sm font-semibold mb-1">
          Recargo / descuento
        </label>
        <input
          type="checkbox"
          checked={allowanceCharge.is_surcharge}
          onChange={(e) =>
            setAllowanceCharge({ ...allowanceCharge, is_surcharge: e.target.checked })
          }
          className="w-5 h-5 accent-blue-500"
        />
      </div>

      {/* Base */}
      <div className="col-span-3 flex flex-col">
        <label className="text-sm font-semibold mb-1 
        ">
          Base
        </label>
        <input
          type="number"
          value={allowanceCharge.base_amount}
          onChange={(e) =>
            setAllowanceCharge({ ...allowanceCharge, base_amount: e.target.value })
          }
          className="border rounded-lg p-2 focus:ring-blue-400 focus:border-blue-400 transition"
        />
      </div>

      {/* Monto */}
      <div className="col-span-3 flex flex-col">
        <label className="text-sm font-semibold mb-1 ">
          Monto
        </label>
        <input
          type="number"
          value={allowanceCharge.amount}
          onChange={(e) =>
            setAllowanceCharge({ ...allowanceCharge, amount: e.target.value })
          }
          className="border rounded-lg p-2  focus:ring-blue-400 focus:border-blue-400 transition"
        />
      </div>
    </div>
  );
}
