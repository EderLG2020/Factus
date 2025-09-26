import { X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import CartItem from "./CartItem";

export default function Cart({
  cart,
  isOpen,
  onClose,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  updateQuantity,
  cancelPurchase,
  totalPrice,
}) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 50 }}
          transition={{ type: "spring", stiffness: 120, damping: 20 }}
          className="absolute right-0 top-14 w-80 
                     bg-white dark:bg-[#1e293b] 
                     rounded-xl shadow-xl border dark:border-gray-700 
                     flex flex-col z-50"
        >
          {/* Header */}
          <div className="flex justify-between items-center p-4 border-b dark:border-gray-700">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Carrito</h2>
            <button onClick={onClose}>
              <X className="w-6 h-6 text-gray-500 dark:text-gray-300 hover:text-red-600" />
            </button>
          </div>

          {/* Lista */}
          <motion.div
            className={`p-4 space-y-4 pr-2 ${
              cart.length > 3
                ? "max-h-80 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-gray-800"
                : ""
            }`}
            layout
          >
            {cart.length === 0 ? (
              <p className="text-gray-500 dark:text-gray-400 text-center">El carrito está vacío</p>
            ) : (
              <AnimatePresence>
                {cart.map((item) => (
                  <CartItem
                    key={item.id}
                    item={item}
                    removeFromCart={removeFromCart}
                    increaseQuantity={increaseQuantity}
                    decreaseQuantity={decreaseQuantity}
                    updateQuantity={updateQuantity}
                  />
                ))}
              </AnimatePresence>
            )}
          </motion.div>

          {/* Footer */}
          {cart.length > 0 && (
            <div className="p-4 border-t dark:border-gray-700">
              <div className="flex justify-between items-center font-semibold text-gray-900 dark:text-gray-200 mb-3">
                <span>Total:</span>
                <span>${totalPrice.toLocaleString("es-CO")}</span>
              </div>
              <div className="flex justify-between space-x-2">
                <button
                  onClick={cancelPurchase}
                  className="w-1/2 py-2 rounded-lg bg-gray-200 dark:bg-gray-600 text-gray-800 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-500"
                >
                  Cancelar
                </button>
                <button
                  onClick={() => {
                    console.log("Productos a comprar:", cart);
                    console.log("Total:", totalPrice.toLocaleString("es-CO"));
                  }}
                  className="w-1/2 py-2 rounded-lg bg-green-600 text-white hover:bg-green-700"
                >
                  Comprar
                </button>
              </div>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
