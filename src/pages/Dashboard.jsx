import { Link } from "react-router-dom";

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
      <p className="text-gray-600">
        Bienvenido al sistema 🎉 Aquí puedes ver un resumen de tus módulos.
      </p>

      {/* Cards de navegación */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link
          to="/clientes"
          className="bg-white p-6 rounded-xl shadow hover:shadow-md transition block"
        >
          <h2 className="text-lg font-semibold text-gray-700">Clientes</h2>
          <p className="text-gray-500 mt-2">Gestión de tus clientes.</p>
        </Link>

        <Link
          to="/facturacion"
          className="bg-white p-6 rounded-xl shadow hover:shadow-md transition block"
        >
          <h2 className="text-lg font-semibold text-gray-700">Facturación</h2>
          <p className="text-gray-500 mt-2">Emisión y control de facturas.</p>
        </Link>

        <Link
          to="/notas"
          className="bg-white p-6 rounded-xl shadow hover:shadow-md transition block"
        >
          <h2 className="text-lg font-semibold text-gray-700">Notas de crédito</h2>
          <p className="text-gray-500 mt-2">Manejo de notas de crédito.</p>
        </Link>
      </div>
    </div>
  );
}
