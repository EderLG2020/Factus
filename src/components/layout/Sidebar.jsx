import { Users, FileText, FileMinus,Hash, LogOut } from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";

const modules = [
  { name: "Clientes", icon: Users, path: "/clientes" },
  { name: "Facturación", icon: FileText, path: "/facturacion" },
  { name: "Notas de crédito", icon: FileMinus, path: "/notas" },
  { name: "Rango de numeraciòn", icon: Hash, path: "/RangeNumerationPage" },
];
export default function Sidebar({ isOpen }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    navigate("/");
  };

  return (
    <div
      className={`h-screen flex flex-col transition-all duration-500
        ${isOpen ? "w-64" : "w-20"}
        backdrop-blur-3xl
        bg-white/20 dark:bg-gray-900/80
        border-r border-white/30 dark:border-gray-700/30
        shadow-lg`}
    >
      <nav className="flex-1 p-5">
        {modules.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `relative group flex items-center gap-4 p-3 rounded-xl cursor-pointer mb-4 transition-all duration-300
             ${
               isActive
                 ? "bg-gradient-to-r from-purple-500/60 to-pink-500/60 text-white shadow-lg hover:scale-105"
                 : "text-gray-200 hover:bg-white/10 dark:hover:bg-white/20 hover:scale-105"
             }`
            }
          >
            {({ isActive }) => (
              <>
                <item.icon
                  size={22}
                  className={isActive ? "text-gray-900 dark:text-white" : "text-gray-200"}
                />
                {isOpen && <span className="font-medium">{item.name}</span>}

                {!isOpen && (
                  <span
                    className="absolute left-20 backdrop-blur-lg
                      bg-white/20 dark:bg-gray-800/30 text-white text-xs font-medium rounded-xl px-3 py-1.5
                      shadow-sm opacity-0 group-hover:opacity-100 transition-all duration-300"
                  >
                    {item.name}
                  </span>
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Logout */}
      <div className="p-5 border-t border-white/20 dark:border-gray-700/30">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 w-full p-3 rounded-xl
            bg-red-500/70 dark:bg-red-500/40 text-white font-semibold
            hover:bg-red-500/50 dark:hover:bg-red-500/60
            shadow-sm hover:scale-105 transition-all duration-300"
        >
          <LogOut size={22} />
          {isOpen && <span>Salir</span>}
        </button>
      </div>
    </div>
  );
}
