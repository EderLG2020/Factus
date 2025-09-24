import { Menu, User, Settings, LogOut } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import ThemeToggle from "../ThemeToggle";
import { useDispatch } from "react-redux";
import { openModal } from "../../features/modal/modalSlice";
import { showAlert } from "../../features/alert/alertSlice";
import ConfigContent from "../../components/ConfigContent";
import ClockNavbar from "../ClockNavbar";

export default function Navbar({ toggleSidebar }) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    dispatch(
      showAlert({
        title: "Sesión cerrada",
        message: "Has cerrado sesión correctamente.",
        type: "success",
      })
    );
    navigate("/");
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header
      className="h-16 backdrop-blur-xl
        bg-white dark:bg-gray-900/90
        border-b border-white/20 dark:border-gray-700/30
        flex items-center px-6 shadow-sm transition-all duration-500"
    >
      <button
        onClick={toggleSidebar}
        className="p-2 rounded-lg hover:bg-white/20 dark:hover:bg-gray-700/40 transition-colors mr-4 text-gray-800 dark:text-gray-200"
      >
        <Menu size={22} />
      </button>

      <h1 className="text-xl font-semibold text-gray-900 dark:text-gray-100 tracking-wide">
        Dashboard
      </h1>

      <div className="ml-auto flex items-center gap-4 relative" ref={menuRef}>
        <ClockNavbar />

        <ThemeToggle />

        <button onClick={() => setOpen(!open)} className="flex items-center focus:outline-none">
          <img
            src="https://ui-avatars.com/api/?name=User&background=ccc&color=000"
            alt="avatar"
            className="w-10 h-10 rounded-full border border-white/30 dark:border-gray-600 shadow-sm hover:scale-105 transition-transform"
          />
        </button>

        {open && (
          <div
            className="absolute right-0 top-14
      bg-white dark:bg-gray-900/80
      border border-white/20 dark:border-gray-700/30
      rounded-xl shadow-lg "
          >
            <ul className="flex flex-col py-2">
              <li
                onClick={() =>
                  dispatch(
                    showAlert({
                      title: "Perfil",
                      message: "Has abierto tu perfil.",
                      type: "info",
                    })
                  )
                }
                className="px-4 py-2 flex items-center gap-2 hover:bg-white/90 dark:hover:bg-gray-700/90 cursor-pointer transition-all text-gray-900 dark:text-gray-100"
              >
                <User size={18} /> Perfil
              </li>

              <li
                onClick={() =>
                  dispatch(
                    openModal({
                      title: "Configuración",
                      content: <ConfigContent />,
                      size: "md",
                      showActions: true,
                      onConfirm: () =>
                        dispatch(
                          showAlert({
                            title: "Configuración",
                            message: "Se guardaron los cambios correctamente.",
                            type: "success",
                          })
                        ),
                    })
                  )
                }
                className="px-4 py-2 flex items-center gap-2 hover:bg-white/90 dark:hover:bg-gray-700/90 cursor-pointer transition-all text-gray-900 dark:text-gray-100"
              >
                <Settings size={18} /> Configuración
              </li>

              <li
                onClick={() =>
                  dispatch(
                    showAlert({
                      title: "Advertencia",
                      message: "Recuerda revisar tu correo antes de continuar.",
                      type: "warning",
                      duration: 6000,
                    })
                  )
                }
                className="px-4 py-2 flex items-center gap-2 text-yellow-500 hover:bg-yellow-500/20 dark:hover:bg-yellow-700/30 cursor-pointer transition-all"
              >
                Probar Warning
              </li>

              <li
                onClick={() =>
                  dispatch(
                    showAlert({
                      title: "Error",
                      message: "Algo salió mal al cargar tu perfil.",
                      type: "error",
                      autoClose: false,
                    })
                  )
                }
                className="px-4 py-2 flex items-center gap-2 text-red-500 hover:bg-red-500/20 dark:hover:bg-red-700/30 cursor-pointer transition-all"
              >
                Probar Error
              </li>

              {/* Logout */}
              <li
                onClick={handleLogout}
                className="px-4 py-2 flex items-center gap-2 text-red-500 hover:bg-red-500/20 dark:hover:bg-red-700/30 cursor-pointer transition-all"
              >
                <LogOut size={18} /> Cerrar sesión
              </li>
            </ul>
          </div>
        )}
      </div>
    </header>
  );
}
