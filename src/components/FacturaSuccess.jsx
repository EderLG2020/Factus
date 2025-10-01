import { CheckCircle, Mail, FileText, Eye } from "lucide-react";
import { downloadBillPDF, downloadBillXML } from "@/api/factureApi";
import { sendEmail } from "../api/factureApi";

export default function FacturaSuccess({ bill, onViewDetail }) {
  const number = bill?.bill?.number;
  console.log("numero de documento es_ ", number);

  if (!bill) return null;

  const handleDownloadPDF = () => {
    downloadBillPDF(number);
  };

  const handleDownloadXML = () => {
    downloadBillXML(number);
  };

  const handleResendEmail = async () => {
    try {
      const { data } = await sendEmail(number);
      console.log("Respuesta de sendEmail:", data);

      if (data?.email) {
        alert(`📧 Se reenvió la factura al correo: ${data.email}`);
      }

      if (data?.pdf_base_64_encoded) {
        // Opcional: descargar automáticamente el PDF reenviado
        const link = document.createElement("a");
        link.href = `data:application/pdf;base64,${data.pdf_base_64_encoded}`;
        link.download = `factura_${number}.pdf`;
        link.click();
      }
    } catch (error) {
      console.error("Error reenviando correo:", error);
      alert("❌ No se pudo reenviar el correo");
    }
  };
  return (
    <div className="max-w-2xl mx-auto mt-6 rounded-2xl shadow-xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-6 space-y-6 transition-colors">
      {/* Mensaje de éxito */}
      <div className="flex items-center gap-3">
        <CheckCircle className="text-green-600 dark:text-green-400 w-7 h-7" />
        <h2 className="text-xl font-bold text-green-700 dark:text-green-300">
          {bill.message || "Factura registrada y validada con éxito"}
        </h2>
      </div>

      {/* Información principal */}
      <div className="grid grid-cols-2 gap-4 text-sm">
        <div>
          <p className="text-gray-500 dark:text-gray-400">Número de factura</p>
          <p className="font-semibold text-slate-800 dark:text-slate-100">{bill.bill.number}</p>
        </div>
        <div>
          <p className="text-gray-500 dark:text-gray-400">Referencia</p>
          <p className="font-semibold text-slate-800 dark:text-slate-100">
            {bill.bill.reference_code}
          </p>
        </div>
        <div>
          <p className="text-gray-500 dark:text-gray-400">Cliente</p>
          <p className="font-semibold text-slate-800 dark:text-slate-100">{bill.customer.names}</p>
        </div>
        <div>
          <p className="text-gray-500 dark:text-gray-400">Identificación</p>
          <p className="font-semibold text-slate-800 dark:text-slate-100">
            {bill.customer.identification}
          </p>
        </div>
        <div>
          <p className="text-gray-500 dark:text-gray-400">Total</p>
          <p className="font-bold text-blue-600 dark:text-blue-400">
            {new Intl.NumberFormat("es-CO", {
              style: "currency",
              currency: "COP",
            }).format(bill.bill.total)}
          </p>
        </div>
        <div>
          <p className="text-gray-500 dark:text-gray-400">Estado</p>
          <span className="px-2 py-1 rounded bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300 text-sm font-medium">
            {bill.bill.status}
          </span>
        </div>
        <div>
          <p className="text-gray-500 dark:text-gray-400">Fecha validación</p>
          <p className="font-semibold text-slate-800 dark:text-slate-100">
            {new Date(bill.bill.validated).toLocaleString()}
          </p>
        </div>
      </div>

      {/* QR si existe */}
      {bill.bill.qr_image && (
        <div className="flex flex-col items-center gap-2">
          <p className="text-gray-600 dark:text-gray-300 text-sm">QR de validación DIAN</p>
          <img
            src={bill.bill.qr_image}
            alt="QR Factura"
            className="w-40 h-40 border border-gray-200 dark:border-slate-700 rounded-lg shadow"
          />
        </div>
      )}

      {/* Acciones */}
      <div className="flex flex-wrap gap-3 justify-center pt-4">
        <button
          onClick={handleDownloadPDF}
          className="flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-300 dark:border-slate-700 bg-gray-50 dark:bg-slate-800 hover:bg-gray-100 dark:hover:bg-slate-700 transition"
        >
          <FileText className="w-4 h-4" />
          Descargar PDF
        </button>

        <button
          onClick={handleDownloadXML}
          className="flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-300 dark:border-slate-700 bg-gray-50 dark:bg-slate-800 hover:bg-gray-100 dark:hover:bg-slate-700 transition"
        >
          <FileText className="w-4 h-4" />
          Descargar XML
        </button>

        <button
          onClick={handleResendEmail}
          className="flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-300 dark:border-slate-700 bg-gray-50 dark:bg-slate-800 hover:bg-gray-100 dark:hover:bg-slate-700 transition"
        >
          <Mail className="w-4 h-4" />
          Reenviar correo
        </button>

        {onViewDetail && (
          <button
            onClick={() => onViewDetail(bill)}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white dark:bg-blue-500 dark:hover:bg-blue-600 transition"
          >
            <Eye className="w-4 h-4" />
            Ver detalle
          </button>
        )}
      </div>
    </div>
  );
}
