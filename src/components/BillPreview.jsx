// src/components/facturacion/BillPreview.jsx
import { useEffect, useState } from "react";
import { getBillByCode } from "@/api/factureApi";

export default function BillPreview({ code }) {
  const [bill, setBill] = useState(null);

  useEffect(() => {
    getBillByCode(code)
      .then(setBill)
      .catch((err) => console.error(err));
  }, [code]);

  if (!bill) {
    return (
      <div className="flex items-center justify-center h-[80vh]">
        <p className="text-gray-600 dark:text-gray-300">Cargando factura...</p>
      </div>
    );
  }

  return (
    <div
      className="bg-white dark:bg-gray-800 rounded-lg shadow mx-auto p-8"
      style={{
        width: "794px", // Ancho aproximado A4 a 96dpi
        minHeight: "1123px", // Alto aproximado A4 a 96dpi
      }}
    >
      {/* Empresa */}
      <div className="flex items-center gap-4 mb-6">
        <img src={bill.company.url_logo} alt="logo" className="h-16 rounded" />
        <div>
          <h2 className="text-2xl font-semibold">{bill.company.name}</h2>
          <p>
            NIT: {bill.company.nit}-{bill.company.dv}
          </p>
          <p>
            {bill.company.direction}, {bill.company.municipality}
          </p>
        </div>
      </div>

      <hr className="my-6 border-gray-300 dark:border-gray-600" />

      {/* Cliente */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold">Cliente</h3>
        <p>
          <b>Nombre:</b> {bill.customer.names}
        </p>
        <p>
          <b>Identificación:</b> {bill.customer.identification}
        </p>
        <p>
          <b>Email:</b> {bill.customer.email}
        </p>
        <p>
          <b>Tel:</b> {bill.customer.phone}
        </p>
        <p>
          <b>Dirección:</b> {bill.customer.address}
        </p>
      </div>

      {/* Factura */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold">Factura</h3>
        <p>
          <b>Número:</b> {bill.bill.number}
        </p>
        <p>
          <b>Referencia:</b> {bill.bill.reference_code}
        </p>
        <p>
          <b>CUFE:</b> {bill.bill.cufe}
        </p>
        <p>
          <b>Validada:</b> {bill.bill.validated}
        </p>
        <img src={bill.bill.qr_image} alt="QR Factura" className="h-32 mt-3" />
      </div>

      {/* Totales */}
      <div className="mt-8">
        <h3 className="text-lg font-semibold mb-4">Totales</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <b>Subtotal</b>
            <p>{bill.bill.gross_value}</p>
          </div>
          <div>
            <b>Impuestos</b>
            <p>{bill.bill.tax_amount}</p>
          </div>
          <div>
            <b>Descuento</b>
            <p>{bill.bill.discount}</p>
          </div>
          <div>
            <b>Total</b>
            <p className="text-xl font-bold">{bill.bill.total}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
