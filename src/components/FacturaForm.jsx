import { useState, useEffect } from "react";
import { HiPlus, HiMinus } from "react-icons/hi";
import data from "@/data/data.json";
import { generateReferenceCode } from "@/utils/generateReferenceCode.js";
import { createFacture } from "@/api/factureApi";
import FacturaSuccess from "./FacturaSuccess";
import { openModal, closeModal } from "@/features/modal/modalSlice";
import { useDispatch } from "react-redux";
import { hideLoading, showLoading } from "@/store/loadingSlice";
import { Info } from "lucide-react";
import ErrorTable from "./errors/ErrorTable";
import ItemsTable from "./ItemsTable";
import ClienteSelect from "./ClienteSelect";
import EstablecimientoForm from "./EstablecimientoForm";
import AllowanceChargeForm from "./AllowanceChargeForm";
import PaymentSelector from "./PaymentSelector";

export default function FacturaForm({
  numberingRanges = [],
  // products = [],
  // onSubmit,
}) {
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [items, setItems] = useState([]);
  const [isEstablishment, setIsEstablishment] = useState(false);
  const [ranges, setRanges] = useState([]);
  const [establishment, setEstablishment] = useState({
    name: "",
    address: "",
    phone: "",
    email: "",
    municipality_id: "",
  });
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
  const [selectedNumberingRange, setSelectedNumberingRange] = useState(null);
  const dispatch = useDispatch();

 useEffect(() => {
    setRanges(numberingRanges);
    if (numberingRanges.length > 0)
      setSelectedNumberingRange(numberingRanges[0].id);
  }, [numberingRanges]);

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
            content: `Todos los campos del producto ${
              i + 1
            } son obligatorios y deben ser válidos.`,
            showActions: true,
            onConfirm: () => dispatch(closeModal({ order: 1 })),
            order: 1,
          })
        );
      }
    }

    const payload = {
      document: "01",
      numbering_range_id: selectedNumberingRange,
      reference_code: generateReferenceCode(),
      observation: "",
      payment_form: paymentForm,
      payment_method_code: paymentMethod,

      ...(isEstablishment && {
        establishment: {
          name: establishment.name,
          address: establishment.address,
          phone_number: establishment.phone,
          email: establishment.email,
          municipality_id: establishment.municipality_id,
        },
      }),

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
        identification_document_id:
          selectedCustomer?.identification_document_id,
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

      ...(allowanceCharge.active && {
        allowance_charges: [
          {
            concept_type: allowanceCharge.concept_type,
            is_surcharge: allowanceCharge.is_surcharge,
            reason: allowanceCharge.reason,
            base_amount: allowanceCharge.base_amount,
            amount: allowanceCharge.amount,
          },
        ],
      }),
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
          order: 1,
        })
      );
    } catch (error) {
      const responseData = error.response?.data;
      let errorList = [];

      if (responseData?.errors && Array.isArray(responseData.errors)) {
        errorList = responseData.errors.map((e) => ({
          field: "General",
          message: e.message,
        }));
      } else if (
        responseData?.errors &&
        typeof responseData.errors === "object"
      ) {
        errorList = Object.entries(responseData.errors).flatMap(
          ([field, messages]) =>
            messages.map((msg) => ({ field, message: msg }))
        );
      } else if (
        responseData?.data?.errors &&
        typeof responseData.data.errors === "object"
      ) {
        errorList = Object.entries(responseData.data.errors).flatMap(
          ([field, messages]) =>
            messages.map((msg) => ({ field, message: msg }))
        );
      } else if (responseData?.message) {
        errorList = [{ field: "General", message: responseData.message }];
      } else {
        errorList = [{ field: "General", message: error.message }];
      }

      dispatch(
        openModal({
          title: "Error al crear factura",
          size: "xl",
          content: <ErrorTable errorList={errorList} />,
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
      {/*  Toggle establecimiento */} 
      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          checked={isEstablishment}
          onChange={(e) => setIsEstablishment(e.target.checked)}
          className="w-5 h-5 accent-blue-500 dark:accent-blue-400"
        />
        <label className="font-semibold">Factura con establecimiento</label>
      </div>

      {/*  Campos establecimiento */}
      {isEstablishment && (
      <EstablecimientoForm 
        establishment={establishment} 
        setEstablishment={setEstablishment} 
      />
      )}


      {/* Clientes */}

      <div className="grid grid-cols-2 gap-4">
        <div>

        <ClienteSelect
          data={data}
          selectedCustomer={selectedCustomer}
          setSelectedCustomer={setSelectedCustomer}
          onNewCustomer={() => console.log("Abrir modal para nuevo cliente")}
        />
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
            {ranges.map((range) => (
              <option key={range.id} value={range.id}>
                {range.document} ({range.prefix} {range.current})
              </option>
            ))}
          </select>

        </div>
      </div>

      {/* Items */}
      <div>

      <ItemsTable
        items={items}
        setItems={setItems}
        data={data}
        handleAddItem={handleAddItem}
        handleItemChange={handleItemChange}
      />
      </div>

      {/* Recarga */}
      {!isEstablishment && (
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
        <AllowanceChargeForm
          allowanceCharge={allowanceCharge}
          setAllowanceCharge={setAllowanceCharge}
        />
      )}

      </div>
      )}
      
      {/* Forma de pago */}

      <PaymentSelector
  data={data}
  paymentForm={paymentForm}
  setPaymentForm={setPaymentForm}
  paymentMethod={paymentMethod}
  setPaymentMethod={setPaymentMethod}
/>

      <button
        onClick={handleSubmit}
        className="bg-blue-600 dark:bg-blue-500 text-white p-2 rounded mt-4 w-full"
      >
        Generar Factura
      </button>
    </div>
  );
}
