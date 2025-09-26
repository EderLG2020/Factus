import { motion } from "framer-motion";
import ProductCard from "./ProductCard";

export default function ProductList({ items, addToCart }) {
  // --- Variantes para animación secuencial ---
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1, // delay entre cada card
      },
    },
  };

  const item = {
    hidden: { opacity: 0, scale: 0.9, y: 20 },
    show: { opacity: 1, scale: 1, y: 0 },
  };

  return (
    <motion.div
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
      variants={container}
      initial="hidden"
      animate="show"
    >
      {items.map((product) => (
        <motion.div
          key={product.id}
          variants={item}
          whileHover={{
            scale: 1.03,
            boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
          }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
        >
          <ProductCard item={product} addToCart={addToCart} />
        </motion.div>
      ))}
    </motion.div>
  );
}
