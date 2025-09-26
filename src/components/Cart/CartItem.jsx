import { Minus, Plus, Trash2 } from "lucide-react";
import { motion } from "framer-motion";

export default function CartItem({
  item,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  updateQuantity,
}) {
  return (
    <div className="overflow-x-hidden">
      {" "}
      {/* <- evita que se vea fuera */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -50 }}
        transition={{ type: "spring", stiffness: 120, damping: 20 }}
        className="flex items-center justify-between border-b pb-2"
      >
        {/* Imagen + info */}
        <div className="flex items-center space-x-3">
          <motion.img
            src={item.image}
            alt={item.name}
            className="w-12 h-12 object-contain rounded-md"
            whileHover={{ scale: 1.1, rotate: 2 }}
            transition={{ type: "spring", stiffness: 200, damping: 10 }}
          />
          <div>
            <p className="text-gray-900 dark:text-gray-200 font-medium text-sm">{item.name}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              ${item.price.toLocaleString("es-CO")}
            </p>
          </div>
        </div>

        {/* Controles */}
        <div className="flex items-center space-x-1">
          <motion.button
            whileTap={{ scale: 0.85 }}
            whileHover={{ scale: 1.1 }}
            onClick={() => decreaseQuantity(item.id)}
            className="p-1 rounded bg-gray-200 dark:bg-gray-700"
          >
            <Minus size={14} />
          </motion.button>

          <motion.input
            type="number"
            value={item.buyQuantity}
            min="1"
            max={item.quantity}
            onChange={(e) => updateQuantity(item.id, e.target.value, item.quantity)}
            className="w-12 text-center border rounded-md text-sm dark:bg-gray-800 dark:text-gray-200 
                       [&::-webkit-inner-spin-button]:appearance-none 
                       [&::-webkit-outer-spin-button]:appearance-none 
                       [-moz-appearance:textfield]"
            whileFocus={{ scale: 1.05, borderColor: "#3b82f6" }}
            transition={{ duration: 0.2 }}
          />

          <motion.button
            whileTap={{ scale: 0.85 }}
            whileHover={{ scale: 1.1 }}
            onClick={() => increaseQuantity(item.id)}
            className="p-1 rounded bg-gray-200 dark:bg-gray-700"
          >
            <Plus size={14} />
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.9, rotate: -10 }}
            whileHover={{ scale: 1.15, color: "#dc2626" }}
            onClick={() => removeFromCart(item.id)}
            className="ml-1 text-red-600 hover:text-red-800"
          >
            <Trash2 size={16} />
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}
