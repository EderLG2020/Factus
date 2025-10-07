export default function CreditNoteDetails({ note }) {
  if (!note) return null;

  return (
    <div className="space-y-4 text-sm">
      {/* Encabezado */}
      <div className="border-b pb-2">
        <h2 className="text-lg font-semibold">
          Nota de Crédito - {note.number}
        </h2>
        <p className="text-gray-500">Referencia: {note.reference_code}</p>
      </div>

      {/* Cliente */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <h3 className="font-semibold mb-1">Cliente</h3>
          <p>{note.names}</p>
          <p className="text-gray-500">{note.identification}</p>
          {note.email && <p className="text-gray-500">{note.email}</p>}
        </div>
        <div>
          <h3 className="font-semibold mb-1">Representación</h3>
          <p>{note.graphic_representation_name}</p>
          {note.company && <p>{note.company}</p>}
          {note.trade_name && <p>{note.trade_name}</p>}
        </div>
      </div>

      {/* Estado */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <h3 className="font-semibold mb-1">Estado</h3>
          {note.status === 1 ? (
            <span className="px-2 py-1 rounded bg-green-100 text-green-800 text-xs">Activo</span>
          ) : (
            <span className="px-2 py-1 rounded bg-red-100 text-red-800 text-xs">Inactivo</span>
          )}
        </div>
      </div>

      {/* Total */}
      <div>
        <h3 className="font-semibold mb-1">Total</h3>
        <p className="text-lg font-bold">{note.total}</p>
      </div>

      {/* Errores */}
      {note.errors && note.errors.length > 0 && (
        <div className="bg-red-50 border border-red-200 rounded p-3">
          <h3 className="font-semibold text-red-700 mb-2">Errores</h3>
          <ul className="list-disc ml-5 text-red-600 text-xs">
            {note.errors.map((err, idx) => (
              <li key={idx}>{err}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Fecha */}
      <div>
        <h3 className="font-semibold mb-1">Creación</h3>
        <p>{note.created_at}</p>
      </div>
    </div>
  );
}
