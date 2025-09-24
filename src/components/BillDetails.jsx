export default function BillDetails({ bill }) {
  if (!bill) return null;

  return (
    <div className="space-y-4 text-sm">
      {/* Encabezado */}
      <div className="border-b pb-2">
        <h2 className="text-lg font-semibold">
          {bill.document?.name} - {bill.number}
        </h2>
        <p className="text-gray-500">Referencia: {bill.reference_code}</p>
      </div>

      {/* Cliente */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <h3 className="font-semibold mb-1">Cliente</h3>
          <p>{bill.names}</p>
          <p className="text-gray-500">{bill.identification}</p>
          <p className="text-gray-500">{bill.email}</p>
        </div>
        <div>
          <h3 className="font-semibold mb-1">Representación</h3>
          <p>{bill.graphic_representation_name}</p>
          {bill.company && <p>{bill.company}</p>}
          {bill.trade_name && <p>{bill.trade_name}</p>}
        </div>
      </div>

      {/* Estado y Pago */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <h3 className="font-semibold mb-1">Estado</h3>
          {bill.status === 1 ? (
            <span className="px-2 py-1 rounded bg-green-100 text-green-800 text-xs">Validado</span>
          ) : (
            <span className="px-2 py-1 rounded bg-red-100 text-red-800 text-xs">No validado</span>
          )}
        </div>
        <div>
          <h3 className="font-semibold mb-1">Forma de Pago</h3>
          <p>
            {bill.payment_form?.name} ({bill.payment_form?.code})
          </p>
        </div>
      </div>

      {/* Totales */}
      <div>
        <h3 className="font-semibold mb-1">Total</h3>
        <p className="text-lg font-bold">{bill.total}</p>
      </div>

      {/* Errores */}
      {bill.errors && Object.keys(bill.errors).length > 0 && (
        <div className="bg-red-50 border border-red-200 rounded p-3">
          <h3 className="font-semibold text-red-700 mb-2">Errores</h3>
          <ul className="list-disc ml-5 text-red-600 text-xs">
            {Object.entries(bill.errors).map(([code, msg]) => (
              <li key={code}>
                <strong>{code}</strong>: {msg}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Fechas */}
      <div>
        <h3 className="font-semibold mb-1">Creación</h3>
        <p>{bill.created_at}</p>
      </div>
    </div>
  );
}
