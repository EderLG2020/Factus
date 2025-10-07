import Select from "react-select";
import data from "@/data/data.json";

export default function EstablecimientoForm({ establishment, setEstablishment, darkMode }) {
  // Opciones de municipios
  const municipiosOptions = data.municipios.map((m) => ({
    value: m.id,
    label: `${m.name} - ${m.department}`,
  }));

  // Estilos personalizados react-select
  const customStyles = {
    control: (provided, state) => ({
      ...provided,
      backgroundColor: darkMode ? "#1f2937" : "#ffffff",
      borderColor: state.isFocused
        ? darkMode
          ? "#3b82f6"
          : "#2563eb"
        : darkMode
        ? "#374151"
        : "#d1d5db",
      borderRadius: "0.5rem",
      boxShadow: state.isFocused
        ? darkMode
          ? "0 0 0 2px #2563eb"
          : "0 0 0 2px #93c5fd"
        : "none",
      "&:hover": {
        borderColor: darkMode ? "#60a5fa" : "#2563eb",
      },
      color: darkMode ? "#e5e7eb" : "#111827",
      minHeight: "42px",
    }),
    menu: (provided) => ({
      ...provided,
      backgroundColor: darkMode ? "#1f2937" : "#ffffff",
      borderRadius: "0.5rem",
      zIndex: 50,
    }),
    option: (provided, state) => ({
      ...provided,
      backgroundColor: state.isFocused
        ? darkMode
          ? "#2563eb"
          : "#bfdbfe"
        : darkMode
        ? "#1f2937"
        : "#ffffff",
      color: darkMode ? "#f9fafb" : "#111827",
      cursor: "pointer",
      padding: "10px 12px",
    }),
    singleValue: (provided) => ({
      ...provided,
      color: darkMode ? "#f9fafb" : "#111827",
    }),
    placeholder: (provided) => ({
      ...provided,
      color: darkMode ? "#9ca3af" : "#6b7280",
    }),
    input: (provided) => ({
      ...provided,
      color: darkMode ? "#f9fafb" : "#111827",
    }),
  };

  return (
    <div className="w-full flex justify-center">
      <div className="  rounded-lg ">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Nombre */}
          <div>
            <label className="font-semibold">Nombre establecimiento</label>
            <input
              className="w-full border rounded-lg p-2 bg-white dark:bg-gray-700 dark:text-white"
              value={establishment.name}
              onChange={(e) =>
                setEstablishment({ ...establishment, name: e.target.value })
              }
            />
          </div>

          {/* Dirección */}
          <div>
            <label className="font-semibold">Dirección</label>
            <input
              className="w-full border rounded-lg p-2 bg-white dark:bg-gray-700 dark:text-white"
              value={establishment.address}
              onChange={(e) =>
                setEstablishment({ ...establishment, address: e.target.value })
              }
            />
          </div>

          {/* Teléfono */}
          <div>
            <label className="font-semibold">Teléfono</label>
            <input
              className="w-full border rounded-lg p-2 bg-white dark:bg-gray-700 dark:text-white"
              value={establishment.phone}
              onChange={(e) =>
                setEstablishment({ ...establishment, phone: e.target.value })
              }
            />
          </div>

          {/* Email */}
          <div>
            <label className="font-semibold">Email</label>
            <input
              className="w-full border rounded-lg p-2 bg-white dark:bg-gray-700 dark:text-white"
              value={establishment.email}
              onChange={(e) =>
                setEstablishment({ ...establishment, email: e.target.value })
              }
            />
          </div>

          {/* Municipio - ocupa toda la fila */}
          <div className="lg:col-span-2 md:col-span-2 col-span-1">
            <label className="font-semibold">Municipio</label>
            <Select
              styles={customStyles}
              options={municipiosOptions}
              value={municipiosOptions.find(
                (opt) => opt.value === establishment.municipality_id
              )}
              onChange={(option) =>
                setEstablishment({
                  ...establishment,
                  municipality_id: option.value,
                })
              }
              placeholder="Seleccione un municipio"
              isSearchable
            />
          </div>
        </div>
      </div>
    </div>
  );
}
