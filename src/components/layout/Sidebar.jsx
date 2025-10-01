import { useState } from "react";
import { Users, FileText, FileMinus, Hash, LogOut } from "lucide-react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";

const modules = [
  { name: "Facturación", icon: FileText, path: "/facturacion" },
  { name: "Notas de crédito", icon: FileMinus, path: "/notecredit" },
  { name: "Rango de numeraciòn", icon: Hash, path: "/RangeNumerationPage" },
  { name: "Tienda", icon: Hash, path: "/VirtualStorePage" },
  {
    name: "Gestión",
    icon: Users,
    children: [
      { name: "Clientes", path: "/clientes" },
      { name: "Productos", path: "/productos" },
    ],
  },
];

export default function Sidebar({ isOpen }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [openMenus, setOpenMenus] = useState({}); // ⬅️ mover antes de toggleMenu

  const toggleMenu = (name) => {
    setOpenMenus((prev) => ({ ...prev, [name]: !prev[name] }));
  };
  const isChildActive = (children) => {
    return children.some((child) => child.path === location.pathname);
  };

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
          <div key={item.name} className="mb-2">
            {item.children ? (
              <>
                <button
                  onClick={() => toggleMenu(item.name)}
                  className={`flex items-center gap-4 p-3 rounded-xl w-full text-gray-200 transition-all duration-300
        hover:bg-white/10 dark:hover:bg-white/20
        ${isChildActive(item.children) ? "bg-gradient-to-r from-purple-500/60 to-pink-500/60 text-white shadow-lg" : ""}
      `}
                >
                  <item.icon size={22} />
                  {isOpen && <span>{item.name}</span>}
                </button>

                {openMenus[item.name] && (
                  <div className="ml-6 mt-1">
                    {item.children.map((child) => (
                      <NavLink
                        key={child.name}
                        to={child.path}
                        className={({ isActive }) =>
                          `block p-2 rounded-lg text-gray-200 hover:bg-white/10 dark:hover:bg-white/20 ${
                            isActive ? "bg-purple-500/50 text-white" : ""
                          }`
                        }
                      >
                        {isOpen && child.name}
                      </NavLink>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-4 p-3 rounded-xl cursor-pointer mb-4 transition-all duration-300
                    ${
                      isActive
                        ? "bg-gradient-to-r from-purple-500/60 to-pink-500/60 text-white shadow-lg hover:scale-105"
                        : "text-gray-200 hover:bg-white/10 dark:hover:bg-white/20 hover:scale-105"
                    }`
                }
              >
                <item.icon size={22} />
                {isOpen && <span>{item.name}</span>}
              </NavLink>
            )}
          </div>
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
