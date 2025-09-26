import { motion } from "framer-motion";

export default function ProductCard({ item, addToCart }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: "spring", stiffness: 120, damping: 15 }}
      whileHover={{
        scale: 1.03,
        y: -4,
        boxShadow: "0 12px 30px rgba(0,0,0,0.15)",
      }}
      className="bg-white dark:bg-[#1e293b] shadow-md rounded-2xl p-4 border 
                 border-gray-200 dark:border-gray-700 flex flex-col transform-gpu"
    >
      {/* Imagen con animación de zoom */}
      <motion.img
        src={item.image}
        alt={item.name}
        className="w-full h-48 object-contain rounded-md mb-4"
        whileHover={{ scale: 1.05 }}
        transition={{ type: "spring", stiffness: 200, damping: 15 }}
      />

      {/* Nombre */}
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{item.name}</h3>

      {/* Nota */}
      <p className="text-sm text-gray-500 dark:text-gray-400">{item.note}</p>

      {/* Precio */}
      <div className="mt-3">
        <span className="text-xl font-bold text-green-600">
          ${item.price.toLocaleString("es-CO")}
        </span>
        <span className="ml-2 text-gray-500 dark:text-gray-400 text-sm">
          + IVA {item.tax_rate}%
        </span>
      </div>

      {/* Código */}
      <p className="text-sm mt-2 text-gray-700 dark:text-gray-300">
        Código:{" "}
        <span className="font-mono text-gray-900 dark:text-gray-200">{item.code_reference}</span>
      </p>

      {/* Stock */}
      <p className="text-sm mt-1">
        Stock disponible:{" "}
        <span className={item.quantity > 0 ? "text-green-600" : "text-red-500"}>
          {item.quantity}
        </span>
      </p>

      {/* Botón */}
      {item.quantity > 0 ? (
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => addToCart(item)}
          className="mt-4 w-full bg-blue-600 dark:bg-blue-500 text-white 
                     py-2 px-4 rounded-lg hover:bg-blue-700 
                     dark:hover:bg-blue-600 transition"
        >
          Agregar al carrito
        </motion.button>
      ) : (
        <button
          className="mt-4 w-full bg-gray-400 dark:bg-gray-600 text-white 
                     py-2 px-4 rounded-lg cursor-not-allowed"
          disabled
        >
          Sin stock
        </button>
      )}
    </motion.div>
  );
}
