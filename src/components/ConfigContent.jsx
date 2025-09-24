export default function ConfigContent() {
  return (
    <div className="space-y-4">
      <p className="text-gray-700 dark:text-gray-300">Aquí puedes cambiar tus preferencias.</p>
      <div>
        <label className="block text-sm mb-1">Tema</label>
        <select className="w-full rounded-lg border px-2 py-1 dark:bg-gray-800 dark:text-white">
          <option>Claro</option>
          <option>Oscuro</option>
          <option>Sistema</option>
        </select>
      </div>
    </div>
  );
}
