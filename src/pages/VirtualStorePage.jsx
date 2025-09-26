import { useState } from "react";
import data from "../data/data.json";
import { ShoppingCart } from "lucide-react";
import Cart from "@/components/Cart/Cart";
import SearchBar from "@/components/SearchBar";
import ProductList from "@/components/Product/ProductList";
import Pagination from "@/components/Pagination";
import { motion } from "framer-motion";

export default function ProductPage() {
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const itemsPerPage = 6;

  // --- Buscar productos ---
  const filteredItems = data.items.filter((item) => {
    const query = search.toLowerCase();
    return (
      item.name.toLowerCase().includes(query) ||
      item.code_reference.toLowerCase().includes(query) ||
      item.note.toLowerCase().includes(query)
    );
  });

  // --- Paginación ---
  const totalPages = Math.ceil(filteredItems.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedItems = filteredItems.slice(startIndex, startIndex + itemsPerPage);

  // --- Funciones carrito ---
  const addToCart = (product) => {
    setCart((prev) => {
      const exist = prev.find((p) => p.id === product.id);
      if (exist) {
        return prev.map((p) =>
          p.id === product.id && p.quantity > p.buyQuantity
            ? { ...p, buyQuantity: p.buyQuantity + 1 }
            : p
        );
      } else {
        return [...prev, { ...product, buyQuantity: 1 }];
      }
    });
  };

  const removeFromCart = (id) => setCart((prev) => prev.filter((item) => item.id !== id));

  const updateQuantity = (id, value, max) => {
    const newValue = Math.max(1, Math.min(max, Number(value) || 1));
    setCart((prev) =>
      prev.map((item) => (item.id === id ? { ...item, buyQuantity: newValue } : item))
    );
  };

  const increaseQuantity = (id) =>
    setCart((prev) =>
      prev.map((item) =>
        item.id === id && item.buyQuantity < item.quantity
          ? { ...item, buyQuantity: item.buyQuantity + 1 }
          : item
      )
    );

  const decreaseQuantity = (id) =>
    setCart((prev) =>
      prev.map((item) =>
        item.id === id && item.buyQuantity > 1
          ? { ...item, buyQuantity: item.buyQuantity - 1 }
          : item
      )
    );

  const cancelPurchase = () => setCart([]);
  const totalPrice = cart.reduce((acc, item) => acc + item.price * item.buyQuantity, 0);

  return (
    <motion.div
      className="p-6 min-h-screen transition-colors relative"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      {/* Header */}
      <div className="flex justify-between items-center mb-6 relative">
        <motion.h1
          className="text-2xl font-bold text-gray-900 dark:text-white"
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
        >
          Tienda Virtual
        </motion.h1>

        {/* Botón carrito */}
        <div className="relative">
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsCartOpen(!isCartOpen)}
            className="relative top-2"
          >
            <ShoppingCart
              className={`w-9 h-9 ${
                cart.length > 0
                  ? "text-green-600 dark:text-green-400"
                  : "text-gray-600 dark:text-gray-400"
              }`}
            />
            {cart.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs rounded-full px-2">
                {cart.length}
              </span>
            )}
          </motion.button>

          {/* Carrito */}
          <Cart
            cart={cart}
            isOpen={isCartOpen}
            onClose={() => setIsCartOpen(false)}
            removeFromCart={removeFromCart}
            increaseQuantity={increaseQuantity}
            decreaseQuantity={decreaseQuantity}
            updateQuantity={updateQuantity}
            cancelPurchase={cancelPurchase}
            totalPrice={totalPrice}
          />
        </div>
      </div>

      {/* Buscador */}
      <SearchBar search={search} setSearch={setSearch} setCurrentPage={setCurrentPage} />

      {/* Productos */}
      <ProductList items={paginatedItems} addToCart={addToCart} />

      {/* Paginación */}
      <Pagination
        totalPages={totalPages}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />
    </motion.div>
  );
}
