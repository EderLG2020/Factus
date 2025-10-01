/* eslint-disable no-unused-vars */
import { useSelector, useDispatch } from "react-redux";
import { useEffect } from "react";
import { hideAlert } from "./alertSlice";
import { CheckCircle, XCircle, AlertTriangle, Info } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { IoCloseSharp } from "react-icons/io5";

export default function Alert() {
  const { title, message, type, isVisible, autoClose, duration } = useSelector(
    (state) => state.alert
  );
  const dispatch = useDispatch();

  useEffect(() => {
    if (isVisible && autoClose) {
      const timer = setTimeout(() => {
        dispatch(hideAlert());
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [isVisible, autoClose, duration, dispatch]);

  const styles = {
    success: "bg-green-100 border-green-500 text-green-700",
    error: "bg-red-100 border-red-500 text-red-700",
    warning: "bg-yellow-100 border-yellow-500 text-yellow-700",
    info: "bg-blue-100 border-blue-500 text-blue-700",
  };

  const icons = {
    success: <CheckCircle className="w-5 h-5" />,
    error: <XCircle className="w-5 h-5" />,
    warning: <AlertTriangle className="w-5 h-5" />,
    info: <Info className="w-5 h-5" />,
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: -20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.9 }}
          transition={{ duration: 0.3 }}
          className={`fixed top-4 right-4 max-w-sm w-full border-l-4 p-4 rounded-lg shadow-lg z-50 ${styles[type]}`}
        >
          <div className="flex items-start gap-3">
            {icons[type]}
            <div className="flex-1">
              {title && <h3 className="font-semibold">{title}</h3>}
              <p className="text-sm">{message}</p>
            </div>
            <button
              onClick={() => dispatch(hideAlert())}
              className="ml-2 text-lg font-bold hover:opacity-70"
            >
              <IoCloseSharp />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
