import { useState, useMemo } from "react";
import { useDispatch } from "react-redux";
import { closeModal } from "@/features/modal/modalSlice";
import useDebounce from "@/hooks/useDebounce";
import data from "@/data/data.json";

export default function AddCustomerModal({ addCustomer }) {
  const dispatch = useDispatch();

  const [customer, setCustomer] = useState({
    identification: "",
    dv: "",
    company: "",
    trade_name: "",
    names: "",
    address: "",
    email: "",
    phone: "",
    legal_organization_id: "",
    legal_organization_name: "",
    tribute_id: "",
    tribute_name: "",
    identification_document_id: "",
    identification_document_name: "",
    municipality_id: "",
    municipality_name: "",
  });

  // Búsquedas
  const [searchOrg, setSearchOrg] = useState("");
  const [searchTribute, setSearchTribute] = useState("");
  const [searchDoc, setSearchDoc] = useState("");
  const [searchMun, setSearchMun] = useState("");

  const debouncedOrg = useDebounce(searchOrg, 300);
  const debouncedTribute = useDebounce(searchTribute, 300);
  const debouncedDoc = useDebounce(searchDoc, 300);
  const debouncedMun = useDebounce(searchMun, 300);

  const ITEMS_PER_PAGE = 10;
  const [orgPage, setOrgPage] = useState(1);
  const [tributePage, setTributePage] = useState(1);
  const [docPage, setDocPage] = useState(1);
  const [munPage, setMunPage] = useState(1);

  const loadOptions = (list, searchTerm, page) => {
    if (!Array.isArray(list)) return [];
    const filtered = list.filter(
      (item) =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (item.code && item.code.toLowerCase().includes(searchTerm.toLowerCase()))
    );
    return filtered.slice(0, ITEMS_PER_PAGE * page);
  };

  const legalOrgs = useMemo(
    () => loadOptions(data.type_organization, debouncedOrg, orgPage),
    [debouncedOrg, orgPage]
  );
  const tributes = useMemo(
    () => loadOptions(data.tribute, debouncedTribute, tributePage),
    [debouncedTribute, tributePage]
  );
  const documents = useMemo(
    () => loadOptions(data.type_document, debouncedDoc, docPage),
    [debouncedDoc, docPage]
  );
  const municipalities = useMemo(
    () => loadOptions(data.municipios, debouncedMun, munPage),
    [debouncedMun, munPage]
  );

  const handleChange = (e) => setCustomer({ ...customer, [e.target.name]: e.target.value });

  const handleSubmit = () => {
    const newCustomer = {
      ...customer,
      id: Date.now(), // generar un ID único
    };
    addCustomer(newCustomer); // agregar al estado y localStorage
    dispatch(closeModal());
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Inputs básicos */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {[
          { name: "identification", label: "Identificación", type: "text" },
          { name: "names", label: "Nombres", type: "text" },
          { name: "address", label: "Dirección", type: "text" },
          { name: "email", label: "Email", type: "email" },
          { name: "phone", label: "Teléfono", type: "text" },
          { name: "trade_name", label: "Nombre Comercial", type: "text" },
        ].map((field) => (
          <div key={field.name} className="flex flex-col">
            <label className="font-semibold mb-1">{field.label}</label>
            <input
              type={field.type}
              name={field.name}
              value={customer[field.name]}
              onChange={handleChange}
              className="px-4 py-2 border rounded-lg"
            />
          </div>
        ))}

        {/* Condicional: Dígito de verificación */}
        {customer.identification_document_id === 10 && (
          <div className="flex flex-col">
            <label className="font-semibold mb-1">Dígito de Verificación</label>
            <input
              type="text"
              name="dv"
              value={customer.dv}
              onChange={handleChange}
              className="px-4 py-2 border rounded-lg"
            />
          </div>
        )}

        {/* Condicional: Razón social */}
        {customer.legal_organization_id === 1 && (
          <div className="flex flex-col">
            <label className="font-semibold mb-1">Razón Social</label>
            <input
              type="text"
              name="company"
              value={customer.company}
              onChange={handleChange}
              className="px-4 py-2 border rounded-lg"
            />
          </div>
        )}
      </div>

      {/* Selects */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <SelectWithScroll
          label="Organización Legal"
          search={searchOrg}
          setSearch={setSearchOrg}
          options={legalOrgs}
          setPage={setOrgPage}
          totalList={data.type_organization}
          value={customer.legal_organization_name}
          onSelect={(id, name) =>
            setCustomer({
              ...customer,
              legal_organization_id: id,
              legal_organization_name: name,
            })
          }
        />
        <SelectWithScroll
          label="Tributo"
          search={searchTribute}
          setSearch={setSearchTribute}
          options={tributes}
          setPage={setTributePage}
          totalList={data.tribute}
          value={customer.tribute_name}
          onSelect={(id, name) => setCustomer({ ...customer, tribute_id: id, tribute_name: name })}
        />
        <SelectWithScroll
          label="Tipo Documento"
          search={searchDoc}
          setSearch={setSearchDoc}
          options={documents}
          setPage={setDocPage}
          totalList={data.type_document}
          value={customer.identification_document_name}
          onSelect={(id, name) =>
            setCustomer({
              ...customer,
              identification_document_id: id,
              identification_document_name: name,
            })
          }
        />
        <SelectWithScroll
          label="Municipio"
          search={searchMun}
          setSearch={setSearchMun}
          options={municipalities}
          setPage={setMunPage}
          totalList={data.municipios}
          value={customer.municipality_name}
          onSelect={(id, name) =>
            setCustomer({ ...customer, municipality_id: id, municipality_name: name })
          }
        />
      </div>

      {/* Botones */}
      <div className="flex justify-end gap-2 mt-4">
        <button
          onClick={() => dispatch(closeModal())}
          className="px-4 py-2 border rounded-lg bg-gray-200 hover:bg-gray-300"
        >
          Cancelar
        </button>
        <button
          onClick={handleSubmit}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-500"
        >
          Crear Cliente
        </button>
      </div>
    </div>
  );
}

// Componente reutilizable
function SelectWithScroll({
  label,
  search,
  setSearch,
  options,
  setPage,
  totalList,
  value,
  onSelect,
}) {
  const [isOpen, setIsOpen] = useState(false);

  const handleScroll = (e) => {
    const el = e.target;
    if (el.scrollTop + el.clientHeight >= el.scrollHeight - 10) {
      setPage((prev) => (prev * 10 < totalList.length ? prev + 1 : prev));
    }
  };

  return (
    <div className="relative">
      <label className="font-semibold mb-1">{label}</label>
      <input
        type="text"
        value={value}
        onFocus={() => setIsOpen(true)}
        onChange={(e) => setSearch(e.target.value)}
        className="px-2 py-1 border rounded-lg w-full"
      />
      {isOpen && (
        <div
          className="absolute z-10 w-full max-h-40 overflow-y-auto border rounded-lg bg-white dark:bg-gray-800"
          onScroll={handleScroll}
        >
          {options.length === 0 && <div className="px-2 py-1 text-gray-400">No hay resultados</div>}
          {options.map((o) => (
            <div
              key={o.id}
              className={`px-2 py-1 cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-700 ${
                value === o.name ? "bg-blue-100" : ""
              }`}
              onClick={() => {
                onSelect(o.id, o.name);
                setIsOpen(false);
              }}
            >
              {o.name} {o.code ? `(${o.code})` : ""}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
