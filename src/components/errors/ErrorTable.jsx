// src/components/errors/ErrorTable.jsx
export default function ErrorTable({ errorList }) {
  return (
    <div className="overflow-x-auto max-h-[60vh]">
      <table className="w-full text-left border border-gray-300 dark:border-gray-700 rounded">
        <thead className="bg-gray-100 dark:bg-gray-800 sticky top-0">
          <tr>
            <th className="px-4 py-2 border-b border-gray-300 dark:border-gray-700">
              Campo
            </th>
            <th className="px-4 py-2 border-b border-gray-300 dark:border-gray-700">
              Mensaje
            </th>
          </tr>
        </thead>
        <tbody>
          {errorList.map((err, idx) => (
            <tr
              key={idx}
              className="odd:bg-gray-50 even:bg-gray-100 dark:odd:bg-gray-900 dark:even:bg-gray-800"
            >
              <td className="px-4 py-2 border-b border-gray-300 dark:border-gray-700">
                {err.field}
              </td>
              <td className="px-4 py-2 border-b border-gray-300 dark:border-gray-700">
                {err.message}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
