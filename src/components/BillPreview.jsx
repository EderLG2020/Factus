// src/components/facturacion/BillPreview.jsx
import { useEffect, useState } from "react";
import { downloadBillPDF, getBillByCode } from "@/api/factureApi";
import { FiDownload } from "react-icons/fi";

export default function BillPreview({ code }) {
  const [bill, setBill] = useState(null);
  const [format, setFormat] = useState("A4"); // "A4" | "Ticket" | "MediaCarta"
const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    getBillByCode(code)
      .then((res) => setBill(res.data || res))
      .catch((err) => console.error("Error cargando factura:", err));
  }, [code]);

    const handleDownloadPDF = async () => {
    if (!bill?.bill?.number) return;
    try {
      setDownloading(true);
      await downloadBillPDF(bill.bill.number);
    } catch (error) {
      console.error("❌ Error al descargar el PDF:", error);
      alert("Error al descargar el PDF. Revisa la consola o logs.");
    } finally {
      setDownloading(false);
    }
  };

  if (!bill) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <p className="text-gray-600">Cargando factura...</p>
      </div>
    );
  }

  const formats = {
    A4: { width: "794px", minHeight: "1123px" }, // tamaño A4
    MediaCarta: { width: "794px", minHeight: "561px" }, // media hoja
    Ticket: { width: "360px", minHeight: "600px" }, // ticket con altura mínima
  };

  return (
    <div className="flex flex-col gap-4 bg-gray-200 dark:bg-gray-900 p-6">
      {/* Carrusel de formatos */}
      <div className="flex justify-center gap-3 mb-2">
        {["A4", "MediaCarta", "Ticket"].map((f) => (
          <button
            key={f}
            onClick={() => setFormat(f)}
            className={`px-3 py-2 rounded-lg shadow text-sm transition ${
              format === f
                ? "bg-blue-600 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            {f === "A4" && "📄 A4"}
            {f === "MediaCarta" && "📰 Media Carta"}
            {f === "Ticket" && "🧾 Ticket"}
          </button>
        ))}
      </div>
  {/* Botón descargar PDF */}
       <button
          onClick={handleDownloadPDF}
          disabled={downloading}
          className="flex items-center gap-2 px-3 py-2 rounded-lg bg-black text-white text-sm font-medium hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-200 transition disabled:opacity-50"
        >
          <FiDownload size={16} />
          {downloading ? "Descargando..." : "Descargar PDF"}
        </button>

      {/* Contenedor de la factura */}
      <div className="flex justify-center">
        <div
          className="bg-white text-gray-900 rounded-lg shadow-lg p-6 print:shadow-none print:rounded-none"
          style={formats[format]}
        >
          {/* === CONTENIDO FACTURA === */}
          <div className="page flex flex-col h-full">
            {/* Empresa */}
            <div className="flex items-center gap-4 mb-4">
              <img src={bill.company.url_logo} alt="logo" className="h-14 rounded" />
              <div>
                <h2 className="text-xl font-semibold">{bill.company.name}</h2>
                <p>
                  NIT: {bill.company.nit}-{bill.company.dv}
                </p>
                <p>
                  {bill.company.direction}, {bill.company.municipality}
                </p>
                <p>
                  Tel: {bill.company.phone} · {bill.company.email}
                </p>
                <p>Actividad: {bill.company.economic_activity}</p>
              </div>
            </div>

            <hr className="my-4 border-gray-300" />

            {/* Establecimiento */}
            <div className="mb-4 text-sm">
              <h3 className="font-semibold">Establecimiento</h3>
              <p>{bill.establishment.name}</p>
              <p>
                {bill.establishment.address}, {bill.establishment.municipality.name}
              </p>
              <p>
                Tel: {bill.establishment.phone_number} · {bill.establishment.email}
              </p>
            </div>

            {/* Cliente */}
            <div className="mb-4 text-sm">
              <h3 className="font-semibold">Cliente</h3>
              <p>
                <b>Nombre:</b> {bill.customer.names}
              </p>
              <p>
                <b>ID:</b> {bill.customer.identification}
              </p>
              <p>
                <b>Tipo:</b> {bill.customer.legal_organization?.name}
              </p>
              <p>
                <b>Tributo:</b> {bill.customer.tribute?.name}
              </p>
              <p>
                <b>Dirección:</b> {bill.customer.address}, {bill.customer.municipality?.name}
              </p>
              <p>
                <b>Email:</b> {bill.customer.email}
              </p>
              <p>
                <b>Tel:</b> {bill.customer.phone}
              </p>
            </div>

            {/* Resolución DIAN */}
            <div className="mb-4 text-sm">
              <h3 className="font-semibold">Resolución DIAN</h3>
              <p>
                <b>Prefijo:</b> {bill.numbering_range.prefix}
              </p>
              <p>
                <b>Rango:</b> {bill.numbering_range.from} - {bill.numbering_range.to}
              </p>
              <p>
                <b>Resolución:</b> {bill.numbering_range.resolution_number}
              </p>
              <p>
                <b>Vigencia:</b> {bill.numbering_range.start_date} → {bill.numbering_range.end_date}
              </p>
            </div>

            {/* Factura */}
            <div className="mb-4 text-sm">
              <h3 className="font-semibold">Factura</h3>
              <p>
                <b>Documento:</b> {bill.bill.document.name}
              </p>
              <p>
                <b>Operación:</b> {bill.bill.operation_type?.name}
              </p>
              <p>
                <b>Número:</b> {bill.bill.number}
              </p>
              <p>
                <b>Referencia:</b> {bill.bill.reference_code}
              </p>
              <p className="break-words">
                <b>CUFE:</b> {bill.bill.cufe}
              </p>
              <p>
                <b>Validada:</b> {bill.bill.validated}
              </p>
              {bill.bill.qr_image && (
                <img src={bill.bill.qr_image} alt="QR Factura" className="h-28 mt-2" />
              )}
            </div>

            {/* Totales */}
            <div className="mt-6">
              <h3 className="text-md font-semibold mb-2">Totales</h3>
              <div
                className={`grid ${
                  format === "Ticket" ? "grid-cols-1" : "grid-cols-2 md:grid-cols-4"
                } gap-4 text-center`}
              >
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
                  <p className="text-lg font-bold">{bill.bill.total}</p>
                </div>
              </div>
            </div>

            {/* Observaciones */}
            {bill.bill.observation && (
              <div className="mt-4 text-sm">
                <h3 className="font-semibold">Observaciones</h3>
                <p>{bill.bill.observation}</p>
              </div>
            )}

            {/* espacio vacío para completar hoja */}
            <div className="flex-grow" />
          </div>
        </div>
      </div>

      {/* CSS para impresión */}
      <style jsx>{`
        @media print {
          .page {
            page-break-after: always;
            width: 794px;
            min-height: 1123px; /* siempre respeta A4 en impresión */
          }
          body {
            background: white !important;
          }
        }
      `}</style>
    </div>
  );
}
